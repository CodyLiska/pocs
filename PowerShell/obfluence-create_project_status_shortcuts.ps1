param (
    [string]$configPath = "D:\00_Administration\Project_Tracking\Config",
    [string]$outputRoot = "D:\00_Administration\Project_Tracking\Shortcuts"
)

# Load config
$config = Get-Content -Raw -Path $configPath | ConvertFrom-Json

foreach ($entry in $config) {
    $folder = Join-Path $outputRoot $entry.status.Replace(" ", "")
    if (-not (Test-Path $folder)) {
        New-Item -ItemType Directory -Path $folder -Force | Out-Null
    }

    $shortcutPath = Join-Path $folder "$($entry.status) - $($entry.name).lnk"

    $WshShell = New-Object -ComObject WScript.Shell
    $Shortcut = $WshShell.CreateShortcut($shortcutPath)
    $Shortcut.TargetPath = $entry.target
    $Shortcut.Save()
}

Write-Host "Shortcuts created and updated successfully."
