param(
    [string]$OutMp4 = "d:\breath-planet\device-test\breath-planet-v2fun-demo.mp4",
    [string]$OutFrame = "d:\breath-planet\logs\emulator-demo-frame.png",
    [int]$Seconds = 22
)

$ErrorActionPreference = "Continue"
$emuHome = "D:\pico-tools\emulator"
$adb = "$emuHome\system-images\platform-tools\adb.exe"
$ffmpeg = "C:\Users\Lenovo\scoop\shims\ffmpeg.exe"
$apk = "d:\breath-planet\app\app\build\outputs\apk\debug\app-debug.apk"

& $adb emu kill 2>$null
Start-Sleep -Seconds 2

$env:VK_DRIVER_FILES = "D:\pico-tools\vk-icd\igvk64_icd.json;$emuHome\lib64\vulkan\lvp_icd.json"
$env:VK_ICD_FILENAMES = $env:VK_DRIVER_FILES
$env:VULKAN_SEQ_NO_CHECK = "1"
$env:AEMU_TEST_SERVER_UI_CONTROL = "1"
$env:AEMU_TEST_SERVER_PORT = "20178"

$avdDir = "$emuHome\picoAvdConfig\avd\Pico_avd"
Remove-Item -Recurse -Force "$avdDir\hardware-qemu.ini.lock" -ErrorAction SilentlyContinue
Remove-Item -Force "$avdDir\multiinstance.lock" -ErrorAction SilentlyContinue

Start-Process -FilePath "$emuHome\emulator.exe" -ArgumentList @("-avd", "Pico", "-gpu", "angle_indirect", "-allow-host-audio", "-no-snapshot-save") -WorkingDirectory $emuHome

for ($i = 0; $i -lt 45; $i++) {
    $devs = (& $adb devices 2>$null) -join "`n"
    if ($devs -match "emulator-\d+\s+device") { break }
    Start-Sleep -Seconds 2
}
for ($i = 0; $i -lt 30; $i++) {
    $boot = (& $adb shell getprop sys.boot_completed 2>$null).Trim()
    if ($boot -eq "1") { break }
    Start-Sleep -Seconds 2
}

& $adb install -r $apk | Out-Null
& $adb logcat -c
& $adb shell am start -n com.spatialfab.app/.platform.LaunchActivity --ez breath_auto_stage true --ez breath_auto_round true | Out-Null

# Wait until 3D room + 12 V2Fun GLBs finish loading and sorting starts
$ready = $false
for ($i = 0; $i -lt 30; $i++) {
    Start-Sleep -Seconds 3
    $log = (& $adb logcat -d | Select-String "BREATH_") -join "`n"
    if ($log -match "SORT_START") { $ready = $true; break }
}
Write-Output "stage_ready=$ready"
Start-Sleep -Seconds 2

Add-Type -TypeDefinition @"
using System;
using System.Runtime.InteropServices;
public class WinRect {
    [StructLayout(LayoutKind.Sequential)]
    public struct RECT { public int Left, Top, Right, Bottom; }
    public delegate bool EnumWindowsProc(IntPtr hWnd, IntPtr lParam);
    [DllImport("user32.dll")] public static extern bool SetProcessDPIAware();
    [DllImport("user32.dll")] public static extern bool EnumWindows(EnumWindowsProc lpEnumFunc, IntPtr lParam);
    [DllImport("user32.dll")] public static extern uint GetWindowThreadProcessId(IntPtr hWnd, out uint pid);
    [DllImport("user32.dll")] public static extern bool IsWindowVisible(IntPtr hWnd);
    [DllImport("user32.dll")] public static extern bool GetWindowRect(IntPtr hWnd, out RECT rect);
    [DllImport("user32.dll")] public static extern bool SetWindowPos(IntPtr hWnd, IntPtr after, int x, int y, int cx, int cy, uint flags);
    [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr hWnd);

    public static IntPtr FindLargestWindow(uint targetPid, out RECT bestRect) {
        IntPtr best = IntPtr.Zero;
        bestRect = new RECT();
        long bestArea = 0;
        EnumWindows((hWnd, lParam) => {
            if (!IsWindowVisible(hWnd)) return true;
            uint pid;
            GetWindowThreadProcessId(hWnd, out pid);
            if (pid != targetPid) return true;
            RECT rc;
            if (GetWindowRect(hWnd, out rc)) {
                long area = (long)(rc.Right - rc.Left) * (long)(rc.Bottom - rc.Top);
                if (area > bestArea) {
                    bestArea = area;
                    best = hWnd;
                    bestRect = rc;
                }
            }
            return true;
        }, IntPtr.Zero);
        return best;
    }
}
"@
[WinRect]::SetProcessDPIAware() | Out-Null
$p = Get-Process qemu-system-x86_64 | Select-Object -First 1
if (-not $p) { throw "Emulator process not found" }
$r = New-Object WinRect+RECT
$hwnd = [WinRect]::FindLargestWindow([uint32]$p.Id, [ref]$r)
if ($hwnd -eq [IntPtr]::Zero) { throw "Emulator main window not found" }
[WinRect]::SetWindowPos($hwnd, [IntPtr](-1), 0, 0, 0, 0, 3) | Out-Null
[WinRect]::SetForegroundWindow($hwnd) | Out-Null
Start-Sleep -Milliseconds 500
[WinRect]::GetWindowRect($hwnd, [ref]$r) | Out-Null
$x = [Math]::Max(0, $r.Left)
$y = [Math]::Max(0, $r.Top)
$w = ($r.Right - $x) - (($r.Right - $x) % 2)
$h = ($r.Bottom - $y) - (($r.Bottom - $y) % 2)
Write-Output "capture_rect=${w}x${h}@${x},${y}"

& $ffmpeg -y -f gdigrab -framerate 15 -offset_x $x -offset_y $y -video_size "${w}x${h}" -t $Seconds -i desktop -c:v libx264 -pix_fmt yuv420p -crf 20 -preset veryfast -movflags +faststart $OutMp4 2>&1 | Select-Object -Last 15

[WinRect]::SetWindowPos($hwnd, [IntPtr](-2), 0, 0, 0, 0, 3) | Out-Null
& $ffmpeg -y -ss 3 -i $OutMp4 -frames:v 1 $OutFrame 2>$null
& $adb emu kill 2>$null

Get-Item $OutMp4, $OutFrame | Select-Object Name, Length
