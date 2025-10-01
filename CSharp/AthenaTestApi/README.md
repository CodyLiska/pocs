# AthenaTestApi

A proof-of-concept ASP.NET Core project created for testing Athena-related API endpoints.

## Features
- Minimal ASP.NET Core project setup
- `AthenaTestApi.http` for testing API endpoints directly from IDE
- Configurable via `appsettings.json`

## Tech Stack
- **C# / .NET 8**
- **ASP.NET Core**
- **.http test files** for API exploration

## Getting Started

### Prerequisites
- [.NET 8 SDK](https://dotnet.microsoft.com/download)
- An IDE like VS Code or Rider that supports `.http` request files

### Running the Project
```bash
cd CSharp/AthenaTestApi
dotnet restore
dotnet build
dotnet run
```

### Testing the API
Use the `AthenaTestApi.http` file with an IDE REST client (e.g., Rider, VS Code REST client) to send requests.

## Project Structure
```
AthenaTestApi/
├── Program.cs             # App entry point
├── AthenaTestApi.http     # HTTP request file for testing
├── appsettings.json       # Base config
```
