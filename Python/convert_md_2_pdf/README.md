# Markdown to PDF Converter

This Python script lets you **convert any Markdown (.md) file to a styled PDF** using [Pandoc](https://pandoc.org/), `xelatex`, and Python.

It supports:

- File selection via dialog (no command-line arguments needed)
- Emoji detection and automatic removal
- Saves the cleaned `.md` file and generates a modern PDF using the same name

---

## Features

- Select any `.md` file from your system
- Emojis are automatically stripped for LaTeX/Pandoc compatibility
- Output PDF is styled with:
  - Font: `Segoe UI`
  - Font size: `11pt`
  - 1 inch margins
- Output is saved as `yourfile_clean.pdf` in the same directory

---

## Requirements

Install Python dependencies:

```bash
pip install pypandoc emoji
```

You also need:

- **Pandoc** installed and available in your system's PATH  
  → [https://pandoc.org/installing.html](https://pandoc.org/installing.html)

- A **LaTeX engine**, such as:
  - [MiKTeX](https://miktex.org/download) (Windows)
  - MacTeX or TeX Live (macOS/Linux)

---

## How to Use

### 1. Run the script

```bash
python convert_md_to_pdf.py
```

### 2. Select a `.md` file

A dialog will open. Pick the Markdown file you want to convert.

### 3. Output files

In the same directory as your original file, you'll get:

- `yourfile_cleaned.md` → cleaned of emojis
- `yourfile_clean.pdf` → final output PDF

---

## Optional: Virtual Environment

If you want to isolate dependencies:

```bash
python -m venv .venv
.venv\Scripts\activate    # Windows
source .venv/bin/activate   # macOS/Linux

pip install -r requirements.txt
```

---

## License

MIT — free to use, modify, and share.

---

## Project Overview

This project is a proof-of-concept written in Python. It demonstrates functionality related to convert md 2 pdf.

## Requirements
- Python 3.10 or later
- pip

## Installation

It is recommended to use a virtual environment.

```bash
python -m venv .venv
source .venv/bin/activate  # Linux/macOS
.venv\Scripts\activate   # Windows
```

Install dependencies:
```bash
pip install -r requirements.txt
```

## Running the Project

Run the main script:
```bash
python main.py
```

Or adjust according to entry points (see project files).

## Project Structure
```
convert_md_2_pdf/
├── .gitignore
├── convert_md_to_pdf_REFACTORED.py
├── README.md
├── requirements.txt
├── sync.ffs_db
```
