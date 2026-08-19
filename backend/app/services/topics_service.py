from bson import ObjectId
from datetime import datetime

from app.database.mongodb import files_collection, ai_generated_collection
from app.utils.file_reader import extract_text
from app.utils.topics_ai_service import generate_topics
from app.services.activity_service import create_activity


def generate_important_topics(file_id: str):

    file = files_collection.find_one(
        {"_id": ObjectId(file_id)}
    )

    if not file:
        return None

    file_path = file["file_path"]

    text = extract_text(file_path)

    topics = generate_topics(text)

    ai_generated_collection.insert_one({
        "user_id": file["user_id"],
        "file_id": str(file["_id"]),
        "feature_type": "important_topics",
        "generated_content": topics,
        "generated_at": datetime.now()
    })
    create_activity(
    file["user_id"],
    "Important Topics Generated",
    f"Generated important topics for {file['name']}"
)

    return topics