import "./Hero.css";
import heroImage from "../../assets/robot.png";
function Hero() {
  return (
    <section className="hero">

      <div className="hero-text">

        <h1>AI Academic Companion</h1>

        <div className="hero-line"></div>

        <p>
          Your intelligent study partner that helps summarize notes,
          identify important topics, generate question papers,
          and support your learning journey.
        </p>

      </div>

      <div className="hero-image">
        <img
          src={heroImage}
          alt="AI Academic Companion"
        />
      </div>

    </section>
  );
}

export default Hero;