import './ResumeCard.css'
import Header from "../../Dashboard/Header/Header"
import Sidebar from "../../Dashboard/Sidebar/Sidebar"
import { CircleCheckBig, Clock3 } from 'lucide-react';
import { File, Info, Download, Eye, RefreshCcw, Trash2, ChartGantt, ChevronRight } from 'lucide-react';
import { deleteResume } from '../../../services/resume.service';
import { analyzeResume } from '../../../services/analysis.service';
import AnalysisLoadingCard from '../../AnalysisLoadingCard/AnalysisLoadingCard';
import { useNavigate } from 'react-router-dom';


function ResumeCard({ resume, setResume, setIsReplacing, setIsAnalyzing, isAnalyzing, analysis, setAnalysis }) {

  const navigate = useNavigate();
  console.log("Resume", resume);

  const handleViewResume = () => {
    window.open(
      resume.resumeUrl, "_blank"
    );
  }

  // file size
  const fileSizeMB = (resume.fileSize / (1024 * 1024)).toFixed(2);
  // file upload date
  const uploadDate = new Date(resume.createdAt)
    .toLocaleDateString(
      "en-US",
      {
        year: "numeric",
        month: "long",
        day: "numeric"
      }
    );

  const handleDownloadResume = () => {
    if (!resume?.resumeUrl) return;
    const downloadUrl = resume.resumeUrl.replace(
      "/upload/",
      "/upload/fl_attachment/"
    );

    window.open(
      downloadUrl,
      "_blank"
    );
  }

  const handleDeleteResume = async () => {
    try {
      const response = await deleteResume();
      console.log("Delete Resume Response: ", response);
      if (response?.success) {
        setResume(null);
      }
    } catch (error) {
      console.log(error);
    }
  }

  const handleReplaceResume = () => {
    setIsReplacing(true);
    setAnalysis(null);
  }

  // analyze resume
  const handleAnalyzeResume = async () => {
    console.log("Analyze button click");
    try {
      setIsAnalyzing(true);
      const response = await analyzeResume();
      console.log("Analyze resume result: ", response);
      if (response?.success) {
        setAnalysis(response.data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsAnalyzing(false);
    }
  }

  return (
    <div className="resume-card-container">
      <Sidebar />
      <main>
        <Header />
        <section className='resume-card-section'>
          <div className='resume-card-main-heading-container'>
            <h3>Upload Resume</h3>
            <p>Upload your resume to receive an ATS score and personalized feedback.</p>
          </div>
          {/* user resume credentials container */}
          <div className='user-resume-credentials-container'>
            <div className='user-resume-container'>
              <p>Your Resume</p>
              <div className='circle-check-container'>
                {
                  isAnalyzing ? (
                    <>
                      <Clock3 className="spinning-clock" />
                      <p className='analyzing-text'>Analyzing...</p>
                    </>
                  ) : analysis ? (
                    <>
                      <CircleCheckBig className='circle-check' />
                      Analyzed
                    </>
                  ) : (
                    <>
                      <CircleCheckBig className='circle-check' />
                      Uploaded
                    </>
                  )
                }
              </div>
            </div>
            <div className='resume-credentials'>
              <div className='resume-icon-container'>
                <File className='file-icon' />
              </div>
              <div className='resume-data-container'>
                <div className='resume-name'>
                  <p className='truncate-filename' title={resume.originalName}>{resume.originalName}</p>
                </div>
                <div className='resume-size-date'>
                  <p>{fileSizeMB} MB · Uploaded {uploadDate}</p>
                </div>
              </div>
            </div>
            {/* second resume credentials container */}
            {
              isAnalyzing ? (
                <AnalysisLoadingCard />
              ) : analysis ? (
                <div className='resume-credentials'>
                  <div className='resume-icon-container'>
                    <ChartGantt className='new-chart-icon' />
                  </div>
                  <div className='resume-data-container'>
                    <div className='resume-name'>
                      <p>Resume Analyzed</p>
                    </div>

                    <div className='resume-size-date'>
                      <p>
                        ATS Score:
                        {analysis.atsScore}/100
                      </p>
                    </div>
                  </div>

                  <div style={{
                    marginLeft: "auto",
                    fontWeight: "bold",
                    color: "#14b8a6"
                  }}>
                    {analysis.atsScore}/100
                  </div>
                </div>
              ) : (
                <div className='resume-credentials'>
                  <div className='resume-icon-container'>
                    <Info className='info-icon' />
                  </div>
                  <div className='resume-data-container'>
                    <div className='resume-name'>
                      <p>ATS Analysis Pending</p>
                    </div>
                    <div className='resume-size-date'>
                      <p>Run analysis to get your ATS score</p>
                    </div>
                  </div>
                </div>
              )
            }

            {/* buttons section */}
            <div className='btns-container'>
              {
                analysis ? (
                  <div
                    className='new-analyze-resume-btn'
                    onClick={() => navigate("/resume-analysis")}>
                    <ChevronRight className='chevron-right-icon' />
                    <p className='view-analysis-btn'>View Analysis</p>
                  </div>
                ) : (
                  <div
                    onClick={handleAnalyzeResume}
                    className='analyze-resume-btn'>
                    <ChartGantt className='chart-icon' />
                    Analyze Resume
                  </div>
                )
              }
              <div className='view-btn'
                onClick={handleViewResume}
              >
                <Eye className='eye-icon' />
                View
              </div>
              <div
                onClick={handleDownloadResume}
                className='download-btn'>
                <Download className='download-icon' />
                Download
              </div>
              <div
                onClick={handleReplaceResume}
                className='replace-btn'>
                <RefreshCcw className='replace-icon' />
                Replace
              </div>
              <div
                onClick={handleDeleteResume}
                className='delete-btn'>
                <Trash2 className='delete-icon' />
                Delete
              </div>
            </div>
          </div>
        </section>
        <div className='analyze-resume-container'>
          <p className='upper-para'>Next step: Analyze your resume</p>
          <p className='lower-para'>Click <span>Analyze Resume</span> to get your ATS score, keyword gaps, and personalized improvement tips.</p>
        </div>
      </main>
    </div>
  )
}

export default ResumeCard
