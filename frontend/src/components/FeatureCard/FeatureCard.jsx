// import "./FeatureCard.css";

// function FeatureCard({ icon, title, description }) {
//   return (
//     <div className="feature-card">
//       <div className="feature-icon">
//         {icon}
//       </div>

//       <div className="feature-content">
//         <h3>{title}</h3>
//         <p>{description}</p>
//       </div>
//     </div>
//   );
// }

// export default FeatureCard;

import "./FeatureCard.css";

function FeatureCard({ icon, title, description, onClick }) {
  return (
    <div
      className="feature-card"
      onClick={onClick}
      style={{ cursor: onClick ? "pointer" : "default" }}
    >
      <div className="feature-icon">
        {icon}
      </div>

      <div className="feature-content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default FeatureCard;