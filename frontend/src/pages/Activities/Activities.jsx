import { useEffect, useState } from "react";

import Navbar from "../../components/Navbar/Navbar";

import {
  FaFileAlt,
  FaLightbulb,
  FaQuestionCircle,
  FaUpload
} from "react-icons/fa";

import "./Activities.css";


function Activities() {

  const [activities, setActivities] = useState([]);


  useEffect(() => {

    const fetchActivities = async () => {

      const token = localStorage.getItem("access_token");

      try {

        const response = await fetch(
          "http://127.0.0.1:8000/activities/recent",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch activities");
        }

        const data = await response.json();

        setActivities(data);

      } catch (error) {

        console.error("ACTIVITY ERROR:", error);

      }
    };


    fetchActivities();

  }, []);


  const getIcon = (activityType) => {

    if (activityType.includes("Summary")) {
      return <FaFileAlt />;
    }

    if (activityType.includes("Important Topics")) {
      return <FaLightbulb />;
    }

    if (activityType.includes("Question Paper")) {
      return <FaQuestionCircle />;
    }

    if (activityType.includes("File")) {
      return <FaUpload />;
    }

    return <FaFileAlt />;
  };


  return (
    <>
      <Navbar />

      <div className="activities-page">

        <div className="activities-container">

          <h1>Recent Activities</h1>
          <p>
            View your recent AI-powered learning activities.
          </p>

          <div className="activities-list">

            {activities.map((activity) => (

              <div
                className="activity-card"
                key={activity.id}
              >

                <div className="activity-card-icon">
                  {getIcon(activity.activity_type)}
                </div>

                <div className="activity-card-content">

                  <h2>{activity.activity_type}</h2>

                  <p>{activity.description}</p>

                  <span>
                    {new Date(
                      activity.activity_date
                    ).toLocaleString()}
                  </span>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>
    </>
  );
}

export default Activities;