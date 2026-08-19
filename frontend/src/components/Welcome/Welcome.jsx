import "./Welcome.css";

function Welcome({ username = "Student" }) {
  return (
    <section className="welcome">
      <h2>
        Hello, <span className="username">{username}</span>!
      </h2>

      <p className="welcome-text">
        Welcome back! Ready to make your study session productive?
      </p>

      <h3>Choose a feature to get started</h3>
    </section>
  );
}

export default Welcome;