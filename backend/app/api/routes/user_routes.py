# from fastapi import APIRouter, HTTPException
# from app.models.user_model import UserRegister
# from app.services.user_service import register_user

# router = APIRouter(prefix="/users", tags=["Users"])


# @router.post("/register")
# def register(user: UserRegister):

#     user_id = register_user(user)

#     if user_id is None:
#         raise HTTPException(
#             status_code=400,
#             detail="Email already registered"
#         )

#     return {
#         "message": "User registered successfully",
#         "user_id": user_id
#     }



from fastapi import APIRouter, HTTPException

from app.core.security import create_access_token

from app.models.user_model import UserRegister, UserLogin

from app.services.user_service import (
    register_user,
    login_user
)

from fastapi import APIRouter, HTTPException, Depends
from app.core.security import decode_access_token
from app.services.user_service import get_user_by_id
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials


router = APIRouter(
    prefix="/users",
    tags=["Users"]
)
security = HTTPBearer()

@router.post("/register")
def register(user: UserRegister):

    user_id = register_user(user)

    if user_id is None:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    return {
        "message": "User registered successfully",
        "user_id": user_id
    }


# @router.post("/login")
# def login(user: UserLogin):

#     logged_in_user = login_user(
#         user.email,
#         user.password
#     )

#     if logged_in_user is None:
#         raise HTTPException(
#             status_code=401,
#             detail="Invalid email or password"
#         )

#     return {
#         "message": "Login successful",
#         "user_id": str(logged_in_user["_id"]),
#         "full_name": logged_in_user["full_name"],
#         "email": logged_in_user["email"]
#     }

@router.post("/login")
def login(user: UserLogin):

    logged_in_user = login_user(
        user.email,
        user.password
    )

    if logged_in_user is None:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    access_token = create_access_token(
        {
            "sub": str(logged_in_user["_id"]),
            "email": logged_in_user["email"]
        }
    )

    return {
        "message": "Login successful",
        "access_token": access_token,
        "token_type": "bearer",
        "user_id": str(logged_in_user["_id"]),
        "full_name": logged_in_user["full_name"],
        "email": logged_in_user["email"]
    }

@router.get("/me")
def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security)
):
    token = credentials.credentials

    payload = decode_access_token(token)

    if payload is None:
        raise HTTPException(
            status_code=401,
            detail="Invalid or expired token"
        )

    user_id = payload.get("sub")

    user = get_user_by_id(user_id)

    if user is None:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    return {
        "user_id": str(user["_id"]),
        "full_name": user["full_name"],
        "email": user["email"],
        "created_at": user["created_at"]
    }