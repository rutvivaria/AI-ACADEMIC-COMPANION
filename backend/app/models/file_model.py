from pydantic import BaseModel, Field
from datetime import datetime


class FileInDB(BaseModel):
    user_id: str
    name: str
    file_size: int
    file_path: str
    upload_date: datetime = Field(default_factory=datetime.now)