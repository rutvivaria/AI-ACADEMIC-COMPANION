import { useEffect, useState } from "react";

import {
  FaBookOpen,
  FaMagic,
  FaFileAlt
} from "react-icons/fa";

import Navbar from "../../components/Navbar/Navbar";

import "./Summarization.css";


function Summarization() {

  const [uploadedFiles, setUploadedFiles] = useState([]);

  const [selectedFile, setSelectedFile] = useState("");

  const [loadingFiles, setLoadingFiles] = useState(true);

  const [generating, setGenerating] = useState(false);

  const [summary, setSummary] = useState("");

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
          "Files for summarization:",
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
  // GENERATE SUMMARY
  // ========================================

  const handleGenerate = async () => {

    if (!selectedFile) {

      setError("Please select a file first.");

      return;

    }


    try {

      setGenerating(true);

      setError("");

      setSummary("");


      const response = await fetch(
        "http://127.0.0.1:8000/summary/generate",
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
          data.message ||
          "Failed to generate summary."
        );

      }


      console.log(
        "Summary response:",
        data
      );


      if (!data.summary) {

        throw new Error(
          "Summary was not returned by the server."
        );

      }


      setSummary(data.summary);


    } catch (error) {

      console.error(
        "Summary generation error:",
        error
      );


      setError(
        error.message ||
        "Something went wrong while generating the summary."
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


      <main className="summarization-page">

        <div className="summarization-container">


          {/* ========================================
              PAGE HEADER
          ======================================== */}

          <div className="summarization-header">

            <div className="summarization-icon">

              <FaBookOpen />

            </div>


            <div>

              <h1>
                Study Material Summarizer
              </h1>

              <p>
                Convert your uploaded study material
                into a concise and easy-to-understand summary.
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
              generate a summary.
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

                  setSummary("");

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


            {/* GENERATE BUTTON */}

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
                : "Generate Summary"}

            </button>

          </div>


          {/* ========================================
              ERROR
          ======================================== */}

          {error && (

            <div className="summarization-error">

              {error}

            </div>

          )}


          {/* ========================================
              GENERATING STATE
          ======================================== */}

          {generating && (

            <div className="summarization-empty">

              <div className="loader"></div>


              <h2>
                Generating your summary...
              </h2>


              <p>
                AI is analyzing your study material.
                Please wait a moment.
              </p>

            </div>

          )}


          {/* ========================================
              GENERATED SUMMARY
          ======================================== */}

          {summary && !generating && (

            <div className="summary-result">

              <div className="result-header">

                <h2>
                  Generated Summary
                </h2>

              </div>


              <div className="summary-content">

                {summary
                  .split("\n")
                  .map((line, index) => {

                    const text = line.trim();


                    if (!text) {

                      return (
                        <div
                          key={index}
                          className="summary-space"
                        />
                      );

                    }


                    return (
                      <p
                        key={index}
                        className="summary-text"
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

          {!summary &&
            !generating &&
            !error &&
            uploadedFiles.length > 0 && (

              <div className="summarization-empty">

                <FaMagic />


                <h2>
                  Ready to summarize?
                </h2>


                <p>
                  Select a study material above
                  and generate your summary.
                </p>

              </div>

            )}

        </div>

      </main>

    </>

  );

}


export default Summarization;