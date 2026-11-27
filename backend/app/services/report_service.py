# # import pandas as pd
# # from bson import ObjectId

# # from app.database.mongodb import activities_collection, files_collection
# import pandas as pd
# import matplotlib.pyplot as plt
# import os

# from bson import ObjectId

# from app.database.mongodb import activities_collection, files_collection

# def generate_study_report(user_id):

#     user_object_id = ObjectId(user_id)

#     # Get all activities of the user
#     activities = list(
#         activities_collection.find(
#             {"user_id": user_object_id}
#         )
#     )

#     # Get all files of the user
#     files = list(
#         files_collection.find(
#             {"user_id": user_object_id}
#         )
#     )

#     # Convert activities to DataFrame
#     activity_data = []

#     for activity in activities:
#         activity_data.append({
#             "activity_type": activity["activity_type"],
#             "activity_date": activity["activity_date"]
#         })

#     df = pd.DataFrame(activity_data)

#     # Total Activities
#     total_activities = len(activities)

#     # Total Files
#     total_files = len(files)

#     # Total Features
#     feature_names = set()

#     for activity in activities:

#         activity_type = activity["activity_type"]

#         if "Summary" in activity_type:
#             feature_names.add("Summarization")

#         elif "Important Topics" in activity_type:
#             feature_names.add("Important Topics")

#         elif "Question Paper" in activity_type:
#             feature_names.add("Question Paper")

#         elif "Study Planner" in activity_type:
#             feature_names.add("Study Planner")

#         elif "Chat" in activity_type:
#             feature_names.add("Chat")

#         elif "File" in activity_type:
#             feature_names.add("File Upload")

#     total_features = len(feature_names)

#     # Feature usage
#     feature_usage = {}

#     for feature in feature_names:
#         feature_usage[feature] = 0

#     for activity in activities:

#         activity_type = activity["activity_type"]

#         if "Summary" in activity_type:
#             feature_usage["Summarization"] += 1

#         elif "Important Topics" in activity_type:
#             feature_usage["Important Topics"] += 1

#         elif "Question Paper" in activity_type:
#             feature_usage["Question Paper"] += 1

#         elif "Study Planner" in activity_type:
#             feature_usage["Study Planner"] += 1

#         elif "Chat" in activity_type:
#             feature_usage["Chat"] += 1

#         elif "File" in activity_type:
#             feature_usage["File Upload"] += 1

#     # Most used feature
#     most_used_feature = "No activity yet"

#     if feature_usage:
#         most_used_feature = max(
#             feature_usage,
#             key=feature_usage.get
#         )

#     return {
#         "total_activities": total_activities,
#         "total_files": total_files,
#         "total_features": total_features,
#         "feature_usage": feature_usage,
#         "most_used_feature": most_used_feature
#     }


# import pandas as pd
# import matplotlib.pyplot as plt
# import os




import matplotlib

matplotlib.use("Agg")

import pandas as pd
import matplotlib.pyplot as plt
import os

from app.database.mongodb import activities_collection, files_collection
from bson import ObjectId


