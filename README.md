# Proof-of-Concept Projects Collection

This repository contains a collection of proof-of-concept (POC) projects built across multiple languages and frameworks.  
Each POC demonstrates a specific concept, pattern, or workflow and is intended for learning, experimentation, and reference.

---

## Folder Breakdown

### CSharp/

A set of ASP.NET Core POCs:

- **APICrudClient** – MVC client demonstrating CRUD operations with Razor views.
- **APICrudServer** – Web API with Entity Framework Core and migrations.
- **AthenaTestApi** – Minimal test harness project for API request exploration.
- **ContactsListAPI** – Contact management API with EF Core.
- **SuperHeroAPI** – CRUD Web API for managing superheroes.

### JavaScript/

POCs covering Node.js, authentication, CRUD, and more:

- **Auth-poc-ABSTRACTED-OUT-v2** – Authentication flow demo with environment-driven config.
- **Auth-poc-MONOLITH-v1** – Monolithic version of the auth POC.
- **my_node_modules** – Custom educational modules:
  - `01 connect_to_mongo_module`
  - `02 mongo_CRUD_module`
  - `03 local_authentication_module`
- **s3-image-viewer** – S3 object viewing demo.
- **Simple Appwrite CRUD API\_[demo]**
- **simple-crud-app**
- **tailwind-demo**
- **todo-mvc-auth-microsoft**
- **todos-express-password**
- **username-password-tutorial**

### Python/

POCs demonstrating automation, scraping, and file handling:

- **convert_md_2_pdf** – Markdown-to-PDF conversion utility.
- **lf-sheet-scraper** – Web scraping and data formatting with MongoDB output.
- **parquet_file_reader** – Python GUI/reader for Parquet files, with a Flask-style structure.

### PowerShell/

Utility scripts:

- **new_python_project.ps1** – Scaffold a new Python project.
- **obfluence-create_dummy_shortcut.ps1** – Create dummy shortcut files.
- **obfluence-create_project_status_shortcuts.ps1** – Automate creation of project status shortcuts.

### UI/

Frontend POCs:

- **bootstrap-demo** – Learning/demo project showcasing Bootstrap layout and styling.

---

## Quickstart

Each project folder contains its own `README.md` with details on setup and usage.

**Prerequisites by language:**

- **CSharp** – [.NET 8 SDK](https://dotnet.microsoft.com/download)
- **JavaScript** – [Node.js 18+](https://nodejs.org/)
- **Python** – [Python 3.10+](https://www.python.org/) + pip
- **PowerShell** – Windows PowerShell or PowerShell Core (`pwsh`)
- **UI** – Modern browser (no build tools required)

---

## License

This repository is intended for educational and reference use.  
Add a license (MIT recommended) if you plan to open source these projects.
