from datetime import datetime
from bson import ObjectId

from app.database.mongodb import activities_collection


def create_activity(user_id, activity_type, description):

    activities_collection.insert_one({
        "user_id": ObjectId(user_id),
        "activity_type": activity_type,
        "description": description,
        "activity_date": datetime.now()
    })