import { useEffect, useState } from 'react';
import Header from '../../components/Dashboard/Header/Header';
import Sidebar from '../../components/Dashboard/Sidebar/Sidebar';
import { exportAnalysisPDF, reAnalyzeResume } from '../../services/analysis.service';
import { getMatchStatus } from '../../utils/atsStatus';
import './ResumeAnalysis.css';
import Loader from "../../components/Loader/Loader";
import { FileText, Calendar, RefreshCw, Download, CircleCheckBig, Info, Dot, CircleX, Tag, Plus, TrendingUp, Loader2 } from 'lucide-react';
import { getResume } from '../../services/resume.service';
import { getAnalysis } from '../../services/analysis.service';
import toast from 'react-hot-toast';

function ResumeAnalysis() {

  const [isReAnalyzing, setIsReAnalyzing] = useState(false);
  const [resume, setResume] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isDownloading, setIsDownloading] = useState(false);

  const fetchResumeAndAnalysis = async () => {
    try {
      const resumeResponse = await getResume();
      if (resumeResponse?.success) {
        setResume(resumeResponse.data);
      }

      const analysisResponse = await getAnalysis();
      if (analysisResponse?.success) {
        setAnalysis(analysisResponse.data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResumeAndAnalysis();
  }, [])

  if (loading) {
    return <Loader />;
  }

  if (!resume) {
    return <h2>Resume not found</h2>
  }
  if (!analysis) {
    return <h2>Analysis not found</h2>
  }

  const uploadedDate = new Date(resume.createdAt).toLocaleString(
    "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }
  );

  const matchStatus = getMatchStatus(analysis.atsScore);

  const handleReanalyzeResume = async () => {
    try {
      setIsReAnalyzing(true);
      const response = await reAnalyzeResume();
      console.log(response);
      if (response?.success) {
        setAnalysis(response.data);
        toast.success(response.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message ||
        "Failed to analyze resume."
      );
    } finally {
      setIsReAnalyzing(false);
    }

  }

  const handleExportPDF = async () => {
    try {
      setIsDownloading(true);
      const pdfBlob = await exportAnalysisPDF();
      const pdfUrl = URL.createObjectURL(pdfBlob);
      const link = document.createElement("a");
      link.href = pdfUrl;
      link.download = "resume-analysis.pdf";
      link.click();
      URL.revokeObjectURL(pdfUrl);
      toast.success("PDF downloaded successfully");
    } catch (error) {
      console.log(error);
      toast.error("Failed to download PDF");
    } finally {
      setIsDownloading(false);
    }
  }

  return (
    <div className='resume-analysis-container'>
      <Sidebar />
      <main>
        <Header />
        <section className='resume-analysis-section'>
          <div className='resume-analysis-main-heading-container'>
            <div className='resume-analysis-left-heading-container'>
              <h3>Resume Analysis</h3>
              <div className='pdf-name-date-container'>
                <p>
                  <FileText className='resume-analysis-file-text-icon' />
                  <span className='truncate-filename' title={resume.originalName}>{resume.originalName}</span>
                  <span className='dot'>.</span>
                </p>
                <p>
                  <Calendar className='resume-analysis-calendar-icon' />
                  {uploadedDate}
                </p>
              </div>
            </div>
            <div className='resume-analysis-btns'>
              <button
                onClick={handleReanalyzeResume}
                className='reanalyze-btn'>
                <RefreshCw
                  className={`resume-analysis-refresh-cw-icon 
                  ${isReAnalyzing ? "spin-icon" : ""} `} />
                {
                  isReAnalyzing ? "Analyzing..." : "Re-analyze"
                }
              </button>
              <button
                onClick={handleExportPDF}
                className='export-pdf-button'>
                {
                  isDownloading ? (
                    <>
                      <Loader2 className='animate-spin' />
                      <p>Downloading...</p>
                    </>
                  ) : (
                    <>
                      <Download className='resume-analysis-download-icon' />
                      <p>Export PDF</p>
                    </>
                  )
                }
              </button>
            </div>
          </div>
          {/* resume analysis credentials container */}
          <div className='resume-analysis-credentials-container'>
            <div className='ats-score-card'>
              <p className='ats-heading'>ATS Acore</p>
              <div className='ats-circle'
                style={{
                  background: `conic-gradient(
                ${matchStatus.color} ${analysis.atsScore}%,
                  #e5e7eb ${analysis.atsScore}%)`
                }}
              >
                <div className='ats-inner-circle'>
                  <h2>{analysis.atsScore}</h2>
                  <p>/100</p>
                </div>
              </div>
              {/* match badge */}
              <div
                style={{
                  backgroundColor: matchStatus.background,
                  color: matchStatus.color
                }}
                className='match-badge'
              >
                <CircleCheckBig
                  style={{
                    color: matchStatus.color
                  }}
                  className='check-icon'
                />
                {matchStatus.text}
              </div>
            </div>
            {/* keyword match card */}
            <div className='keyword-match-card'>
              <p className='keyword-match-heading'>KEYWORD MATCH</p>
              <div className='keyword-percentage-container'>
                <h2>{analysis.KeywordMatchPercentage}%</h2>
                <p>{analysis.KeywordMatchPercentage}% keyword match</p>
              </div>
              <div className='keyword-progress-container'>
                <div
                  style={{
                    width: `${analysis.KeywordMatchPercentage}%`
                  }}
                  className='keyword-progress'>
                </div>
              </div>
            </div>
            {/* missing keyword container */}
            <div className='missing-keyword-card'>
              <p className='missing-keyword-heading'>MISSING KEYWORD HEADING</p>
              <div className='keyword-match-container'>
                <h2>{analysis.missingKeywords.length}</h2>
                <p>Need to add these keywords</p>
              </div>
              <div className='add-to-resume-container'>
                <Info className='resume-info-icon' />
                <p>Add to resume</p>
              </div>
            </div>
          </div>
          {/* strengths and improvements container */}
          <div className='strengths-improvements-container'>
            <div className='strengths-container'>
              <div className='strengths-upper-container'>
                <CircleCheckBig className='strengths-check-icon' />
                <p>Strengths</p>
              </div>
              <div className='strengths-scroll'>
                <div className='strengths-lower-container'>
                  {
                    analysis.strengths.map(
                      (strength, index) => (
                        <div
                          key={index}
                          className='strength-point'>
                          <div className='strength-icon-container'>
                            <Dot className='dot-icon' />
                          </div>
                          <p>
                            {strength}
                          </p>
                        </div>
                      )
                    )
                  }
                </div>
              </div>
            </div>
            <div className='improvements-container'>
              <div className='improvents-upper-container'>
                <CircleX className='improvements-circle-icon' />
                <p>Areas to improve</p>
              </div>
              <div className='improvements-scroll'>
                <div className='improvements-lower-container'>
                  {
                    analysis.areasToImprove.map(
                      (improvement, index) => (
                        <div
                          key={index}
                          className='improvement-point'>
                          <div
                            className='improvement-icon-container'>
                            <Dot className='improvement-dot-icon' />
                          </div>
                          <p>{improvement}</p>
                        </div>
                      )
                    )
                  }
                </div>
              </div>
            </div>
          </div>
          {/* Missing keywords */}
          <div className='missing-keywords-container'>
            <div className='missing-keyword-upper-container'>
              <Tag className='tag-icon' />
              <p>Missing Keywords</p>
            </div>
            <div className='missing-keyword-scrolls'>
              <div className='mising-keyword-lower-container'>
                {
                  analysis.missingKeywords.map(
                    (keyword, index) => {
                      return (
                        <div
                          key={index}
                          className='missing-keyword'
                        >
                          <Plus className='plus-tag' />
                          <p>
                            {keyword}
                          </p>
                        </div>
                      );
                    }
                  )
                }
              </div>
            </div>
          </div>
          {/* recommendations container */}
          <div className='recommendations-container'>
            <div className='recommendations-upper-container'>
              <TrendingUp className='trending-icon' />
              <p>Recommendations</p>
            </div>
            <div className='recommendations-scroll'>
              <div className='recommendations-lower-container'>
                {
                  analysis.recommendations.map(
                    (recommendation, index) => (
                      <div 
                      key={index}
                      className='recommendation'>
                        <div className='recommendation-point-container'>
                          <p className='point'>
                            {index + 1}
                          </p>
                        </div>
                        <p>
                          {recommendation}
                        </p>
                      </div>
                    )
                  )
                }
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default ResumeAnalysis
