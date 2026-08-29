// import Navbar from "../../components/Navbar/Navbar";
// import Hero from "../../components/Hero/Hero";
// import Welcome from "../../components/Welcome/Welcome";
// import "./Home.css";
// import FeatureSection from "../../components/FeatureSection/FeatureSection";
// import ChatCard from "../../components/ChatCard/ChatCard";
// import AboutCard from "../../components/AboutCard/AboutCard";
// import RecentActivities from "../../components/RecentActivities/RecentActivities";



// function Home() {
//   return (
//     <>
//     <Navbar />
//     <div className="home">

//       <div className="left-section">
//         <Hero />
//         <Welcome username="Rutvi" />
//         <FeatureSection />
//         <ChatCard />
//       </div>

//       <div className="right-section">
//           <AboutCard />
//           <RecentActivities />
//       </div>

//     </div>
//     </>
//   );
// }

// export default Home;


import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/Hero/Hero";
import Welcome from "../../components/Welcome/Welcome";
import "./Home.css";
import FeatureSection from "../../components/FeatureSection/FeatureSection";
import ChatCard from "../../components/ChatCard/ChatCard";
import AboutCard from "../../components/AboutCard/AboutCard";
import RecentActivities from "../../components/RecentActivities/RecentActivities";

function Home() {

  const username = localStorage.getItem("full_name") || "Student";

  return (
    <>
      <Navbar />

      <div className="home">

        <div className="left-section">
          <Hero />

          <Welcome username={username} />

          <FeatureSection />

          <ChatCard username={username}/>
        </div>

        <div className="right-section">
          <AboutCard />
          <RecentActivities />
        </div>

      </div>
    </>
  );
}

export default Home;