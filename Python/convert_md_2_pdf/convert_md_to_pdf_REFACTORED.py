import pypandoc
import emoji
import tkinter as tk
from tkinter import filedialog
import os


def remove_emojis(text):
    # Use the emoji library to detect and remove all emojis
    return ''.join(char for char in text if not emoji.is_emoji(char))


def select_markdown_file():
    root = tk.Tk()
    root.withdraw()  # Hide main window
    file_path = filedialog.askopenfilename(
        title="Select a Markdown file to convert",
        filetypes=[("Markdown files", "*.md")]
    )
    return file_path


def convert_md_to_pdf(input_path):
    # Read the Markdown file
    with open(input_path, 'r', encoding='utf-8') as f:
        raw_md = f.read()

    # Remove emojis
    cleaned_md = remove_emojis(raw_md)

    # Save cleaned markdown to same directory
    cleaned_path = input_path.replace(".md", "_cleaned.md")
    with open(cleaned_path, 'w', encoding='utf-8') as f:
        f.write(cleaned_md)

    # Define PDF output path
    output_path = input_path.replace(".md", "_clean.pdf")

    # Convert to PDF using Pandoc and xelatex
    pypandoc.convert_file(
        cleaned_path,
        'pdf',
        outputfile=output_path,
        extra_args=[
            '--pdf-engine=xelatex',
            '-V', 'mainfont=Segoe UI',
            '-V', 'fontsize=11pt',
            '-V', 'geometry=margin=1in'
        ]
    )

    print(f"✅ PDF created at: {output_path}")


if __name__ == "__main__":
    input_md = select_markdown_file()
    if input_md:
        convert_md_to_pdf(input_md)
    else:
        print("❌ No file selected.")
