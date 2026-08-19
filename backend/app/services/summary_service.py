# from bson import ObjectId

# from app.database.mongodb import files_collection
# from app.utils.file_reader import extract_text


# def generate_summary(file_id: str):

#     # Find file in MongoDB
#     file = files_collection.find_one(
#         {"_id": ObjectId(file_id)}
#     )

#     if not file:
#         return None

#     # Get file path
#     file_path = file["file_path"]

#     # Extract text
#     text = extract_text(file_path)

#     # Return extracted text (AI will come later)
#     return text


from bson import ObjectId

from app.database.mongodb import files_collection
from app.utils.file_reader import extract_text
from app.utils.ai_service import generate_summary as ai_generate_summary
from datetime import datetime
from app.database.mongodb import ai_generated_collection
from app.services.activity_service import create_activity


def generate_summary(file_id: str):

    file = files_collection.find_one(
        {"_id": ObjectId(file_id)}
    )

    if not file:
        return None

    file_path = file["file_path"]

    text = extract_text(file_path)

    summary = ai_generate_summary(text)
    
    ai_generated_collection.insert_one({
    "user_id": file["user_id"],
    "file_id": str(file["_id"]),
    "feature_type": "summary",
    "generated_content": summary,
    "generated_at": datetime.now()
})
    create_activity(
    file["user_id"],
    "Summary Generated",
    f"Generated summary for {file['name']}"
)
    return summary