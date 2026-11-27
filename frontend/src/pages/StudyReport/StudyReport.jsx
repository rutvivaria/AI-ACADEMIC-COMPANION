import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar/Navbar";

import "./StudyReport.css";


function StudyReport() {

  const [report, setReport] = useState(null);

  useEffect(() => {

    const fetchReport = async () => {

      const token = localStorage.getItem("access_token");

      try {

        const response = await fetch(
          "http://127.0.0.1:8000/activities/report",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch study report");
        }

        const data = await response.json();

        setReport(data);

      } catch (error) {

        console.error("REPORT ERROR:", error);

      }
    };


    fetchReport();

  }, []);


  if (!report) {
    return (
      <>
        <Navbar />

        <div className="study-report-page">
          <div className="study-report-container">
            <p>Loading study report...</p>
          </div>
        </div>
      </>
    );
  }


  return (
    <>
      <Navbar />

      <div className="study-report-page">

        <div className="study-report-container">

          <h1>Study Report</h1>

          <p className="report-subtitle">
            Get an overview of your academic activities and study patterns.
          </p>


          {/* Overview Statistics */}

          <div className="report-stats">

            <div className="report-stat-card">
              <h2>{report.total_activities}</h2>
              <p>Total Activities</p>
            </div>


            <div className="report-stat-card">
              <h2>{report.total_files}</h2>
              <p>Total Files</p>
            </div>


            <div className="report-stat-card">
              <h2>{report.total_features}</h2>
              <p>Total Features</p>
            </div>

          </div>

          {/* Study Patterns */}

          <div className="report-section">

            <h2>Study Patterns</h2>

            <p>
              Most Used Feature:{" "}
              <strong>{report.most_used_feature}</strong>
            </p>

            <p>
              {report.study_pattern}
            </p>

          </div>


          {/* Study Activity */}

          <div className="report-section">

            <h2>Study Activity</h2>

            <p className="graph-description">
              This graph shows the number of learning activities completed
              on each day during the last 7 days. Higher points indicate
              more study activity.
            </p>

            <div className="graph-box">

              {report.weekly_graph ? (
                <img
                  src={`http://127.0.0.1:8000/${report.weekly_graph}`}
                  alt="Weekly Study Activity"
                  className="weekly-activity-graph"
                />
              ) : (
                <p>No study activity data available.</p>
              )}

            </div>

          </div>


          {/* Feature Usage */}

          <div className="report-section">

            <h2>Feature Usage</h2>

            <p className="graph-description">
              This chart shows how often each feature has been used.
            </p>

            <div className="graph-box">

              {report.feature_graph ? (
                <img
                  src={`http://127.0.0.1:8000/${report.feature_graph}`}
                  alt="Feature Usage"
                  className="feature-usage-graph"
                />
              ) : (
                <p>No feature usage data available.</p>
              )}

            </div>

          </div>


          


        </div>

      </div>
    </>
  );
}


export default StudyReport;