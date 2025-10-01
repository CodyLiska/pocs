import time
import pandas as pd
import sys
import json

def convert_parquet(file_path, format_option):
    df = pd.read_parquet(file_path, engine='pyarrow')
    
    # Convert based on the selected format
    if format_option == "csv":
        output_file = 'converted_output.csv'
        df.to_csv(output_file, index=False)
    elif format_option == "excel":
        output_file = 'converted_output.xlsx'
        df.to_excel(output_file, index=False)
    elif format_option == "json":
        output_file = 'converted_output.json'
        df.to_json(output_file, orient='records')
    elif format_option == "html":
        output_file = 'converted_output.html'
        df.to_html(output_file, index=False)
    elif format_option == "notebook":
        output_file = 'converted_output.md'
        df.to_markdown(output_file)
    elif format_option == "parquet":
        output_file = 'converted_output.parquet'
        df.to_parquet(output_file, index=False)
    else:
        return "Invalid format selected."

    # Return the DataFrame as JSON if compatible
    if format_option in ["csv", "json", "parquet"]:
        if format_option == "csv":
          return df.to_csv(index=False)  # Returns CSV string
        elif format_option == "json":
          return df.to_json(orient="records", lines=True)  # Returns JSON string in a readable format
        elif format_option == "parquet":
          return df.to_parquet(index=False)  # Returns Parquet file

    return f"Conversion completed. Output file saved as {output_file}"

if __name__ == "__main__":
    file_path = sys.argv[1]
    format_option = sys.argv[2] if len(sys.argv) > 2 else "csv"
    print(convert_parquet(file_path, format_option))
