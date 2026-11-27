from fastapi import APIRouter
from pydantic import BaseModel

from app.utils.chat_service import generate_chat_response


router = APIRouter(
    prefix="/chat",
    tags=["Chat"]
)


class ChatMessage(BaseModel):
    role: str
    content: str


class ChatRequest(BaseModel):
    message: str
    history: list[ChatMessage] = []


# @router.post("/")
# def chat(request: ChatRequest):

#     history = [
#         {
#             "role": message.role,
#             "content": message.content
#         }
#         for message in request.history
#     ]

#     response = generate_chat_response(
#         request.message,
#         history
#     )

#     return {
#         "reply": response
#     }


@router.post("/")
async def chat(request: ChatRequest):

    print("CHAT REQUEST RECEIVED:", request.message)

    history = [
        {
            "role": message.role,
            "content": message.content
        }
        for message in request.history
    ]

    response = await generate_chat_response(
        request.message,
        history
    )

    print("CHAT RESPONSE:", response)

    return {
        "reply": response
    }