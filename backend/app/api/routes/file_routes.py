from fastapi import APIRouter, UploadFile, File, Form
from app.services.file_service import upload_file

router = APIRouter(
    prefix="/files",
    tags=["Files"]
)

@router.post("/upload")
def upload(
    user_id: str = Form(...),
    file: UploadFile = File(...)
):

    file_id = upload_file(user_id, file)

    return {
        "message": "File uploaded successfully",
        "file_id": file_id
    }