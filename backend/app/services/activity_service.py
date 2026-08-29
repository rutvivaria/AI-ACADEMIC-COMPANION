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


def get_recent_activities(user_id, limit=10):

    activities = activities_collection.find(
        {
            "user_id": ObjectId(user_id)
        }
    ).sort(
        "activity_date",
        -1
    ).limit(limit)

    result = []

    for activity in activities:

        result.append({
            "id": str(activity["_id"]),
            "activity_type": activity["activity_type"],
            "description": activity["description"],
            "activity_date": activity["activity_date"].isoformat()
        })

    return result