# APICrudClient

A proof-of-concept ASP.NET Core MVC project demonstrating basic CRUD (Create, Read, Update, Delete) operations with a simple customer model.

## Features
- Customer management (create, edit, delete, list, view details)
- ASP.NET Core MVC with Razor Views
- Bootstrap-powered UI
- Centralized error handling and validation
- Configurable via `appsettings.json`

## Tech Stack
- **C# / .NET 8**
- **ASP.NET Core MVC**
- **Entity Framework Core** (if later integrated)
- **Bootstrap** for styling

## Getting Started

### Prerequisites
- [.NET 8 SDK](https://dotnet.microsoft.com/download)
- Visual Studio 2022 / VS Code (with C# extension)

### Running the Project
```bash
cd CSharp/APICrudClient
dotnet restore
dotnet build
dotnet run
```

The app will start on [https://localhost:5001](https://localhost:5001) (or configured port).

### Configuration
- **`appsettings.json`** → Base configuration (safe to commit).
- **`appsettings.Development.json`** → Local developer overrides (ignored in Git).

## Project Structure
```
APICrudClient/
├── Controllers/       # MVC Controllers
├── Models/            # Data models (Customer, ErrorViewModel)
├── Views/             # Razor views (Customer, Home, Shared)
├── wwwroot/           # Static assets (Bootstrap, CSS, JS)
├── Program.cs         # App entry point
├── appsettings.json   # Base config
```
