param(
    [string]$EmulatorHome = "D:\pico-tools\emulator",
    [string]$Avd = "Pico",
    [int]$TestServerPort = 20178,
    [ValidateSet("host", "angle_indirect", "swiftshader_indirect")]
    [string]$Gpu = "host",
    [switch]$Stop,
    [switch]$ColdBoot
)

# 必须用模拟器自带的那份 adb：两份 adb 版本不同会互抢 5037 端口，导致设备一直显示 offline
$adb = Join-Path $EmulatorHome "system-images\platform-tools\adb.exe"

if ($Stop) {
    & $adb emu kill
    return
}

# 宿主机 NVIDIA 驱动枚举不到任何 Vulkan ICD，并且它的着色器编译器 nvgpucomp64.dll
# 会在 host/angle 模式下 0xc0000409 快速失败。VK_DRIVER_FILES 强制 Vulkan 加载器
# 只认随包带的软件 ICD（Lavapipe 1.4 / SwiftShader 1.0），NVIDIA 完全不参与，
# 于是 gfxstream 能用软件 Vulkan 走 -gpu host。
# 用 swiftshader_indirect 时 guest 只有 GLES 没有 Vulkan，
# com.pico.spatial.runtime 建不出渲染设备会在 libhoudini 里反复 SIGABRT，
# SpaceOS 就不给空间应用建容器（am start result code=100）。
if ($Gpu -ne "swiftshader_indirect") {
    $env:VK_DRIVER_FILES = Join-Path $EmulatorHome "lib64\vulkan\lvp_icd.json"
    $env:VK_ICD_FILENAMES = $env:VK_DRIVER_FILES
}

# AEMU_TEST_SERVER_UI_CONTROL=1 是 Test Server 写操作（注入手势/gaze/切场景）的前置门禁
$env:VULKAN_SEQ_NO_CHECK = "1"
$env:AEMU_TEST_SERVER_UI_CONTROL = "1"
$env:AEMU_TEST_SERVER_PORT = "$TestServerPort"

# 上一次异常退出留下的锁是目录，rm -f 删不掉，会让 emulator.exe 无日志直接退出
$avdDir = Join-Path $EmulatorHome "picoAvdConfig\avd\${Avd}_avd"
Remove-Item -Recurse -Force (Join-Path $avdDir "hardware-qemu.ini.lock") -ErrorAction SilentlyContinue
Remove-Item -Force (Join-Path $avdDir "multiinstance.lock") -ErrorAction SilentlyContinue

$emuArgs = @("-avd", $Avd, "-gpu", $Gpu, "-allow-host-audio", "-no-snapshot-save")
if ($ColdBoot) { $emuArgs += "-no-snapshot" }

Start-Process -FilePath (Join-Path $EmulatorHome "emulator.exe") -ArgumentList $emuArgs -WorkingDirectory $EmulatorHome

Write-Output "started gpu=$Gpu; test server on 127.0.0.1:$TestServerPort"
