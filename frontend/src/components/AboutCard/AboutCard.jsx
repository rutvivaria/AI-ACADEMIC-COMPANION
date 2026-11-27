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
import {
  FaFileAlt,
  FaQuestionCircle,
  FaBullseye,
  FaCalendarAlt
} from "react-icons/fa";

function AboutCard() {
  return (
    <div className="about-card">

      <h2>Your Study Toolkit</h2>
      <p className="about-subtitle">
        Everything you need for smarter learning.
      </p>

      <div className="toolkit-item">
        <div className="toolkit-icon">
          <FaFileAlt />
        </div>
        <div>
          <h3>Smart Summarization</h3>
          <p>Convert lengthy notes into short summaries.</p>
        </div>
      </div>

      <div className="toolkit-item">
        <div className="toolkit-icon">
          <FaQuestionCircle />
        </div>
        <div>
          <h3>Question Generation</h3>
          <p>Create practice questions with AI.</p>
        </div>
      </div>

      <div className="toolkit-item">
        <div className="toolkit-icon">
          <FaBullseye />
        </div>
        <div>
          <h3>Important Topics</h3>
          <p>Identify key topics from your materials.</p>
        </div>
      </div>

      <div className="toolkit-item">
        <div className="toolkit-icon">
          <FaCalendarAlt />
        </div>
        <div>
          <h3>Study Planning</h3>
          <p>Organize your learning effectively.</p>
        </div>
      </div>

    </div>
  );
}

export default AboutCard;