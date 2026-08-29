// // import "./RecentActivities.css";
// // import {
// //   FaFileAlt,
// //   FaLightbulb,
// //   FaQuestionCircle,
// //   FaUpload
// // } from "react-icons/fa";

// // function RecentActivities() {

// //   const activities = [
// //     {
// //       icon: <FaFileAlt />,
// //       title: "Summary Generated",
// //       description: "Your study material was summarized."
// //     },
// //     {
// //       icon: <FaLightbulb />,
// //       title: "Important Topics",
// //       description: "Important topics were extracted."
// //     },
// //     {
// //       icon: <FaQuestionCircle />,
// //       title: "Question Paper",
// //       description: "A practice question paper was generated."
// //     },
// //     {
// //       icon: <FaUpload />,
// //       title: "File Uploaded",
// //       description: "New study material was uploaded."
// //     }
// //   ];

// //   return (
// //     <section className="recent-activities">

// //       <h2>Recent Activities</h2>

// //       <div className="activity-list">

// //         {activities.map((activity, index) => (

// //           <div className="activity-item" key={index}>

// //             <div className="activity-icon">
// //               {activity.icon}
// //             </div>

// //             <div className="activity-content">

// //               <h3>{activity.title}</h3>

// //               <p>{activity.description}</p>

// //             </div>

// //           </div>

// //         ))}

// //       </div>

// //     </section>
// //   );
// // }

// // export default RecentActivities;



// import "./RecentActivities.css";

// import {
//   FaFileAlt,
//   FaLightbulb,
//   FaQuestionCircle,
//   FaUpload
// } from "react-icons/fa";

// function RecentActivities() {

//   const activities = [
//     {
//       icon: <FaFileAlt />,
//       title: "Summary Generated",
//       description: "Study material summarized."
//     },
//     {
//       icon: <FaLightbulb />,
//       title: "Important Topics",
//       description: "Key topics extracted."
//     },
//     {
//       icon: <FaQuestionCircle />,
//       title: "Question Paper",
//       description: "Practice paper generated."
//     },
//     {
//       icon: <FaUpload />,
//       title: "File Uploaded",
//       description: "New study material uploaded."
//     }
//   ];

//   return (
//     <section className="recent-activities">

//       <h2>Recent Activities</h2>

//       <div className="activity-list">

//         {activities.map((activity, index) => (

//           <div className="activity-item" key={index}>

//             <div className="activity-icon">
//               {activity.icon}
//             </div>

//             <div className="activity-content">

//               <h3>{activity.title}</h3>

//               <p>{activity.description}</p>

//             </div>

//           </div>

//         ))}

//       </div>

//     </section>
//   );
// }

// export default RecentActivities;



import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import "./RecentActivities.css";

import {
  FaFileAlt,
  FaLightbulb,
  FaQuestionCircle,
  FaUpload
} from "react-icons/fa";


function RecentActivities() {

  const [activities, setActivities] = useState([]);

  const navigate = useNavigate();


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
    <section className="recent-activities">

      <h2
  className="recent-activities-title"
  onClick={() => navigate("/activities")}
>
  Recent Activities <span>→</span>
</h2>

      <div className="activity-list">

        {activities.slice(0, 4).map((activity) => (

          <div
  className="activity-item"
  key={activity.id}
>

            <div className="activity-icon">
              {getIcon(activity.activity_type)}
            </div>

            <div className="activity-content">

              <h3>{activity.activity_type}</h3>

              <p>{activity.description}</p>

            </div>

          </div>

        ))}

      </div>


      

    </section>
  );
}

export default RecentActivities;