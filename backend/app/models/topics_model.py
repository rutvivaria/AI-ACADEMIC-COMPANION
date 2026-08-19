from pydantic import BaseModel

class TopicsRequest(BaseModel):
    file_id: str