# from datetime import datetime
# from app.database.mongodb import users_collection


# def register_user(user_data):

#     # Convert Pydantic model to dictionary
#     user_dict = user_data.model_dump()

#     # Check if email already exists
#     existing_user = users_collection.find_one(
#         {"email": user_dict["email"]}
#     )

#     if existing_user:
#         return None

#     # Add registration date and time
#     user_dict["created_at"] = datetime.now()

#     # Insert user into MongoDB
#     result = users_collection.insert_one(user_dict)

#     # Return inserted user ID
#     return str(result.inserted_id)


from datetime import datetime

from pwdlib import PasswordHash

from app.database.mongodb import users_collection


password_hash = PasswordHash.recommended()


def hash_password(password: str):
    return password_hash.hash(password)


def verify_password(plain_password: str, hashed_password: str):
    return password_hash.verify(
        plain_password,
        hashed_password
    )

def register_user(user_data):

    user_dict = user_data.model_dump()

    # Check if email already exists
    existing_user = users_collection.find_one(
        {"email": user_dict["email"]}
    )

    if existing_user:
        return None

    # Hash password before storing it
    user_dict["password"] = hash_password(user_dict["password"])

    # Add registration date
    user_dict["created_at"] = datetime.now()

    # Insert user
    result = users_collection.insert_one(user_dict)

    return str(result.inserted_id)


def login_user(email: str, password: str):

    # Find user by email
    user = users_collection.find_one(
        {"email": email}
    )

    if not user:
        return None

    # Verify password
    if not verify_password(
        password,
        user["password"]
    ):
        return None
    return user 

def get_user_by_id(user_id: str):

        from bson import ObjectId

        user = users_collection.find_one(
            {"_id": ObjectId(user_id)}
        )


        return user