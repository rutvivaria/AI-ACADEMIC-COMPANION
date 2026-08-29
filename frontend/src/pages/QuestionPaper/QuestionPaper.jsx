// import { useEffect, useState } from "react";
// import {
//   FaFileAlt,
//   FaMagic
// } from "react-icons/fa";

// import Navbar from "../../components/Navbar/Navbar";
// import "./QuestionPaper.css";

// const normalizeText = (text) => {

//   return text
//     // Remove markdown bold / italic
//     .replace(/\*\*/g, "")
//     .replace(/\*/g, "")

//     // Remove markdown headings
//     .replace(/^#{1,6}\s*/gm, "")

//     // Remove markdown code formatting
//     .replace(/`/g, "")

//     // Normalize different dash characters
//     .replace(/[–—]/g, "-")

//     // Remove excessive spaces
//     .replace(/[ \t]+/g, " ")

//     // Remove spaces before punctuation
//     .replace(/\s+([.,:;!?])/g, "$1")

//     // Remove excessive blank lines
//     .replace(/\n{3,}/g, "\n\n")

//     .trim();
// };
// function QuestionPaper() {

//   const [uploadedFiles, setUploadedFiles] = useState([]);
//   const [selectedFile, setSelectedFile] = useState("");

//   const [loadingFiles, setLoadingFiles] = useState(true);
//   const [generating, setGenerating] = useState(false);

//   const [questionPaper, setQuestionPaper] = useState("");
//   const [error, setError] = useState("");


//   // =============================
//   // FETCH USER'S UPLOADED FILES
//   // =============================

//   useEffect(() => {

//     const fetchUploadedFiles = async () => {

//       const userId = localStorage.getItem("user_id");

//       if (!userId) {

//         setError("User information not found. Please login again.");

//         setLoadingFiles(false);

//         return;
//       }


//       try {

//         const response = await fetch(
//           `http://127.0.0.1:8000/files/${userId}`
//         );


//         const data = await response.json();


//         if (!response.ok) {

//           throw new Error(
//             data.detail || "Failed to fetch uploaded files."
//           );

//         }


//         console.log("Files for question paper:", data);


//         setUploadedFiles(data);


//       } catch (error) {

//         console.error(
//           "Error fetching uploaded files:",
//           error
//         );


//         setError(
//           error.message ||
//           "Unable to load your uploaded files."
//         );


//       } finally {

//         setLoadingFiles(false);

//       }

//     };


//     fetchUploadedFiles();

//   }, []);


//   // =============================
//   // GENERATE QUESTION PAPER
//   // =============================

//   const handleGenerate = async () => {

//     if (!selectedFile) {

//       setError("Please select a file first.");

//       return;

//     }


//     try {

//       setGenerating(true);

//       setError("");

//       setQuestionPaper("");


//       const response = await fetch(
//         "http://127.0.0.1:8000/questions/generate",
//         {
//           method: "POST",

//           headers: {
//             "Content-Type": "application/json"
//           },

//           body: JSON.stringify({
//             file_id: selectedFile
//           })
//         }
//       );


//       const data = await response.json();


//       if (!response.ok) {

//         throw new Error(
//           data.detail ||
//           "Failed to generate question paper."
//         );

//       }


//       console.log(
//         "Question paper response:",
//         data
//       );


//       if (!data.question_paper) {

//         throw new Error(
//           "Question paper was not returned by the server."
//         );

//       }


//       setQuestionPaper(
//   normalizeText(data.question_paper)
// );

//     } catch (error) {

//       console.error(
//         "Question paper generation error:",
//         error
//       );


//       setError(
//         error.message ||
//         "Something went wrong while generating the question paper."
//       );


//     } finally {

//       setGenerating(false);

//     }

//   };


//   return (

//     <>

//       <Navbar />


//       <main className="question-paper-page">

//         <div className="question-paper-container">


//           {/* PAGE HEADER */}

//           <div className="question-paper-header">

//             <div className="question-paper-icon">

//               <FaFileAlt />

//             </div>


//             <div>

//               <h1>Question Paper Generator</h1>

//               <p>
//                 Generate a practice question paper
//                 from your uploaded study material.
//               </p>

//             </div>

//           </div>


//           {/* FILE SELECTION CARD */}

//           <div className="file-selection-card">

//             <h2>Select Study Material</h2>

//             <p>
//               Choose one of your uploaded files to
//               generate the question paper.
//             </p>


//             {loadingFiles ? (

//               <div className="file-loading">

