import requests
import json
from bs4 import BeautifulSoup
from urllib.parse import urljoin

# URL of the published Google Sheet
url = "https://docs.google.com/spreadsheets/u/0/d/e/2PACX-1vSW5bdsh7EvEHFZhARFk2DTJMvGhVbTJiW3lBuS0IJrE4rPvWWtfbvRLVKdxbV03PRN7lMzcHx7Z1J3/pubhtml?pli=1"

# Fetch the page content
response = requests.get(url)
response.raise_for_status()  # Raise an error for bad status codes

# Parse the HTML content
soup = BeautifulSoup(response.text, 'html.parser')

# Find the table (Google Sheets data is rendered in <table> elements)
table = soup.find("table")
rows = table.find_all("tr")

base_url = url
data = []

# Loop through rows to extract data and image URL if available
for row in rows:
  # Find all the cells in the row
  cells = row.find_all("td")
  
  # Extract the image URL from the row if available
  img_tag = row.find_all('img')
  image_url = None
  if img_tag:
    image_url = img_tag[0].get('src')  # Get the src attribute of the first image
    if image_url:
      image_url = image_url.strip()  # Clean up any extra spaces
      # If the image URL is relative, make it absolute
      image_url = urljoin(base_url, image_url)
      
  # Add image_url to the row's data if found
  row_data = []
  for cell in cells:
    image_url = cell.get_text(strip=True)
    row_data.append(image_url)
  if image_url:  # Only add the cell if it contains non-empty text
    row_data.append(image_url)
      
  # Only append to data if row_data is not empty
  if row_data:
    data.append(row_data)

output_data = {"data": data}

# Write the data to a JSON file
output_file = "sheet_data.json"
with open(output_file, "w", encoding="utf-8") as f:
    json.dump(output_data, f, indent=4, ensure_ascii=False)

print(f"Data has been written to {output_file}")