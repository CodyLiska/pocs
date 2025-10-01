$name = Read-Host -Prompt "Enter the project's name"
Write-Host "A new python project, $name, will be created."

#  = Read-Host -Prompt "Choose a location to create the project"
$location = "D:\DEVELOPMENT\Python\"
New-Item -ItemType Directory -Force -Path $location\$name
Set-Location -Path $location\$name
Write-Host "The project folder for, $name has been created at $location\$name."

Write-Host "Setting up Pyton for $name..."
$py_setup = py -3.13 -m venv "venv"
try {
  $py_setup
}
catch {
  <#Do this if a terminating exception happens#>
  throw "Error setting up Python"
}
Write-Host "Python and virtual env are ready"

Write-Host "Activating the virtual env"
$activate_venv = ./venv/Scripts/activate
$activate_venv
