# PowerShell Scripts

This folder contains a collection of PowerShell scripts created for project setup and workflow automation.

## Scripts

- **new_python_project.ps1**  
  Scaffolds a new Python project by creating the initial folder structure and files needed to get started.

- **obfluence-create_dummy_shortcut.ps1**  
  Creates a dummy shortcut file, likely used for testing shortcut functionality in the Obfluence system.

- **obfluence-create_project_status_shortcuts.ps1**  
  Automates the creation of project status shortcuts within the Obfluence system, helping organize or quickly access project states.

## Usage

Run a script from PowerShell (Windows) or PowerShell Core (`pwsh`) on other systems:

```powershell
# Example: run the new Python project scaffolding script
pwsh ./new_python_project.ps1
```

Make sure you have the required permissions to execute PowerShell scripts. If needed, adjust your execution policy:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```
