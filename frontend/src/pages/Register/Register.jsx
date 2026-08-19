// import Navbar from "../../components/Navbar/Navbar";
// import "./Register.css";
// import { Link } from "react-router-dom";

// function Register() {
//   return (
//     <>
//       <Navbar />

//       <div className="register-page">

//         <div className="register-card">

//           <h1>REGISTER</h1>

//           <p className="register-subtitle">
//             to save your files for
//             <br />
//             better response
//           </p>

//           <form>

//             <div className="form-group">
//               <label>Full Name</label>
//               <input
//                 type="text"
//                 placeholder="Enter your full name"
//               />
//             </div>

//             <div className="form-group">
//               <label>Email</label>
//               <input
//                 type="email"
//                 placeholder="Enter your email"
//               />
//             </div>

//             <div className="form-group">
//               <label>Password</label>
//               <input
//                 type="password"
//                 placeholder="Create a password"
//               />
//             </div>

//             <div className="form-group">
//               <label>Confirm Password</label>
//               <input
//                 type="password"
//                 placeholder="Confirm your password"
//               />
//             </div>

//             <button type="submit">
//               Register
//             </button>

//           </form>

//           <p className="already-registered">
//                 Already registered?
                
//           </p>

//           <p className="welcome-login">
//   You are welcomed buddy,
//   <Link to="/login"> Login</Link>
// </p>

//         </div>

//       </div>
//     </>
//   );
// }
 
// export default Register;




import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import "./Register.css";

function Register() {

  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {

    e.preventDefault();

    setError("");

    // Check passwords
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);

    try {

      const response = await fetch(
        "http://127.0.0.1:8000/users/register",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            full_name: fullName,
            email: email,
            password: password
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.detail || "Registration failed");
        return;
      }

      // Registration successful
      navigate("/login");

    } catch (error) {

      setError("Unable to connect to server");

    } finally {

      setLoading(false);

    }
  };

  return (
    <>
      <Navbar />

      <div className="register-page">

        <div className="register-card">

          <h1>REGISTER</h1>

          <p className="register-subtitle">
            to save your files for
            <br />
            better response
          </p>

          <form onSubmit={handleRegister}>

            <div className="form-group">
              <label>Full Name</label>

              <input
                type="text"
                placeholder="Enter your full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Email</label>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>

              <input
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Confirm Password</label>

              <input
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            {error && (
              <p className="register-error">
                {error}
              </p>
            )}

            <button type="submit" disabled={loading}>
              {loading ? "Registering..." : "Register"}
            </button>

          </form>

          <p className="already-registered">
            Already registered?
          </p>

          <p className="welcome-login">
            You are welcomed buddy,
            <Link to="/login"> Login </Link>
          </p>

        </div>

      </div>
    </>
  );
}

export default Register;