from fastapi import APIRouter, HTTPException, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

from app.core.security import decode_access_token
# from app.services.activity_service import get_recent_activities
from app.services.activity_service import get_recent_activities
from app.services.report_service import generate_study_report


router = APIRouter(
    prefix="/activities",
    tags=["Activities"]
)

security = HTTPBearer()


@router.get("/recent")
def recent_activities(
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

    if not user_id:
        raise HTTPException(
            status_code=401,
            detail="Invalid token"
        )

    activities = get_recent_activities(user_id)

    return activities

@router.get("/report")
def study_report(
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

    if not user_id:
        raise HTTPException(
            status_code=401,
            detail="Invalid token"
        )

    report = generate_study_report(user_id)

    return report