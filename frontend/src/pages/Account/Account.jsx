import Navbar from "../../components/Navbar/Navbar";
import {
  FaUser,
  FaEnvelope,
  FaCalendarAlt
} from "react-icons/fa";

import "./Account.css";

import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";


function Account() {

  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  useEffect(() => {

    // const fetchUser = async () => {

    //   const token = localStorage.getItem("access_token");

    //   try {

    //     const response = await fetch(
    //       "http://127.0.0.1:8000/users/me",
    //       {
    //         headers: {
    //           Authorization: `Bearer ${token}`,
    //         },
    //       }
    //     );

    //     if (!response.ok) {
    //       throw new Error("Failed to fetch user");
    //     }

    //     const data = await response.json();

    //     setUser(data);

    //   } catch (error) {

    //     console.error("Error fetching user:", error);

    //   }

    // };

    const fetchUser = async () => {

  const token = localStorage.getItem("access_token");

  console.log("TOKEN:", token);

  try {

    const response = await fetch(
      "http://127.0.0.1:8000/users/me",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    console.log("STATUS:", response.status);

    const data = await response.json();

    console.log("RESPONSE:", data);

    if (!response.ok) {
      throw new Error(data.detail || "Failed to fetch user");
    }

    setUser(data);

  } catch (error) {

    console.error("ACCOUNT ERROR:", error);

  }
};

    fetchUser();

  }, []);


  if (!user) {
    return <p>Loading...</p>;
  }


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

            <div className="account-right">


              <div
                className="account-info-card clickable-card"
                onClick={() => navigate("/files")}
              >

                <h2>Your uploaded files</h2>

                <div className="empty-content">
                  View and manage your uploaded files.
                </div>

              </div>


              <div className="account-info-card">

                <h2>Recent Activities</h2>

                <div className="empty-content">
                  Your recent activities will appear here.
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