// import "./FeatureSection.css";

// import {
//   FaFileUpload,
//   FaFileAlt,
//   FaBookOpen,
//   FaStar,
//   FaCalendarAlt
// } from "react-icons/fa";

// import FeatureCard from "../FeatureCard/FeatureCard";

// function FeatureSection() {
//   return (
//     <section className="feature-section">

//       {/* Row 1 */}

//       <FeatureCard
//         icon={<FaFileUpload />}
//         title="Upload File"
//         description="Upload your notes and study material to get started."
//       />

//       <FeatureCard
//         icon={<FaFileAlt />}
//         title="Question Paper"
//         description="Generate practice question papers from your uploaded notes."
//       />

//       <FeatureCard
//         icon={<FaBookOpen />}
//         title="Summarization"
//         description="Convert lengthy study material into concise summaries."
//       />

//       {/* Row 2 */}

//       <FeatureCard
//         icon={<FaStar />}
//         title="Important Topics"
//         description="Identify key concepts and topics for quick revision."
//       />

//       <FeatureCard
//         icon={<FaCalendarAlt />}
//         title="Study Planner"
//         description="Create a personalized study plan based on your goals."
//       />

//     </section>
//   );
// }

// export default FeatureSection;


import "./FeatureSection.css";

import {
  FaFileUpload,
  FaFileAlt,
  FaBookOpen,
  FaStar,
  FaCalendarAlt
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";
import FeatureCard from "../FeatureCard/FeatureCard";

function FeatureSection() {

  const navigate = useNavigate();

  return (
    <section className="feature-section">

      <FeatureCard
        icon={<FaFileUpload />}
        title="Upload File"
        description="Upload your notes and study material to get started."
        onClick={() => navigate("/files")}
      />

      <FeatureCard
        icon={<FaFileAlt />}
        title="Question Paper"
        description="Generate practice question papers from your uploaded notes."
          onClick={() => navigate("/question-paper")}
      />

      <FeatureCard 
        icon={<FaBookOpen />} 
        title="Summarization" 
        description="Convert lengthy study material into concise summaries."
        onClick={() => navigate("/summarization")}
      />

      <FeatureCard
  icon={<FaStar />}
  title="Important Topics"
  description="Identify key concepts and topics for quick revision."
  onClick={() => navigate("/important-topics")}
/>

      <FeatureCard
        icon={<FaCalendarAlt />}
        title="Study Planner"
        description="Create a personalized study plan based on your goals."
        onClick={() => navigate("/study-planner")}
      />

    </section>
  );
}

export default FeatureSection;