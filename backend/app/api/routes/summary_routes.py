from fastapi import APIRouter
from app.models.summary_model import SummaryRequest
from app.services.summary_service import generate_summary

router = APIRouter(
    prefix="/summary",
    tags=["Summary"]
)


@router.post("/generate")
def generate(request: SummaryRequest):

    text = generate_summary(request.file_id)

    if text is None:
        return {
            "message": "File not found"
        }
    return {
    "message": "Summary generated successfully",
    "summary": text
}

#     return {
#     "message": "Text extracted successfully",
#     "characters": len(text),
#     "preview": text[:500]
# }