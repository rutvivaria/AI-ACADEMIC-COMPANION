# from pydantic import BaseModel, EmailStr
# from datetime import datetime


# class UserRegister(BaseModel):
#     full_name: str
#     email: EmailStr
#     password: str


# class UserInDB(UserRegister):
#     created_at: datetime = datetime.now()


from pydantic import BaseModel, EmailStr
from datetime import datetime


class UserRegister(BaseModel):
    full_name: str
    email: EmailStr
    password: str


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserInDB(UserRegister):
    created_at: datetime

class UserProfile(BaseModel):

    full_name: str
    email: EmailStr
    created_at: datetime