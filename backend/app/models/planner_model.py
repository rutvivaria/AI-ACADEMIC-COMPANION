from pydantic import BaseModel

class PlannerRequest(BaseModel):
    file_id: str