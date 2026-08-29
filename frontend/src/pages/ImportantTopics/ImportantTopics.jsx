import { useEffect, useState } from "react";

import {
  FaStar,
  FaMagic,
  FaFileAlt
} from "react-icons/fa";

import Navbar from "../../components/Navbar/Navbar";

import "./ImportantTopics.css";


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
// IMPORTANT TOPICS COMPONENT
// ========================================

function ImportantTopics() {

  const [uploadedFiles, setUploadedFiles] = useState([]);

  const [selectedFile, setSelectedFile] = useState("");

  const [loadingFiles, setLoadingFiles] = useState(true);

  const [generating, setGenerating] = useState(false);

  const [topics, setTopics] = useState("");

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
          "Files for important topics:",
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
  // GENERATE IMPORTANT TOPICS
  // ========================================

  const handleGenerate = async () => {

    if (!selectedFile) {

      setError("Please select a file first.");

      return;

    }


    try {

      setGenerating(true);

      setError("");

      setTopics("");


      const response = await fetch(
        "http://127.0.0.1:8000/topics/generate",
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
          "Failed to generate important topics."
        );

      }


      console.log(
        "Important topics response:",
        data
      );


      if (!data.topics) {

        throw new Error(
          "Important topics were not returned by the server."
        );

      }


      // Normalize AI response
      const cleanedTopics = normalizeText(
        data.topics
      );


      setTopics(cleanedTopics);


    } catch (error) {

      console.error(
        "Important topics generation error:",
        error
      );


      setError(
        error.message ||
        "Something went wrong while generating important topics."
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


      <main className="important-topics-page">

        <div className="important-topics-container">


          {/* ========================================
              PAGE HEADER
          ======================================== */}

          <div className="important-topics-header">

            <div className="important-topics-icon">

              <FaStar />

            </div>


            <div>

              <h1>
                Important Topics
              </h1>

              <p>
                Identify the most important topics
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
              identify important topics.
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

                  setTopics("");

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
                : "Generate Important Topics"}

            </button>

          </div>


          {/* ========================================
              ERROR
          ======================================== */}

          {error && (

            <div className="topics-error">

              {error}

            </div>

          )}


          {/* ========================================
              GENERATING STATE
          ======================================== */}

          {generating && (

            <div className="important-topics-empty">

              <div className="loader"></div>


              <h2>
                Generating important topics...
              </h2>


              <p>
                AI is analyzing your study material.
                Please wait a moment.
              </p>

            </div>

          )}


          {/* ========================================
              GENERATED IMPORTANT TOPICS
          ======================================== */}

          {topics && !generating && (

            <div className="important-topics-result">


              <div className="result-header">

                <h2>
                  Important Topics
                </h2>

              </div>


              <div className="topics-content">

                {topics
                  .split("\n")
                  .map((line, index) => {

                    const text = line.trim();


                    // Ignore empty lines
                    if (!text) {

                      return null;

                    }


                    // Remove bullet symbols
                    const cleanedLine = text
                      .replace(/^[-•*]\s*/, "")
                      .replace(/^\d+[\.)]\s*/, "")
                      .trim();


                    if (!cleanedLine) {

                      return null;

                    }


                    return (
                      <div
                        key={index}
                        className="topic-item"
                      >

                        <div className="topic-number">

                          {String(index + 1).padStart(2, "0")}

                        </div>


                        <div className="topic-name">

                          {cleanedLine}

                        </div>

                      </div>
                    );

                  })}

              </div>

            </div>

          )}


          {/* ========================================
              INITIAL STATE
          ======================================== */}

          {!topics &&
            !generating &&
            !error &&
            uploadedFiles.length > 0 && (

              <div className="important-topics-empty">

                <FaStar />


                <h2>
                  Ready to find important topics?
                </h2>


                <p>
                  Select a study material above
                  and generate the most important
                  topics for quick revision.
                </p>

              </div>

            )}

        </div>

      </main>

    </>

  );

}


export default ImportantTopics;