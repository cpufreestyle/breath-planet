param(
    [string]$EmulatorHome = "D:\pico-tools\emulator",
    [string]$Avd = "Pico",
    [int]$TestServerPort = 20178,
    [ValidateSet("host", "angle_indirect", "swiftshader_indirect")]
    [string]$Gpu = "angle_indirect",
    [ValidateSet("auto", "software")]
    [string]$Vulkan = "auto",
    [switch]$Stop,
    [switch]$ColdBoot
)

# 必须用模拟器自带的那份 adb：两份 adb 版本不同会互抢 5037 端口，导致设备一直显示 offline
$adb = Join-Path $EmulatorHome "system-images\platform-tools\adb.exe"

if ($Stop) {
    & $adb emu kill
    return
}

# HKLM\SOFTWARE\Khronos\Vulkan\Drivers 是空的，加载器默认枚举到 0 个设备，
# guest 只能拿到随包的 Lavapipe（软件），com.pico.spatial.runtime 就会报
# "Failed to find required compute queue families" 然后在 MaterialJIT 断言 abort。
# 这里只在「本进程 + 由它启动的 emulator」用 VK_DRIVER_FILES 把硬件 ICD 挂上，
# 不写注册表、不装驱动、不改系统配置。
function New-IcdJson([string]$dir, [string]$tag, [string]$dll) {
    if (-not (Test-Path $dll)) { return $null }
    $path = Join-Path $dir ($tag + "_icd.json")
    $escaped = $dll.Replace('\', '\\')
    $body = '{"file_format_version":"1.0.1","ICD":{"library_path":"' + $escaped + '","api_version":"1.4.0"}}'
    Set-Content -Path $path -Value $body -Encoding ascii
    return $path
}

$icdDir = "D:\pico-tools\vk-icd"
New-Item -ItemType Directory -Force -Path $icdDir | Out-Null
$repo = "C:\Windows\System32\DriverStore\FileRepository"
# 只认真正的 Vulkan ICD。nvoglv64.dll 是 OpenGL 驱动，拿它冒充 ICD 会让
# qemu-system-x86_64 在 nvgpucomp64.dll 里 0xc0000409 快速失败（启动后约 1 分钟整个 VM 进程死掉）。
# 本机 NVIDIA 装的是 nvlti 精简包，只有 GL/OpenCL，压根没有 nvoglvk64.dll，所以硬件那一路只剩 Intel。
# DriverStore 会留下旧包。两种 igvk64.dll 都写成同一个 igvk64_icd.json 时，后扫到的
# 旧包会盖掉正在使用的那份，ANGLE 的 vulkan-1.dll 随即 0xc0000409。每种 DLL 只留一份：
# 优先 FileVersion 与当前显卡驱动一致的，否则留最新的。
$loaded = @{}
foreach ($adapter in @(Get-CimInstance Win32_VideoController -ErrorAction SilentlyContinue)) {
    if (-not $adapter.DriverVersion) { continue }
    if ($adapter.Name -match 'Intel') { $loaded['igvk64.dll'] = $adapter.DriverVersion }
    if ($adapter.Name -match 'NVIDIA') { $loaded['nvoglvk64.dll'] = $adapter.DriverVersion }
}
$best = @{}
$candidates = @("nvoglvk64.dll", "igvk64.dll")
foreach ($pattern in @("nv*.inf_*", "iigd_dch.inf_*")) {
    foreach ($pkg in Get-ChildItem -Path $repo -Directory -Filter $pattern -ErrorAction SilentlyContinue) {
        foreach ($dllName in $candidates) {
            $dll = Join-Path $pkg.FullName $dllName
            if (-not (Test-Path $dll)) { continue }
            $info = Get-Item $dll
            $ver = [System.Diagnostics.FileVersionInfo]::GetVersionInfo($dll).FileVersion
            $matchesDriver = $loaded.ContainsKey($dllName) -and $ver -eq $loaded[$dllName]
            $prev = $best[$dllName]
            $take = $false
            if (-not $prev) {
                $take = $true
            } elseif ($matchesDriver -and -not $prev.MatchesDriver) {
                $take = $true
            } elseif ($matchesDriver -eq $prev.MatchesDriver -and $info.LastWriteTime -gt $prev.LastWriteTime) {
                $take = $true
            }
            if ($take) {
                $best[$dllName] = @{
                    Path = $dll
                    Version = $ver
                    LastWriteTime = $info.LastWriteTime
                    MatchesDriver = [bool]$matchesDriver
                }
            }
        }
    }
}
$hw = @()
foreach ($dllName in $candidates) {
    if (-not $best.ContainsKey($dllName)) { continue }
    $chosen = $best[$dllName]
    $tag = $dllName.Replace('.dll', '')
    $made = New-IcdJson $icdDir $tag $chosen.Path
    if ($made) {
        $hw += $made
        $why = if ($chosen.MatchesDriver) { "matches loaded driver" } else { "newest leftover" }
        Write-Output ("icd {0} {1} ({2})" -f $chosen.Version, $why, $chosen.Path)
    }
}

$lvp = Join-Path $EmulatorHome "lib64\vulkan\lvp_icd.json"
if ($Gpu -eq "swiftshader_indirect") {
    # 纯软件 GLES：guest 没有 Vulkan，空间运行时起不来，只用来快速过一遍 UI
    Write-Output "gpu=swiftshader_indirect: guest has GLES only, spatial runtime will not start"
} elseif ($Vulkan -eq "auto" -and $hw.Count -gt 0) {
    $env:VK_DRIVER_FILES = (($hw + $lvp) -join ";")
    $env:VK_ICD_FILENAMES = $env:VK_DRIVER_FILES
    Write-Output ("host vulkan ICDs: " + ($hw -join ", "))
} else {
    $env:VK_DRIVER_FILES = $lvp
    $env:VK_ICD_FILENAMES = $lvp
    Write-Output "host vulkan: bundled Lavapipe only"
}

# gfxstream 的 host GL 路径要调 NVIDIA 的 nvgpucomp64.dll，本机那份驱动是残缺安装，
# 它会 0xc0000409 快速失败；angle_indirect 走 D3D11，不碰这条路径。
$env:VULKAN_SEQ_NO_CHECK = "1"
# AEMU_TEST_SERVER_UI_CONTROL=1 是 Test Server 写操作（注入手势/gaze/切场景）的前置门禁
$env:AEMU_TEST_SERVER_UI_CONTROL = "1"
$env:AEMU_TEST_SERVER_PORT = "$TestServerPort"

# 上一次异常退出留下的锁是目录，rm -f 删不掉，会让 emulator.exe 无日志直接退出
$avdDir = Join-Path $EmulatorHome "picoAvdConfig\avd\${Avd}_avd"
Remove-Item -Recurse -Force (Join-Path $avdDir "hardware-qemu.ini.lock") -ErrorAction SilentlyContinue
Remove-Item -Force (Join-Path $avdDir "multiinstance.lock") -ErrorAction SilentlyContinue

$emuArgs = @("-avd", $Avd, "-gpu", $Gpu, "-allow-host-audio", "-no-snapshot-save")
if ($ColdBoot) { $emuArgs += "-no-snapshot" }

# 磁盘预检：冷启动（-no-snapshot）会重建 userdata 盘，写入量上限 = disk.dataPartition.size。
# 这台机器 D 盘常年紧张，冷启动前先算一次，避免"一启动就写满"。
$cfgPath = Join-Path $avdDir "config.ini"
if (Test-Path $cfgPath) {
    $m = Select-String -Path $cfgPath -Pattern 'disk\.dataPartition\.size\s*=\s*(\d+)' | Select-Object -First 1
    if ($m) {
        $needGB = [math]::Round([double]$m.Matches[0].Groups[1].Value / 1GB, 2)
        $freeGB = [math]::Round((Get-PSDrive D).Free / 1GB, 1)
        $mode = if ($ColdBoot) { "冷启动（重建 userdata）" } else { "快照启动" }
        Write-Output "[磁盘] $mode  data 分区上限 ${needGB}GB   D 盘剩余 ${freeGB}GB"
        if ($ColdBoot -and $freeGB -lt ($needGB + 2)) {
            Write-Output "[警告] 剩余空间偏紧：冷启动最多再写 ${needGB}GB。可去掉 -ColdBoot 走快照启动，或先压缩 userdata-qemu.img.qcow2。" -ForegroundColor Yellow
        }
    }
}

Start-Process -FilePath (Join-Path $EmulatorHome "emulator.exe") -ArgumentList $emuArgs -WorkingDirectory $EmulatorHome

Write-Output "started gpu=$Gpu vulkan=$Vulkan; test server on 127.0.0.1:$TestServerPort"
