from pymongo import MongoClient
from app.config.settings import MONGODB_URI, DATABASE_NAME

client = MongoClient(MONGODB_URI)

try:
    client.admin.command("ping")
    print("MongoDB Connected Successfully!")
except Exception as e:
    print("MongoDB Connection Failed:", e)

db = client[DATABASE_NAME]

users_collection = db["users"]
files_collection = db["files"]
activities_collection = db["activities"]
ai_generated_collection = db["ai_generated_content"]