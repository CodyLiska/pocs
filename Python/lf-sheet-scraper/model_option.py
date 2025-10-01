import requests
import csv
from bs4 import BeautifulSoup
from urllib.parse import urljoin

# Define a model for the CSV row structure
class Product:
  def __init__(self, heart_logo,image,matching_wallet,name,size,hard_tag_or_soft_tag,date_released,bag_style,pattern_type,sequins,franchise,series_title,exclusive,loungefly_tag,shops_if_exclusive,country_if_exclusive,other_tags,matching_wallet_upc):
    self.heart_logo = heart_logo
    self.image = image
    self.matching_wallet = matching_wallet
    self.name = name
    self.size = size
    self.hard_tag_or_soft_tag = hard_tag_or_soft_tag
    self.date_released = date_released
    self.bag_style = bag_style
    self.pattern_type = pattern_type
    self.sequins = sequins
    self.franchise = franchise
    self.series_title = series_title
    self.exclusive = exclusive
    self.loungefly_tag = loungefly_tag
    self.shops_if_exclusive = shops_if_exclusive
    self.country_if_exclusive = country_if_exclusive
    self.other_tags = other_tags
    self.matching_wallet_upc = matching_wallet_upc

  def to_dict(self):
      # Return the model instance as a dictionary, mapping attribute names to column names
      return {
        "heart_logo": self.heart_logo,
        "image": self.image,           
        "matching_wallet": self.matching_wallet,
        "name": self.name,
        "size": self.size,
        "hard_tag_or_soft_tag": self.hard_tag_or_soft_tag,
        "date_released": self.date_released,
        "bag_style": self.bag_style,
        "pattern_type": self.pattern_type,
        "sequins": self.sequins,
        "franchise": self.franchise,
        "series_title": self.series_title,
        "exclusive": self.exclusive,
        "loungefly_tag": self.loungefly_tag,
        "shops_if_exclusive": self.shops_if_exclusive,
        "country_if_exclusive": self.country_if_exclusive,
        "other_tags": self.other_tags,
        "matching_wallet_upc": self.matching_wallet_upc
      }

# URL of the published Google Sheet
url = "https://docs.google.com/spreadsheets/u/0/d/e/2PACX-1vSW5bdsh7EvEHFZhARFk2DTJMvGhVbTJiW3lBuS0IJrE4rPvWWtfbvRLVKdxbV03PRN7lMzcHx7Z1J3/pubhtml?pli=1"

# Fetch the page content
response = requests.get(url)
response.raise_for_status()  # Raise an error for bad status codes

# Parse the HTML content
soup = BeautifulSoup(response.text, 'html.parser')

# Find the table (Google Sheets data is rendered in <table> elements)
table = soup.find("table")

# # Attempt to read Headers in csv
# thead = table.find("thead")
# if thead:
#     header_row = thead.find_all("th")  # Extract <th> tags from <thead>
# else:
#     header_row = table.find_all("tr")[0].find_all("th")  # Extract <th> tags from the first row

# headers = [header.get_text(strip=True) for header in header_row]
# print("Headers:", headers)

# Find the column headers directly from the Product model (no need for manual header extraction)
headers = ["heart_logo", "image", "matching_wallet", "name", "size", "hard_tag_or_soft_tag", "date_released", "bag_style", "pattern_type", "sequins", "franchise", "series_title", "exclusive", "loungefly_tag", "shops_if_exclusive", "country_if_exclusive", "other_tags", "matching_wallet_upc"]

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
        if image_url:
            image_url = urljoin(base_url, image_url.strip())

    # Prepare row data using the Product model
    row_data = Product(
      heart_logo=cells[0].get_text(strip=True) if len(cells) > 0 else "",
      image=cells[1].get_text(strip=True) if len(cells) > 1 else "",
      matching_wallet=cells[2].get_text(strip=True) if len(cells) > 2 else "",
      name=cells[3].get_text(strip=True) if len(cells) > 3 else "",
      size=cells[4].get_text(strip=True) if len(cells) > 4 else "",
      hard_tag_or_soft_tag=cells[5].get_text(strip=True) if len(cells) > 5 else "",
      date_released=cells[6].get_text(strip=True) if len(cells) > 6 else "",
      bag_style=cells[7].get_text(strip=True) if len(cells) > 7 else "",
      pattern_type=cells[8].get_text(strip=True) if len(cells) > 8 else "",
      sequins=cells[9].get_text(strip=True) if len(cells) > 9 else "",
      franchise=cells[10].get_text(strip=True) if len(cells) > 10 else "",
      series_title=cells[11].get_text(strip=True) if len(cells) > 11 else "",
      exclusive=cells[12].get_text(strip=True) if len(cells) > 12 else "",
      loungefly_tag=cells[13].get_text(strip=True) if len(cells) > 13 else "",
      shops_if_exclusive=cells[14].get_text(strip=True) if len(cells) > 14 else "",
      country_if_exclusive=cells[15].get_text(strip=True) if len(cells) > 15 else "",
      other_tags=cells[16].get_text(strip=True) if len(cells) > 16 else "",
      matching_wallet_upc=cells[17].get_text(strip=True) if len(cells) > 17 else ""
    )

    # Convert to dictionary (matching the column names in the CSV)
    row_dict = row_data.to_dict()

    # Append to data list
    data.append(row_dict)

    # Print row_dict to verify
    #print(row_dict)

# Write data to CSV
csv_file = "product_data.csv"
with open(csv_file, mode="w", newline="", encoding="utf-8") as f:
  writer = csv.DictWriter(f, fieldnames=headers)
  writer.writeheader()  # Write the header row
  writer.writerows(data)  # Write the data row

print(f"Data has been written to {csv_file}")
