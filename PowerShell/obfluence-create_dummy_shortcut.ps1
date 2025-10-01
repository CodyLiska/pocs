$ShortcutFolder = "D:\00_Administration\Project_Tracking\Shortcuts"
New-Item -ItemType Directory -Path $ShortcutFolder -Force

# Dummy shortcut targets (they won’t resolve, just for demo)
$Shortcuts = @(
    @{ Name = "[In Progress] Batch File Renamer"; Target = "C:\Dummy\BatchRenamer" },
    @{ Name = "[On Hold] OSINT Alpha"; Target = "C:\Dummy\OSINTAlpha" },
    @{ Name = "[Completed] Flipper Payload Builder"; Target = "C:\Dummy\FlipperTool" }
)

foreach ($s in $Shortcuts) {
    $WshShell = New-Object -ComObject WScript.Shell
    $Shortcut = $WshShell.CreateShortcut((Join-Path $ShortcutFolder "$($s.Name).lnk"))
    $Shortcut.TargetPath = $s.Target
    $Shortcut.Save()
}
