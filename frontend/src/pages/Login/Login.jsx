// import Navbar from "../../components/Navbar/Navbar";
// import "./Login.css";
// import { Link } from "react-router-dom";

// function Login() {
//   return (
//     <>
//       <Navbar />

//       <div className="login-page">

//         <div className="login-card">

//           <h1>LOGIN</h1>

//           <p className="login-subtitle">
//             to get reconnected
//             <br />
//             with your companion
//           </p>

//           <form>

//             <div className="login-form-group">
//               <label>Email</label>

//               <input
//                 type="email"
//                 placeholder="Enter your email"
//               />
//             </div>

//             <div className="login-form-group">
//               <label>Password</label>

//               <input
//                 type="password"
//                 placeholder="Enter your password"
//               />
//             </div>

//             <button type="submit">
//               Login
//             </button>

//           </form>

//           <p className="not-registered">
//             Haven't registered yet?
//           </p>

//           <p className="register-message">
//   Not a smart move, please register
//   <Link to="/register">Register &gt;</Link>
// </p>

//         </div>

//       </div>
//     </>
//   );
// }

// export default Login;



import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import "./Login.css";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {

    e.preventDefault();

    setError("");
    setLoading(true);

    try {

      const response = await fetch(
        "http://127.0.0.1:8000/users/login",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            email: email,
            password: password
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.detail || "Invalid email or password");
        return;
      }

      // Store login information
      localStorage.setItem("access_token", data.access_token);
      localStorage.setItem("user_id", data.user_id);
      localStorage.setItem("full_name", data.full_name);
      localStorage.setItem("email", data.email);

      // Login successful
      navigate("/");

    } catch (error) {

      setError("Unable to connect to server");

    } finally {

      setLoading(false);

    }
  };

  return (
    <>
      <Navbar />

      <div className="login-page">

        <div className="login-card">

          <h1>LOGIN</h1>

          <p className="login-subtitle">
            to get reconnected
            <br />
            with your companion
          </p>

          <form onSubmit={handleLogin}>

            <div className="login-form-group">

              <label>Email</label>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

            </div>

            <div className="login-form-group">

              <label>Password</label>

              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

            </div>

            {error && (
              <p className="login-error">
                {error}
              </p>
            )}

            <button type="submit" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>

          </form>

          <p className="not-registered">
            Haven't registered yet?
          </p>

          <p className="register-message">
            Not a smart move, please register
            <Link to="/register"> Register &gt; </Link>
          </p>

        </div>

      </div>
    </>
  );
}

export default Login;