import Navbar from "../../components/Navbar/Navbar";
// import {
//   FaUser,
//   FaEnvelope,
//   FaCalendarAlt
// } from "react-icons/fa";
import {
  FaUser,
  FaEnvelope,
  FaCalendarAlt,
  FaFileAlt,
  FaLightbulb,
  FaQuestionCircle,
  FaUpload
} from "react-icons/fa";

import "./Account.css";

import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";


function Account() {

  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [activities, setActivities] = useState([]);

//   useEffect(() => {

//     // const fetchUser = async () => {

//     //   const token = localStorage.getItem("access_token");

//     //   try {

//     //     const response = await fetch(
//     //       "http://127.0.0.1:8000/users/me",
//     //       {
//     //         headers: {
//     //           Authorization: `Bearer ${token}`,
//     //         },
//     //       }
//     //     );

//     //     if (!response.ok) {
//     //       throw new Error("Failed to fetch user");
//     //     }

//     //     const data = await response.json();

//     //     setUser(data);

//     //   } catch (error) {

//     //     console.error("Error fetching user:", error);

//     //   }

//     // };

//     const fetchUser = async () => {

//   const token = localStorage.getItem("access_token");

//   console.log("TOKEN:", token);

//   try {

//     const response = await fetch(
//       "http://127.0.0.1:8000/users/me",
//       {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       }
//     );

//     console.log("STATUS:", response.status);

//     const data = await response.json();

//     console.log("RESPONSE:", data);

//     if (!response.ok) {
//       throw new Error(data.detail || "Failed to fetch user");
//     }

//     setUser(data);

//   } catch (error) {

//     console.error("ACCOUNT ERROR:", error);

//   }
// };

//     fetchUser();

//   }, []);
useEffect(() => {

  const fetchUser = async () => {

    const token = localStorage.getItem("access_token");

    try {

      const response = await fetch(
        "http://127.0.0.1:8000/users/me",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Failed to fetch user"
        );
      }

      setUser(data);

    } catch (error) {

      console.error("ACCOUNT ERROR:", error);

    }

  };


  const fetchFiles = async () => {

    const userId = localStorage.getItem("user_id");

    if (!userId) return;

    try {

      const response = await fetch(
        `http://127.0.0.1:8000/files/${userId}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Failed to fetch files"
        );
      }

      setUploadedFiles(data);

    } catch (error) {

      console.error("ACCOUNT FILE ERROR:", error);

    }

  };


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

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Failed to fetch activities"
        );
      }

      setActivities(data);

    } catch (error) {

      console.error("ACCOUNT ACTIVITY ERROR:", error);

    }

  };


  fetchUser();
  fetchFiles();
  fetchActivities();

}, []);

  if (!user) {
    return <p>Loading...</p>;
  }



  const getActivityIcon = (activityType) => {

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

      <div className="account-page">

        <div className="account-card">

          <div className="account-header">

            <h2>
              Hello, <span>{user.full_name}!</span>
            </h2>

            <p>Take a look at your details,</p>

          </div>


          <div className="account-content">

            {/* USER DETAILS */}

            <div className="user-details-card">

              <div className="profile-icon">
                <FaUser />
              </div>


              <div className="detail-row">

                <FaUser />

                <span>Name</span>

                <strong>{user.full_name}</strong>

              </div>


              <div className="detail-line"></div>


              <div className="detail-row">

                <FaEnvelope />

                <span>Email</span>

                <strong>{user.email}</strong>

              </div>


              <div className="detail-line"></div>


              <div className="detail-row">

                <FaCalendarAlt />

                <span>User since</span>

                <strong>
                  {new Date(user.created_at).toLocaleDateString()}
                </strong>

              </div>


              <div className="edit-profile">

                <button>
                  Edit Profile
                </button>

              </div>

            </div>


            {/* RIGHT SIDE */}

            {/* <div className="account-right">


              
              <div className="account-info-card">

                <h2
                  className="account-link"
                  onClick={() => navigate("/files")}
                >
                  Your Uploaded Files <span>→</span>
                </h2>

                <div className="empty-content">
                  View and manage your uploaded files.
                </div>

            </div>

              <div className="account-info-card">

                <h2
                  className="account-link"
                  onClick={() => navigate("/activities")}
                >
                  Recent Activities <span>→</span>
                </h2>

                <div className="empty-content">
                  View your recent activities.
                </div>

              </div>

            </div> */}

              <div className="account-right">


  {/* UPLOADED FILES */}

  <div className="account-info-card">

    <div className="account-section-header">

      <h2
        // className="account-link"
        // onClick={() => navigate("/my-files")}
      >
        Your Uploaded Files 
      </h2>

      <button
        className="view-more-button"
        onClick={() => navigate("/my-files")}
      >
        View more →
      </button>

    </div>


    <div className="account-preview-list">

      {uploadedFiles.length === 0 ? (

        <p className="account-empty">
          No uploaded files yet.
        </p>

      ) : (

        uploadedFiles.slice(0, 2).map((file) => (

          <div
            className="account-preview-item"
            key={file.file_id}
          >

            <div className="account-preview-icon">
              <FaFileAlt />
            </div>

            <div className="account-preview-content">

              <h3>{file.name}</h3>

              <p>
                Uploaded{" "}
                {file.upload_date
                  ? new Date(
                      file.upload_date
                    ).toLocaleDateString()
                  : ""}
              </p>

            </div>

          </div>

        ))

      )}

    </div>

  </div>



  {/* RECENT ACTIVITIES */}

  <div className="account-info-card">

    <div className="account-section-header">

      <h2
        // className="account-link"
        // onClick={() => navigate("/activities")}
      >
        Recent Activities 
      </h2>

      <button
        className="view-more-button"
        onClick={() => navigate("/activities")}
      >
        View more →
      </button>

    </div>


    <div className="account-preview-list">

      {activities.length === 0 ? (

        <p className="account-empty">
          No recent activities yet.
        </p>

      ) : (

        activities.slice(0, 2).map((activity) => (

          <div
            className="account-preview-item"
            key={activity.id}
          >

            <div className="account-preview-icon">
              {getActivityIcon(activity.activity_type)}
            </div>

            <div className="account-preview-content">

              <h3>{activity.activity_type}</h3>

              <p>{activity.description}</p>

            </div>

          </div>

        ))

      )}

    </div>

  </div>


</div>



          </div>

        </div>

      </div>

    </>
  );
}

export default Account;