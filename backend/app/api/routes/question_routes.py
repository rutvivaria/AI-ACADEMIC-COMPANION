from fastapi import APIRouter

from app.models.question_model import QuestionRequest
from app.services.question_service import generate_questions

router = APIRouter(
    prefix="/questions",
    tags=["Question Paper"]
)

@router.post("/generate")
def generate(request: QuestionRequest):

    questions = generate_questions(request.file_id)

    if questions is None:
        return {
            "message": "File not found"
        }

    return {
        "message": "Question paper generated successfully",
        "question_paper": questions
    }