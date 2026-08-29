import { useEffect, useState } from "react";

import {
  FaCalendarAlt,
  FaMagic,
  FaFileAlt
} from "react-icons/fa";

import Navbar from "../../components/Navbar/Navbar";

import "./StudyPlanner.css";


// ========================================
// NORMALIZE AI GENERATED TEXT
// ========================================

const normalizeText = (text) => {

  return text

    // Remove bold markdown
    .replace(/\*\*/g, "")

    // Remove italic markdown
    .replace(/\*/g, "")

    // Remove markdown headings
    .replace(/^#{1,6}\s*/gm, "")

    // Remove inline code formatting
    .replace(/`/g, "")

    // Normalize dash characters
    .replace(/[–—]/g, "-")

    // Normalize spaces
    .replace(/[ \t]+/g, " ")

    // Remove spaces before punctuation
    .replace(/\s+([.,:;!?])/g, "$1")

    // Remove excessive blank lines
    .replace(/\n{3,}/g, "\n\n")

    .trim();
};


// ========================================
// STUDY PLANNER COMPONENT
// ========================================

function StudyPlanner() {

  const [uploadedFiles, setUploadedFiles] = useState([]);

  const [selectedFile, setSelectedFile] = useState("");

  const [loadingFiles, setLoadingFiles] = useState(true);

  const [generating, setGenerating] = useState(false);

  const [studyPlan, setStudyPlan] = useState("");

  const [error, setError] = useState("");


  // ========================================
  // FETCH USER'S UPLOADED FILES
  // ========================================

  useEffect(() => {

    const fetchUploadedFiles = async () => {

      const userId = localStorage.getItem("user_id");


      if (!userId) {

        setError(
          "User information not found. Please login again."
        );

        setLoadingFiles(false);

        return;
      }


      try {

        const response = await fetch(
          `http://127.0.0.1:8000/files/${userId}`
        );


        const data = await response.json();


        if (!response.ok) {

          throw new Error(
            data.detail ||
            "Failed to fetch uploaded files."
          );

        }


        console.log(
          "Files for study planner:",
          data
        );


        setUploadedFiles(data);


      } catch (error) {

        console.error(
          "Error fetching uploaded files:",
          error
        );


        setError(
          error.message ||
          "Unable to load your uploaded files."
        );


      } finally {

        setLoadingFiles(false);

      }

    };


    fetchUploadedFiles();

  }, []);


  // ========================================
  // GENERATE STUDY PLAN
  // ========================================

  const handleGenerate = async () => {

    if (!selectedFile) {

      setError("Please select a file first.");

      return;

    }


    try {

      setGenerating(true);

      setError("");

      setStudyPlan("");


      const response = await fetch(
        "http://127.0.0.1:8000/planner/generate",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            file_id: selectedFile
          })
        }
      );


      const data = await response.json();


      if (!response.ok) {

        throw new Error(
          data.detail ||
          "Failed to generate study plan."
        );

      }


      console.log(
        "Study planner response:",
        data
      );


      if (!data.study_plan) {

        throw new Error(
          "Study plan was not returned by the server."
        );

      }


      // Normalize AI response
      const cleanedPlan = normalizeText(
        data.study_plan
      );


      setStudyPlan(cleanedPlan);


    } catch (error) {

      console.error(
        "Study planner generation error:",
        error
      );


      setError(
        error.message ||
        "Something went wrong while generating the study plan."
      );


    } finally {

      setGenerating(false);

    }

  };


  // ========================================
  // RENDER
  // ========================================

  return (

    <>

      <Navbar />


      <main className="study-planner-page">

        <div className="study-planner-container">


          {/* ========================================
              PAGE HEADER
          ======================================== */}

          <div className="study-planner-header">

            <div className="study-planner-icon">

              <FaCalendarAlt />

            </div>


            <div>

              <h1>
                Study Planner
              </h1>

              <p>
                Create a structured study plan
                from your uploaded study material.
              </p>

            </div>

          </div>


          {/* ========================================
              FILE SELECTION CARD
          ======================================== */}

          <div className="file-selection-card">

            <h2>
              Select Study Material
            </h2>


            <p>
              Choose one of your uploaded files to
              create a personalized study plan.
            </p>


            {loadingFiles ? (

              <div className="file-loading">

                Loading your uploaded files...

              </div>

            ) : uploadedFiles.length === 0 ? (

              <div className="no-files">

                <FaFileAlt />

                <p>
                  You haven't uploaded any files yet.
                </p>

              </div>

            ) : (

              <select
                className="file-select"
                value={selectedFile}
                onChange={(event) => {

                  setSelectedFile(
                    event.target.value
                  );

                  setError("");

                  setStudyPlan("");

                }}
              >

                <option value="">
                  Select a file
                </option>


                {uploadedFiles.map((file) => (

                  <option
                    key={file.file_id}
                    value={file.file_id}
                  >
                    {file.name}
                  </option>

                ))}

              </select>

            )}


            {/* ========================================
                GENERATE BUTTON
            ======================================== */}

            <button
              className="generate-button"
              onClick={handleGenerate}
              disabled={
                !selectedFile ||
                generating ||
                loadingFiles
              }
            >

              <FaMagic />

              {generating
                ? "Generating..."
                : "Generate Study Plan"}

            </button>

          </div>


          {/* ========================================
              ERROR
          ======================================== */}

          {error && (

            <div className="planner-error">

              {error}

            </div>

          )}


          {/* ========================================
              GENERATING STATE
          ======================================== */}

          {generating && (

            <div className="study-planner-empty">

              <div className="loader"></div>


              <h2>
                Creating your study plan...
              </h2>


              <p>
                AI is analyzing your study material
                and organizing your study schedule.
                Please wait a moment.
              </p>

            </div>

          )}


          {/* ========================================
              GENERATED STUDY PLAN
          ======================================== */}

          {studyPlan && !generating && (

            <div className="study-planner-result">


              <div className="result-header">

                <h2>
                  Your Study Plan
                </h2>

              </div>


              <div className="study-plan-content">

                {studyPlan
                  .split("\n")
                  .map((line, index) => {

                    const text = line.trim();


                    // Empty line
                    if (!text) {

                      return (
                        <div
                          key={index}
                          className="planner-space"
                        />
                      );

                    }


                    // ====================================
                    // SECTION HEADINGS
                    // ====================================

                    if (
                      /^(day|week|weekly|daily|revision|final revision|schedule)/i.test(text)
                    ) {

                      return (
                        <div
                          key={index}
                          className="planner-section"
                        >
                          {text}
                        </div>
                      );

                    }


                    // ====================================
                    // NUMBERED TASKS
                    // ====================================

                    if (
                      /^\d+[\.)]\s+/.test(text)
                    ) {

                      return (
                        <div
                          key={index}
                          className="planner-item"
                        >
                          {text}
                        </div>
                      );

                    }


                    // ====================================
                    // BULLET TASKS
                    // ====================================

                    if (
                      /^[-•*]\s+/.test(text)
                    ) {

                      return (
                        <div
                          key={index}
                          className="planner-item"
                        >
                          {text}
                        </div>
                      );

                    }


                    // ====================================
                    // NORMAL TEXT
                    // ====================================

                    return (
                      <p
                        key={index}
                        className="planner-text"
                      >
                        {text}
                      </p>
                    );

                  })}

              </div>

            </div>

          )}


          {/* ========================================
              INITIAL STATE
          ======================================== */}

          {!studyPlan &&
            !generating &&
            !error &&
            uploadedFiles.length > 0 && (

              <div className="study-planner-empty">

                <FaCalendarAlt />


                <h2>
                  Ready to plan your studies?
                </h2>


                <p>
                  Select a study material above
                  and generate a structured study
                  plan for your preparation.
                </p>

              </div>

            )}

        </div>

      </main>

    </>

  );

}


export default StudyPlanner;