param(
    [string]$Module = ":app:assembleDebug",
    [string]$Log = "$PSScriptRoot\..\logs\build-win.log",
    [switch]$Install,
    [switch]$Launch
)

$ErrorActionPreference = "Stop"
if (-not $env:JAVA_HOME) { $env:JAVA_HOME = "C:\Program Files\Microsoft\jdk-17.0.18.8-hotspot" }  # JDK 17 必须，否则 Kotlin 报 IllegalArgumentException
if (-not $env:ANDROID_HOME) { $env:ANDROID_HOME = "D:\android-sdk" }
# 必须用模拟器自带的那份 adb：两份 adb 版本不同会互抢 5037 端口，导致设备一直显示 offline
$adb = if (Test-Path "D:\pico-tools\emulator\system-images\platform-tools\adb.exe") {
    "D:\pico-tools\emulator\system-images\platform-tools\adb.exe"
} else {
    Join-Path $env:ANDROID_HOME "platform-tools\adb.exe"
}
$apk = "app\build\outputs\apk\debug\app-debug.apk"
$activity = "com.spatialfab.app/.platform.LaunchActivity"

New-Item -ItemType Directory -Force -Path (Split-Path $Log) | Out-Null
"=== START $(Get-Date -Format s) module=$Module ===" | Set-Content -Encoding utf8 $Log

Push-Location "$PSScriptRoot\..\app"
& .\gradlew.bat $Module --console=plain 2>&1 | Tee-Object -FilePath $Log -Append
$buildExit = $LASTEXITCODE
Pop-Location

if ($buildExit -eq 0 -and $Install) {
    Push-Location "$PSScriptRoot\..\app"
    & $adb install -r $apk 2>&1 | Tee-Object -FilePath $Log -Append
    Pop-Location
    if ($Launch) {
        & $adb shell am start -n $activity 2>&1 | Tee-Object -FilePath $Log -Append
    }
}
"=== EXIT=$buildExit END $(Get-Date -Format s) ===" | Add-Content -Encoding utf8 $Log
exit $buildExit
