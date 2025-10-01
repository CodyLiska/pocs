from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from webdriver_manager.chrome import ChromeDriverManager
import json

# Set up the WebDriver
service = Service(ChromeDriverManager().install())
driver = webdriver.Chrome(service=service)

try:
    print("Launching browser...")
    url = "https://docs.google.com/spreadsheets/u/0/d/e/2PACX-1vSW5bdsh7EvEHFZhARFk2DTJMvGhVbTJiW3lBuS0IJrE4rPvWWtfbvRLVKdxbV03PRN7lMzcHx7Z1J3/pubhtml"
    driver.get(url)
    print("Page loaded...")

    # Wait for the table to appear
    print("Waiting for table...")
    WebDriverWait(driver, 20).until(EC.presence_of_element_located((By.TAG_NAME, "table")))
    print("Table found!")

    # Extract the table
    table = driver.find_element(By.TAG_NAME, "table")
    rows = table.find_elements(By.TAG_NAME, "tr")

    # Extract data
    data = []
    for row in rows:
        cells = row.find_elements(By.TAG_NAME, "td")
        row_data = [cell.text for cell in cells]
        data.append(row_data)

    # Format data into JSON
    output = {"data": data}

    # Write to a JSON file
    output_file = "selenium_scraped_data.json"
    with open(output_file, "w", encoding="utf-8") as f:
        json.dump(output, f, indent=4, ensure_ascii=False)

    print(f"Data written to {output_file}")

finally:
    driver.quit()
    print("Browser closed.")
