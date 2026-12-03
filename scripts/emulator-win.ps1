param(
    [string]$EmulatorHome = "D:\pico-tools\emulator",
    [string]$Avd = "Pico",
    [int]$TestServerPort = 20178,
    [switch]$Stop,
    [switch]$ColdBoot
)

# 必须用模拟器自带的那份 adb：两份 adb 版本不同会互抢 5037 端口，导致设备一直显示 offline
$adb = Join-Path $EmulatorHome "system-images\platform-tools\adb.exe"

if ($Stop) {
    & $adb emu kill
    return
}

# AEMU_TEST_SERVER_UI_CONTROL=1 是 Test Server 写操作（注入手势/gaze/切场景）的前置门禁
$env:VULKAN_SEQ_NO_CHECK = "1"
$env:AEMU_TEST_SERVER_UI_CONTROL = "1"
$env:AEMU_TEST_SERVER_PORT = "$TestServerPort"

# -gpu swiftshader_indirect 是这台机器唯一能稳定渲染的模式：
# 宿主机 NVIDIA 着色器编译器 nvgpucomp64.dll 会在 host/angle 模式下 0xc0000409 崩溃，
# 而 PICO 安装包缺 lib64/vulkan 与 lib64/gles_swiftshader，已从标准 SDK emulator 复制补齐。
$emuArgs = @("-avd", $Avd, "-gpu", "swiftshader_indirect", "-allow-host-audio")
if ($ColdBoot) { $emuArgs += "-no-snapshot" }

# 不能用 -WindowStyle Hidden：窗口隐藏后 SpaceOS 不给空间应用创建容器，
# am start 只会进 SpaceActivityStartControllerImpl 的 pending 队列，应用永远起不来。
Start-Process -FilePath (Join-Path $EmulatorHome "emulator.exe") -ArgumentList $emuArgs -WorkingDirectory $EmulatorHome

Write-Output "started; test server on 127.0.0.1:$TestServerPort"
