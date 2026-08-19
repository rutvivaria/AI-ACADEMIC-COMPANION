from pydantic import BaseModel


class AIContent(BaseModel):
    user_id: str
    file_id: str
    feature_type: str
    generated_content: str