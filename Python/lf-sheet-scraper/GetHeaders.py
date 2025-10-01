import requests
import csv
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

# If headers are inside a <thead> section, find it explicitly
thead = table.find("thead")
if thead:
  header_row = thead.find_all("th")  # Extract <th> tags from <thead>
else:
  # Fallback: Use the first row in case headers are not inside <thead>
  header_row = table.find_all("tr")[0].find_all("th")  # Extract <th> tags from the first row
  
# Extract headers (if any)
headers = []
for header in header_row:
  header_text = header.get_text(strip=True)
  if header_text:  # Only add non-empty headers
    headers.append(header_text)

# Print the headers to debug
print("Headers:", headers)   
    
rows = table.find_all("tr")[1:]  # Skip the header row for data extraction

# Base URL for joining relative image URLs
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
    # Check to remove cells that don't contain data
    if image_url:
      image_url = image_url.strip()  # Clean up any extra spaces
      # If the image URL is relative, make it absolute
      image_url = urljoin(base_url, image_url)
  
  # Add image_url to the row's data if found
  row_data = []
  for cell in cells:
    text = cell.get_text(strip=True)
    row_data.append(text) # <-- REMOVE IF YOU WANT TO REMOVE EMPTY CELLS CHECK BELOW
    # if text:
    #   row_data.append(text)
      
  if image_url:
    row_data.append(image_url)

  # Only append to data if row_data is not empty
  if row_data:
    data.append(row_data)

# Combine headers and data in the final output
output_data = {"headers": headers, "data": data}

### OUTPUT SECTION ###

# # Write the data to a JSON file
# output_file = "sheet_data.json"
# with open(output_file, "w", encoding="utf-8") as f:
#   json.dump(output_data, f, indent=4, ensure_ascii=False)
  
# Write data to a CSV file
output_file = "sheet_data.csv"
with open(output_file, mode="w", newline="", encoding="utf-8") as f:
    writer = csv.writer(f)
    writer.writerow(headers)  # Write the header row
    writer.writerows(data)  # Write the data rows

print(f"Data has been written to {output_file}")