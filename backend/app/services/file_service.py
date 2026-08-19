import os
import shutil
from datetime import datetime
from bson import ObjectId
import uuid

from fastapi import UploadFile
from app.database.mongodb import files_collection


def upload_file(user_id: str, file: UploadFile):

    # Create file path
    # file_path = os.path.join("uploads", file.filename)
    unique_filename = f"{uuid.uuid4()}_{file.filename}"

    file_path = os.path.join("uploads", unique_filename)

    # Save file in uploads folder
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # Get file size
    file_size = os.path.getsize(file_path)

    # Prepare metadata
    file_data = {
        "user_id": ObjectId(user_id),
        "name": file.filename,
        "file_size": file_size,
        "file_path": file_path,
        "upload_date": datetime.now()
    }

    # Store metadata in MongoDB
    result = files_collection.insert_one(file_data)

    # Return inserted file ID
    return str(result.inserted_id)