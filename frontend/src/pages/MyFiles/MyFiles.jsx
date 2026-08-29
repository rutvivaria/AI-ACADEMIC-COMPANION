import { useEffect, useState } from "react";

import Navbar from "../../components/Navbar/Navbar";

import { FaFileAlt } from "react-icons/fa";

import "./MyFiles.css";


function MyFiles() {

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

        setUploadedFiles(data);

      } catch (error) {

        console.error(
          "Error fetching files:",
          error
        );

      } finally {

        setLoadingFiles(false);

      }

    };


    fetchUploadedFiles();

  }, []);


  return (
    <>
      <Navbar />

      <main className="my-files-page">

        <div className="my-files-container">

          <div className="my-files-header">

            <h1>Your Uploaded Files</h1>

            <p>
              View and manage your uploaded study materials.
            </p>

          </div>


          <div className="my-files-card">

            {loadingFiles ? (

              <div className="my-files-empty">
                <p>Loading your files...</p>
              </div>

            ) : uploadedFiles.length === 0 ? (

              <div className="my-files-empty">

                <FaFileAlt />

                <p>
                  No uploaded files to display yet.
                </p>

              </div>

            ) : (

              <div className="my-files-list">

                {uploadedFiles.map((file) => (

                  <div
                    className="my-file-item"
                    key={file.file_id}
                  >

                    <div className="my-file-icon">
                      <FaFileAlt />
                    </div>

                    <div className="my-file-details">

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

                ))}

              </div>

            )}

          </div>

        </div>

      </main>
    </>
  );
}


export default MyFiles;