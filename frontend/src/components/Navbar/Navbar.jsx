// import { FaGraduationCap, FaHome, FaRegUser } from "react-icons/fa";
// import "./Navbar.css";

// function Navbar() {
//   return (
//     <nav className="app-navbar">

//       <div className="logo-section">
//         <FaGraduationCap />
//         <div className="logo-text">
//           <h2>AI Academic</h2>
//           <p>Companion</p>
//         </div>
//       </div>

//       <div className="nav-links">

//        <FaHome />

//         <FaRegUser />

//         <span>|</span>

//         <a href="">Login</a>

//         <span>/</span>

//         <a href="">Register</a>

//       </div>

//     </nav>
//   );
// }

// export default Navbar; 



import { Link, useNavigate } from "react-router-dom";
import { FaGraduationCap, FaHome, FaRegUser } from "react-icons/fa";
import "./Navbar.css";


function Navbar() {

  const navigate = useNavigate();

  const token = localStorage.getItem("access_token");

  const handleLogout = () => {

    localStorage.removeItem("access_token");
    localStorage.removeItem("user_id");
    localStorage.removeItem("full_name");
    localStorage.removeItem("email");

    navigate("/login");
  };

  return (
    <nav className="app-navbar">

      <div className="logo-section">

        <FaGraduationCap />

        <div className="logo-text">
          <h2>AI Academic</h2>
          <p>Companion</p>
        </div>

      </div>


      <div className="nav-links">

        <Link to="/">
          <FaHome />
        </Link>

        <Link to="/account">
  <FaRegUser />
</Link>

        <span>|</span>

        {token ? (

          <button
            className="logout-button"
            onClick={handleLogout}
          >
            Logout
          </button>

        ) : (

          <>
            <Link to="/login">
              Login
            </Link>

            <span>/</span>

            <Link to="/register">
              Register
            </Link>
          </>

        )}

      </div>

    </nav>
  );
}

export default Navbar;