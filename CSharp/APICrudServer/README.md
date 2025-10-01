# APICrudServer

A proof-of-concept ASP.NET Core Web API demonstrating CRUD (Create, Read, Update, Delete) operations for customers using Entity Framework Core.

## Features

- RESTful API endpoints for managing customers
- Entity Framework Core with migrations and `ApiDbContext`
- ASP.NET Core Web API project structure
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
cd CSharp/APICrudServer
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
APICrudServer/
├── Controllers/        # API Controllers (CustomerController)
├── Data/               # EF Core DbContext and migrations
├── Customer.cs         # Customer entity model
├── Program.cs          # App entry point
├── appsettings.json    # Base config
```
