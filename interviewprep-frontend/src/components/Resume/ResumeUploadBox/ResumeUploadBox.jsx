import './ResumeUploadBox.css'
import Header from '../../Dashboard/Header/Header'
import Sidebar from '../../Dashboard/Sidebar/Sidebar'
import { Share } from 'lucide-react'
import { useState } from 'react'
import { replaceResume, uploadResume } from '../../../services/resume.service'


function ResumeUploadBox({ setResume, setIsReplacing, isReplacing = false, setAnalysis }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);

  const validateFile = (file) => {

    const allowedTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Only PDF and DOCX files are allowed");
      setSelectedFile(null);
      return false;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("File size must be less than 10MB");
      setSelectedFile(null);
      return false;
    }

    setError("");
    return true;
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (validateFile(file)) {
      setSelectedFile(file);
    }
  }

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  }

  const handleDragLeave = () => {
    setIsDragging(false);
  }

  const handleDrop = (e) => {
    e.preventDefault();

    setIsDragging(false);
    const file = e.dataTransfer.files[0];

    if (!file) return;

    if (validateFile(file)) {
      setSelectedFile(file);
    }
  }

  const handleSubmitResume = async () => {
    console.log("Button clicked");
    console.log("Selected File: ", selectedFile);
    console.log("isReplacing: ", isReplacing);
    setLoading(true);
    if (!selectedFile) return;

    try {
      const formData = new FormData();

      formData.append(
        "resume",
        selectedFile
      );
      let response;

      if (isReplacing) {
        response = await replaceResume(formData);
        console.log("Replace Resume Result: ", response);
        if (response?.success) {
          setResume(response.data);
          setIsReplacing(false);
          setAnalysis(null);
        }
      }
      else {
        console.log("Calling upload API");
        response = await uploadResume(formData);
        console.log("Upload Resume Result: ", response);
        if (response?.success) {
          setResume(response.data);
        }
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className='upload-resume-container'>
      <Sidebar />
      <main>
        <Header />
        <section className='upload-resume-section'>
          <div className='upload-resume-inner-section-container'>
            <div className='main-heading-container'>
              <h3>Upload Resume</h3>
              <p>Upload your resume to receive an ATS score and personalized feedback.</p>
            </div>
            <div className='select-file-container'>
              <p>Upload Resume</p>
              <div className={`select-file ${isDragging ? "drag-active" : ""}`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <div className='share-icon-container'>
                  <Share className='share-icon' />
                </div>
                <div className='drag-file-container'>
                  <p>Drag and drop your resume <br />
                    <span>or click to browse your files</span>
                  </p>
                </div>
                <div className='browse-file-btn-container'>
                  <label htmlFor="resume-file" className='browse-file-btn'>Browse Files</label>
                  <input
                    type="file"
                    id='resume-file' className='hidden-file-input'
                    accept='.pdf, .docx'
                    onChange={handleFileChange}
                  />
                </div>
                {
                  selectedFile && (
                    <div className='selected-file-container'>
                      <p className='truncate-filename' title={selectedFile.name}>Selected File: {selectedFile.name}</p>
                    </div>
                  )
                }
                {
                  error && (
                    <p className='error-message'>
                      {error}
                    </p>
                  )
                }
                <div className='file-format-container'>
                  <p>PDF, DOCX . MAX 10MB</p>
                </div>
              </div>
              <div className='upload-btn-container'>
                <button disabled={!selectedFile || loading}
                  onClick={handleSubmitResume}
                >
                  {
                    loading
                      ? "processing..."
                      : isReplacing
                        ? "Replace Resume"
                        : "Upload Resume"
                  }
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default ResumeUploadBox
