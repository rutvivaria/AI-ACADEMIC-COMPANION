from pydantic import BaseModel

class QuestionRequest(BaseModel):
    file_id: str