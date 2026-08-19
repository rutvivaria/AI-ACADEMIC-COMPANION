import fitz
import os 

def extract_text(file_path):
    if file_path.lower().endswith(".pdf"):
        document = fitz.open(file_path)
        text = ""
        for page in document:
            text += page.get_text()
        document.close()
        return text