//                 Loading your uploaded files...

//               </div>

//             ) : uploadedFiles.length === 0 ? (

//               <div className="no-files">

//                 <FaFileAlt />

//                 <p>
//                   You haven't uploaded any files yet.
//                 </p>

//               </div>

//             ) : (

//               <select
//                 className="file-select"
//                 value={selectedFile}
//                 onChange={(event) => {

//                   setSelectedFile(event.target.value);

//                   setError("");

//                   setQuestionPaper("");

//                 }}
//               >

//                 <option value="">
//                   Select a file
//                 </option>


//                 {uploadedFiles.map((file) => (

//                   <option
//                     key={file.file_id}
//                     value={file.file_id}
//                   >
//                     {file.name}
//                   </option>

//                 ))}

//               </select>

//             )}


//             {/* GENERATE BUTTON */}

//             <button
//               className="generate-button"
//               onClick={handleGenerate}
//               disabled={
//                 !selectedFile ||
//                 generating ||
//                 loadingFiles
//               }
//             >

//               <FaMagic />

//               {generating
//                 ? "Generating..."
//                 : "Generate Question Paper"}

//             </button>

//           </div>


//           {/* ERROR */}

//           {error && (

//             <div className="question-error">

//               {error}

//             </div>

//           )}


//           {/* GENERATING STATE */}

//           {generating && (

//             <div className="question-paper-empty">

//               <div className="loader"></div>

//               <h2>
//                 Generating your question paper...
//               </h2>

//               <p>
//                 AI is analyzing your study material.
//                 Please wait a moment.
//               </p>

//             </div>

//           )}


//           {/* GENERATED QUESTION PAPER */}

//           {questionPaper && !generating && (

//             <div className="question-paper-result">

//               <div className="result-header">

//                 <h2>
//                   Generated Question Paper
//                 </h2>

//               </div>


//            <div className="question-paper-content">

//   {questionPaper
//     .split("\n")
//     .map((line, index) => {

//       const trimmedLine = line.trim();

//       if (!trimmedLine) {
//         return (
//           <div
//             key={index}
//             className="question-space"
//           />
//         );
//       }


//       // SECTION HEADINGS

//       if (
//         /^section\s+[a-z]/i.test(trimmedLine) ||
//         /^part\s+[a-z]/i.test(trimmedLine)
//       ) {

//         return (
//           <div
//             key={index}
//             className="question-section"
//           >
//             {trimmedLine}
//           </div>
//         );

//       }


//       // MAIN TITLE

//       if (
//         trimmedLine.toLowerCase().includes("question paper") &&
//         index < 5
//       ) {

//         return (
//           <h2
//             key={index}
//             className="paper-main-title"
//           >
//             {trimmedLine}
//           </h2>
//         );

//       }


//       // OPTIONS

//       if (
//         /^[A-D][.)]\s*/.test(trimmedLine)
//       ) {

//         return (
//           <div
//             key={index}
//             className="question-option"
//           >
//             {trimmedLine}
//           </div>
//         );

//       }


//       // NUMBERED QUESTIONS

//       if (
//         /^\d+[.)]\s+/.test(trimmedLine)
//       ) {

//         return (
//           <div
//             key={index}
//             className="question-item"
//           >
//             {trimmedLine}
//           </div>
//         );

//       }


//       // NORMAL TEXT

//       return (
//         <p
//           key={index}
//           className="question-text"
//         >
//           {trimmedLine}
//         </p>
//       );

//     })}

// </div>

//             </div>

//           )}


//           {/* INITIAL STATE */}

//           {!questionPaper &&
//             !generating &&
//             !error &&
//             uploadedFiles.length > 0 && (

//               <div className="question-paper-empty">

//                 <FaMagic />

//                 <h2>
//                   Ready to generate?
//                 </h2>

//                 <p>
//                   Select a study material above
//                   and generate your question paper.
//                 </p>

//               </div>

//             )}

//         </div>

//       </main>

//     </>

//   );

// }


// export default QuestionPaper;


import { useEffect, useState } from "react";

import {
  FaFileAlt,
  FaMagic
} from "react-icons/fa";

import Navbar from "../../components/Navbar/Navbar";

import "./QuestionPaper.css";


// ========================================
// NORMALIZE AI GENERATED TEXT
// ========================================

