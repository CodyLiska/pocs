from flask import Flask, render_template, request, jsonify
import os
import subprocess
import sys
import json

app = Flask(__name__)
UPLOAD_FOLDER = 'uploads'
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/execute', methods=['POST'])
def execute():
    format_option = request.form.get("formatOption")
    file = request.files.get("file")

    if not file:
        return jsonify({"error": "No file provided."})

    file_path = os.path.join(UPLOAD_FOLDER, file.filename)
    file.save(file_path)

    try:
        result = subprocess.run(
            [sys.executable, 'ready.py', file_path, format_option],
            capture_output=True,
            text=True
        )

        if result.stderr:
            return jsonify({"error": result.stderr})

        # Pass JSON data if it's compatible with display
        try:
            output_data = json.loads(result.stdout)
            return jsonify({"output": output_data})
        except json.JSONDecodeError:
            return jsonify({"output": result.stdout})

    except Exception as e:
        return jsonify({"error": str(e)})
    
if __name__ == '__main__':
    app.run(debug=True)
