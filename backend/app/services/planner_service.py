from bson import ObjectId
from datetime import datetime

from app.database.mongodb import files_collection, ai_generated_collection
from app.utils.file_reader import extract_text
from app.utils.planner_ai_service import generate_study_plan
from app.services.activity_service import create_activity


def generate_planner(file_id: str):

    file = files_collection.find_one(
        {"_id": ObjectId(file_id)}
    )

    if not file:
        return None

    text = extract_text(file["file_path"])

    planner = generate_study_plan(text)

    ai_generated_collection.insert_one({
        "user_id": file["user_id"],
        "file_id": str(file["_id"]),
        "feature_type": "study_planner",
        "generated_content": planner,
        "generated_at": datetime.now()
    })
    create_activity(
    file["user_id"],
    "Study Planner Generated",
    f"Generated study planner for {file['name']}"
)

    return planner