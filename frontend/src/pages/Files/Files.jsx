import { useEffect, useState } from "react";

import {
  FaCloudUploadAlt,
  FaFileAlt
} from "react-icons/fa";

import Navbar from "../../components/Navbar/Navbar";
import "./Files.css";


function Files() {
  
  
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [loadingFiles, setLoadingFiles] = useState(true);


  useEffect(() => {

  const fetchUploadedFiles = async () => {

    const userId = localStorage.getItem("user_id");

    if (!userId) {
      console.error("User ID not found");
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
          data.detail || "Failed to fetch files"
        );
      }

      console.log("Uploaded files:", data);

      setUploadedFiles(data);

    } catch (error) {

      console.error(
        "Error fetching uploaded files:",
        error
      );

    } finally {

      setLoadingFiles(false);

    }

  };

  fetchUploadedFiles();

}, []);


  const handleFileChange = (event) => {

    const file = event.target.files[0];

    if (file) {
      setSelectedFile(file);
      setMessage("");
    }

  };


  const handleUpload = async () => {

    if (!selectedFile) {
      setMessage("Please select a file first.");
      return;
    }


    const userId = localStorage.getItem("user_id");

    if (!userId) {
      setMessage("User information not found. Please login again.");
      return;
    }


    const formData = new FormData();

    formData.append("file", selectedFile);
    formData.append("user_id", userId);


    try {

      setUploading(true);
      setMessage("");


      const response = await fetch(
        "http://127.0.0.1:8000/files/upload",
        {
          method: "POST",
          body: formData
        }
      );


      const data = await response.json();


      if (!response.ok) {
        throw new Error(data.detail || "Upload failed");
      }


      console.log("Upload response:", data);


      setMessage("File uploaded successfully!");

      setSelectedFile(null);

      const newFile = {
  file_id: data.file_id,
  name: selectedFile.name,
};

setUploadedFiles((previousFiles) => [
  newFile,
  ...previousFiles
]);

      document.getElementById("file-input").value = "";


    } catch (error) {

      console.error("Upload error:", error);

      setMessage(
        error.message || "Something went wrong while uploading."
      );

    } finally {

      setUploading(false);

    }

  };


  return (

    <>

      <Navbar />


      <main className="files-page">

        <div className="files-container">


          {/* PAGE HEADER */}

          <div className="files-header">

            <h1>Upload File</h1>

            <p>
              Upload your study material to get started with
              AI-powered learning.
            </p>

          </div>


          {/* UPLOAD CARD */}

          <div className="upload-card">


            <div className="upload-icon-wrapper">

              <FaCloudUploadAlt />

            </div>


            <h2>Upload your study material</h2>


            <p className="upload-info">

              Upload PDF, DOCX, PPT or other supported
              study materials.

            </p>


            {/* FILE INPUT */}

            <input
              id="file-input"
              type="file"
              accept=".pdf,.doc,.docx,.ppt,.pptx,.txt"
              onChange={handleFileChange}
            />


            <label
              htmlFor="file-input"
              className="choose-file-button"
            >
              Choose File
            </label>


            {/* SELECTED FILE */}

            <div className="selected-file">

              <FaFileAlt />

              <span>

                {selectedFile
                  ? selectedFile.name
                  : "No file chosen"}

              </span>

            </div>


            {/* UPLOAD BUTTON */}

            <button
              className="upload-button"
              onClick={handleUpload}
              disabled={uploading}
            >

              {uploading
                ? "Uploading..."
                : "Upload File"}

            </button>


            {/* MESSAGE */}

            {message && (

              <p
                className={
                  message.includes("successfully")
                    ? "upload-message success"
                    : "upload-message error"
                }
              >
                {message}
              </p>

            )}

          </div>


          {/* UPLOADED FILES */}

          <div className="uploaded-files-card">

            <div className="uploaded-files-header">

              <div>

                <h2>Your uploaded files</h2>

                <p>
                  Your uploaded study materials will appear here.
                </p>

              </div>

            </div>


            {/* <div className="files-list">

              <div className="empty-files">

                <FaFileAlt />

                <p>No uploaded files to display yet.</p>

              </div>

            </div> */}
        <div className="files-list">

  {loadingFiles ? (

    <div className="empty-files">
      <p>Loading your files...</p>
    </div>

  ) : uploadedFiles.length === 0 ? (

    <div className="empty-files">

      <FaFileAlt />

      <p>No uploaded files to display yet.</p>

    </div>

  ) : (

    uploadedFiles.map((file) => (

      <div
        className="file-item"
        key={file.file_id}
      >

        <div className="file-item-left">

          <div className="file-icon">
            <FaFileAlt />
          </div>

          <div className="file-details">

            <h3>{file.name}</h3>

            <p>
              Uploaded{" "}
              {file.upload_date
                ? new Date(
                    file.upload_date
                  ).toLocaleDateString()
                : ""}
            </p>

          </div>

        </div>

      </div>

    ))

  )}

</div>
          </div>


        </div>

      </main>

    </>

  );

}


export default Files;