const normalizeText = (text) => {

  return text

    // Remove bold markdown: **text**
    .replace(/\*\*/g, "")

    // Remove italic markdown: *text*
    .replace(/\*/g, "")

    // Remove markdown headings: ## text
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
// QUESTION PAPER COMPONENT
// ========================================

function QuestionPaper() {

  const [uploadedFiles, setUploadedFiles] = useState([]);

  const [selectedFile, setSelectedFile] = useState("");

  const [loadingFiles, setLoadingFiles] = useState(true);

  const [generating, setGenerating] = useState(false);

  const [questionPaper, setQuestionPaper] = useState("");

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
          "Files for question paper:",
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
  // GENERATE QUESTION PAPER
  // ========================================

  const handleGenerate = async () => {

    if (!selectedFile) {

      setError("Please select a file first.");

      return;

    }


    try {

      setGenerating(true);

      setError("");

      setQuestionPaper("");


      const response = await fetch(
        "http://127.0.0.1:8000/questions/generate",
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
          "Failed to generate question paper."
        );

      }


      console.log(
        "Question paper response:",
        data
      );


      if (!data.question_paper) {

        throw new Error(
          "Question paper was not returned by the server."
        );

      }


      // Normalize AI response before displaying
      const cleanedPaper = normalizeText(
        data.question_paper
      );


      setQuestionPaper(cleanedPaper);


    } catch (error) {

      console.error(
        "Question paper generation error:",
        error
      );


      setError(
        error.message ||
        "Something went wrong while generating the question paper."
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


      <main className="question-paper-page">

        <div className="question-paper-container">


          {/* ========================================
              PAGE HEADER
          ======================================== */}

          <div className="question-paper-header">

            <div className="question-paper-icon">

              <FaFileAlt />

            </div>


            <div>

              <h1>
                Question Paper Generator
              </h1>

              <p>
                Generate a practice question paper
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
              generate the question paper.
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

                  setQuestionPaper("");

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
                : "Generate Question Paper"}

            </button>

          </div>


          {/* ========================================
              ERROR
          ======================================== */}

          {error && (

            <div className="question-error">

              {error}

            </div>

          )}


          {/* ========================================
              GENERATING STATE
          ======================================== */}

          {generating && (

            <div className="question-paper-empty">

              <div className="loader"></div>


              <h2>
                Generating your question paper...
              </h2>


              <p>
                AI is analyzing your study material.
                Please wait a moment.
              </p>

            </div>

          )}


          {/* ========================================
              GENERATED QUESTION PAPER
          ======================================== */}

          {questionPaper && !generating && (

            <div className="question-paper-result">


              <div className="result-header">

                <h2>
                  Generated Question Paper
                </h2>

              </div>


              <div className="question-paper-content">

                {questionPaper
                  .split("\n")
                  .map((line, index) => {

                    const text = line.trim();


                    // Empty line
                    if (!text) {

                      return (
                        <div
                          key={index}
                          className="question-space"
                        />
                      );

                    }


                    // ====================================
                    // SECTION HEADINGS
                    // ====================================

                    if (
                      /^section\s+/i.test(text) ||
                      /^part\s+/i.test(text)
                    ) {

                      return (
                        <div
                          key={index}
                          className="question-section"
                        >
                          {text}
                        </div>
                      );

                    }


                    // ====================================
                    // QUESTION PAPER TITLE
                    // ====================================

                    if (
                      text
                        .toLowerCase()
                        .includes("question paper") &&
                      index < 5
                    ) {

                      return (
                        <h2
                          key={index}
                          className="paper-main-title"
                        >
                          {text}
                        </h2>
                      );

                    }


                    // ====================================
                    // OPTIONS
                    // A. / B. / C. / D.
                    // ====================================

                    if (
                      /^[A-Da-d][.)]\s+/.test(text)
                    ) {

                      return (
                        <div
                          key={index}
                          className="question-option"
                        >
                          {text}
                        </div>
                      );

                    }


                    // ====================================
                    // NUMBERED QUESTIONS
                    // 1. / 2. / 3.
                    // ====================================

                    if (
                      /^\d+[\.)]\s+/.test(text)
                    ) {

                      return (
                        <div
                          key={index}
                          className="question-item"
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
                        className="question-text"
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

          {!questionPaper &&
            !generating &&
            !error &&
            uploadedFiles.length > 0 && (

              <div className="question-paper-empty">

                <FaMagic />


                <h2>
                  Ready to generate?
                </h2>


                <p>
                  Select a study material above
                  and generate your question paper.
                </p>

              </div>

            )}

        </div>

      </main>

    </>

  );

}


export default QuestionPaper;