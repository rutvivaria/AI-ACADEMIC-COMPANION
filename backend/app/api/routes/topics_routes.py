from fastapi import APIRouter

from app.models.topics_model import TopicsRequest
from app.services.topics_service import generate_important_topics

router = APIRouter(
    prefix="/topics",
    tags=["Important Topics"]
)

@router.post("/generate")
def generate(request: TopicsRequest):

    topics = generate_important_topics(request.file_id)

    if topics is None:
        return {
            "message": "File not found"
        }

    return {
        "message": "Important topics generated successfully",
        "topics": topics
    }