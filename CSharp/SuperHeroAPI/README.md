# SuperHeroAPI

A proof-of-concept ASP.NET Core Web API for managing superheroes.

## Features
- RESTful API endpoints for superhero management
- SuperHero model for CRUD operations
- Configurable via `appsettings.json`

## Tech Stack
- **C# / .NET 8**
- **ASP.NET Core Web API**

## Getting Started

### Prerequisites
- [.NET 8 SDK](https://dotnet.microsoft.com/download)

### Running the Project
```bash
cd CSharp/SuperHeroAPI
dotnet restore
dotnet build
dotnet run
```

The API will start on [https://localhost:5001](https://localhost:5001) (or configured port).

## Project Structure
```
SuperHeroAPI/
├── SuperHero.cs            # SuperHero entity model
├── Program.cs              # App entry point
├── appsettings.json        # Base config
```
