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
//       description: "Your study material was summarized."
//     },
//     {
//       icon: <FaLightbulb />,
//       title: "Important Topics",
//       description: "Important topics were extracted."
//     },
//     {
//       icon: <FaQuestionCircle />,
//       title: "Question Paper",
//       description: "A practice question paper was generated."
//     },
//     {
//       icon: <FaUpload />,
//       title: "File Uploaded",
//       description: "New study material was uploaded."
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



import "./RecentActivities.css";

import {
  FaFileAlt,
  FaLightbulb,
  FaQuestionCircle,
  FaUpload
} from "react-icons/fa";

function RecentActivities() {

  const activities = [
    {
      icon: <FaFileAlt />,
      title: "Summary Generated",
      description: "Study material summarized."
    },
    {
      icon: <FaLightbulb />,
      title: "Important Topics",
      description: "Key topics extracted."
    },
    {
      icon: <FaQuestionCircle />,
      title: "Question Paper",
      description: "Practice paper generated."
    },
    {
      icon: <FaUpload />,
      title: "File Uploaded",
      description: "New study material uploaded."
    }
  ];

  return (
    <section className="recent-activities">

      <h2>Recent Activities</h2>

      <div className="activity-list">

        {activities.map((activity, index) => (

          <div className="activity-item" key={index}>

            <div className="activity-icon">
              {activity.icon}
            </div>

            <div className="activity-content">

              <h3>{activity.title}</h3>

              <p>{activity.description}</p>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default RecentActivities;