def generate_study_report(user_id):

    user_object_id = ObjectId(user_id)

    # Get all activities of the user
    activities = list(
        activities_collection.find(
            {"user_id": user_object_id}
        )
    )

    # Get all files of the user
    files = list(
        files_collection.find(
            {"user_id": user_object_id}
        )
    )

    # Convert activities to DataFrame
    activity_data = []

    for activity in activities:
        activity_data.append({
            "activity_type": activity["activity_type"],
            "activity_date": activity["activity_date"]
        })

    df = pd.DataFrame(activity_data)

    # Total Activities
    total_activities = len(activities)

    # Total Files
    total_files = len(files)

    # Total Features
    feature_names = set()

    for activity in activities:

        activity_type = activity["activity_type"]

        if "Summary" in activity_type:
            feature_names.add("Summarization")

        elif "Important Topics" in activity_type:
            feature_names.add("Important Topics")

        elif "Question Paper" in activity_type:
            feature_names.add("Question Paper")

        elif "Study Planner" in activity_type:
            feature_names.add("Study Planner")

        elif "Chat" in activity_type:
            feature_names.add("Chat")

        elif "File" in activity_type:
            feature_names.add("File Upload")

    total_features = len(feature_names)

    # Feature Usage
    feature_usage = {}

    for feature in feature_names:
        feature_usage[feature] = 0

    for activity in activities:

        activity_type = activity["activity_type"]

        if "Summary" in activity_type:
            feature_usage["Summarization"] += 1

        elif "Important Topics" in activity_type:
            feature_usage["Important Topics"] += 1

        elif "Question Paper" in activity_type:
            feature_usage["Question Paper"] += 1

        elif "Study Planner" in activity_type:
            feature_usage["Study Planner"] += 1

        elif "Chat" in activity_type:
            feature_usage["Chat"] += 1

        elif "File" in activity_type:
            feature_usage["File Upload"] += 1

    # Most Used Feature
    most_used_feature = "No activity yet"

    if feature_usage:
        most_used_feature = max(
            feature_usage,
            key=feature_usage.get
        )

    # Default Study Pattern
    study_pattern = "No study activity recorded yet."

    # --------------------------------------------------
    # Weekly Activity Graph
    # --------------------------------------------------

    weekly_graph = None

    if not df.empty:

        df["activity_date"] = pd.to_datetime(
            df["activity_date"]
        )

        df["day"] = df["activity_date"].dt.strftime("%a")

        day_order = [
            "Mon",
            "Tue",
            "Wed",
            "Thu",
            "Fri",
            "Sat",
            "Sun"
        ]

        daily_counts = (
            df["day"]
            .value_counts()
            .reindex(
                day_order,
                fill_value=0
            )
        )

        # Study Pattern
        max_day = daily_counts.idxmax()
        max_day_count = daily_counts.max()

        study_pattern = (
            f"You are most active on {max_day}, "
            f"with {max_day_count} study activities."
        )

        # Create Weekly Activity Graph
        plt.figure(figsize=(9, 4.5))

        plt.plot(
            day_order,
            daily_counts.values,
            marker="o",
            linewidth=2
        )

        # Show exact number above every point
        for i, value in enumerate(daily_counts.values):

            plt.text(
                i,
                value + 0.15,
                str(value),
                ha="center",
                fontsize=10
            )

        plt.title(
            "Study Activity by Day",
            fontsize=14
        )

        plt.xlabel("Day")

        plt.ylabel("Number of Activities")

        plt.grid(
            axis="y",
            linestyle="--",
            alpha=0.3
        )

        max_value = max(daily_counts.values)

        plt.ylim(
            0,
            max(max_value + 1, 2)
        )

        plt.tight_layout()

        # Create folder for generated graphs
        graph_folder = "generated_reports"

        os.makedirs(
            graph_folder,
            exist_ok=True
        )

        graph_path = os.path.join(
            graph_folder,
            f"{user_id}_weekly_activity.png"
        )

        plt.savefig(
            graph_path,
            dpi=120
        )

        plt.close()

        weekly_graph = graph_path

    # --------------------------------------------------
    # Feature Usage Bar Chart
    # --------------------------------------------------

    feature_graph = None

    if feature_usage:

        features = list(feature_usage.keys())
        usage_counts = list(feature_usage.values())

        plt.figure(figsize=(9, 4.5))

        plt.bar(
            features,
            usage_counts
        )

        plt.title(
            "Feature Usage",
            fontsize=14
        )

        plt.xlabel("Features")

        plt.ylabel("Number of Uses")

        plt.xticks(
            rotation=20
        )

        plt.grid(
            axis="y",
            linestyle="--",
            alpha=0.3
        )

        plt.tight_layout()

        # Create folder for generated graphs
        graph_folder = "generated_reports"

        os.makedirs(
            graph_folder,
            exist_ok=True
        )

        graph_path = os.path.join(
            graph_folder,
            f"{user_id}_feature_usage.png"
        )

        plt.savefig(
            graph_path,
            dpi=120
        )

        plt.close()

        feature_graph = graph_path

    # --------------------------------------------------
    # Final Report
    # --------------------------------------------------

    return {
        "total_activities": total_activities,
        "total_files": total_files,
        "total_features": total_features,
        "feature_usage": feature_usage,
        "most_used_feature": most_used_feature,
        "study_pattern": study_pattern,
        "weekly_graph": weekly_graph,
        "feature_graph": feature_graph
    }