# ContactsListAPI

A proof-of-concept ASP.NET Core Web API for managing contacts with CRUD operations.

## Features
- RESTful API endpoints for contact management
- Entity Framework Core with `ContactsListAPIDbContext`
- Database migrations included
- Configurable via `appsettings.json`

## Tech Stack
- **C# / .NET 8**
- **ASP.NET Core Web API**
- **Entity Framework Core**

## Getting Started

### Prerequisites
- [.NET 8 SDK](https://dotnet.microsoft.com/download)

### Running the Project
```bash
cd CSharp/ContactsListAPI
dotnet restore
dotnet build
dotnet run
```

The API will start on [https://localhost:5001](https://localhost:5001) (or configured port).

### Configuration
- **`appsettings.json`** → Base configuration (safe to commit).
- **`appsettings.Development.json`** → Local developer overrides (ignored in Git).

## Project Structure
```
ContactsListAPI/
├── Controllers/             # API Controllers (ContactsController)
├── Data/                    # EF Core DbContext
├── Migrations/              # Database migrations
├── Program.cs               # App entry point
├── appsettings.json         # Base config
```
