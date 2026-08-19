from fastapi import APIRouter

from app.models.planner_model import PlannerRequest
from app.services.planner_service import generate_planner

router = APIRouter(
    prefix="/planner",
    tags=["Study Planner"]
)

@router.post("/generate")
def generate(request: PlannerRequest):

    planner = generate_planner(request.file_id)

    if planner is None:
        return {
            "message": "File not found"
        }

    return {
        "message": "Study planner generated successfully",
        "study_plan": planner
    }