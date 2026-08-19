from bson import ObjectId
from datetime import datetime

from app.database.mongodb import files_collection, ai_generated_collection
from app.utils.file_reader import extract_text
from app.utils.question_ai_service import generate_question_paper
from app.services.activity_service import create_activity


def generate_questions(file_id: str):

    file = files_collection.find_one(
        {"_id": ObjectId(file_id)}
    )

    if not file:
        return None

    text = extract_text(file["file_path"])

    questions = generate_question_paper(text)

    ai_generated_collection.insert_one({
        "user_id": file["user_id"],
        "file_id": str(file["_id"]),
        "feature_type": "question_paper",
        "generated_content": questions,
        "generated_at": datetime.now()
    })
    create_activity(
    file["user_id"],
    "Question Paper Generated",
    f"Generated question paper for {file['name']}"
)

    return questions