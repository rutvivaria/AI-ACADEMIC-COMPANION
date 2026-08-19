// import "./AboutCard.css";
// import { FaBookOpen, FaArrowRight } from "react-icons/fa";

// function AboutCard() {
//   return (
//     <div className="about-card">

//       <div className="about-icon">
//         <FaBookOpen />
//       </div>

//       <h2>
//         Few words
//         <br />
//         about our
//         <br />
//         system &gt;&gt;
//       </h2>

//       <p>
//         Learn more about AI Academic Companion,
//         its features, and how it helps students
//         study smarter.
//       </p>

//       <div className="about-arrow">
//         <FaArrowRight />
//       </div>

//     </div>
//   );
// }

// export default AboutCard;



import "./AboutCard.css";
import { FaBookOpen, FaArrowRight } from "react-icons/fa";

function AboutCard() {
  return (
    <div className="about-card">

      <div className="about-icon">
        <FaBookOpen />
      </div>

      <h2>
        Few words
        <br />
        about our
        <br />
        system &gt;&gt;
      </h2>

      <p>
        Learn more about AI Academic Companion,
        its features, and how it helps students
        study smarter.
      </p>

      <div className="about-arrow">
        <FaArrowRight />
      </div>

    </div>
  );
}

export default AboutCard;