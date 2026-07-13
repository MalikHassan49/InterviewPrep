import { useNavigate, useParams } from 'react-router-dom';
import Header from '../../components/Dashboard/Header/Header';
import Sidebar from '../../components/Dashboard/Sidebar/Sidebar';
import './FeedBack.css';
import { Download, CircleCheckBig, MessageSquare, Cpu, Zap, Brain, Dot, CircleX, Lightbulb, RefreshCcw } from 'lucide-react';
import { useEffect } from 'react';
import { getFeedback } from '../../services/feedback.service';
import { useState } from 'react';
import Loader from '../../components/Loader/Loader';
import { useRef } from 'react';
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { practiceAgain } from '../../services/interview.service';
import { Navigate } from 'react-router-dom';

function FeedBack() {
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(true);
  const { interviewId } = useParams();
  const pdfRef = useRef(null);
  const downloadPDFRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFeedback = async () => {
      try {
        setLoading(true);
        const response = await getFeedback(interviewId);
        console.log("Feedback Response: ", response);
        setFeedback(response.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }

    fetchFeedback();
  }, [interviewId])

  if (loading) {
    return <Loader />;
  }

  const getPerformanceTitle = (score) => {
    if (score >= 85) {
      return "Excellent Performance!";
    }
    if (score >= 70) {
      return "Good Performance";
    }
    if (score >= 50) {
      return "Average Performance";
    }

    return "Needs Improvement";
  }

  const getInterviewStatus = (score) => {
    if (score >= 80) {
      return "Ready for interviews"
    }
    if (score >= 60) {
      return "Almost Ready";
    }

    return "Needs More Practice";
  }

  const getStatusClass = (score) => {
    if (score >= 80) {
      return "success";
    }
    if (score >= 60) {
      return "warning";
    }
    return "danger";
  }

  const getCircleColor = (score) => {
    if (score >= 80) return "#10b981";
    if (score >= 60) return "#2563eb";
    if (score >= 40) return "#f59e0b";

    return "#ef4444";
  };

  const circleColor = getCircleColor(feedback.overallScore);

  const downloadPDF = async () => {
    try {
      downloadPDFRef.current.style.display = "none";
      const element = pdfRef.current;
      const canvas = await html2canvas(element);

      const imageData = canvas.toDataURL("image/png");

      const pdf = new jsPDF(
        "p",
        "mm",
        "a4"
      );

      const pdfWidth = pdf.internal.pageSize.getWidth();

      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      console.log("Canvas Height: ", canvas.height);
      console.log("Canvas Width: ", canvas.width);
      console.log("PDf Height: ", pdfHeight);
      console.log("PDf Width: ", pdfWidth);

      pdf.addImage(
        imageData,
        "PNG",
        0,
        0,
        pdfWidth,
        pdfHeight
      );

      pdf.save("feedback-report.pdf");
      downloadPDFRef.current.style.display = "block";
    } catch (error) {
      downloadPDFRef.current.style.display = "block";
      console.log(error);
    }
  }

  const generatedDate = new Date(feedback.generatedAt).toLocaleString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  })

  const handlePracticeAgain = async () => {
    try {
      setLoading(true);
      const response = await practiceAgain(interviewId);
      console.log("New Interview Response: ", response);
      const newInterviewId = response?.data?._id;
      navigate(`/mock-interview/${newInterviewId}`);
    } catch (error) {
      setLoading(false);
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  const handleDasboard = () => {
    navigate("/dashboard");
  }

  const handleViewQuestions = () => {
    navigate("/questions-page");
  }

  return (
    <div
      className="feedback-container">
      <Sidebar />
      <main>
        <Header />
        <section
          ref={pdfRef}
          className='feedback-section'>
          {/* feedback upper container */}
          <div className='feedback-upper-container'>
            <div className='feedback-upper-left-container'>
              <div className='feedback-upper-left-heading'>
                <h3>FeedBack Report</h3>
              </div>
              <div className='feedback-upper-left-para'>
                <p>Software Engineer Interview . {generatedDate}</p>
              </div>
            </div>
            <div className='feedback-upper-right-container'>
              <button
                ref={downloadPDFRef}
                onClick={downloadPDF}
              >
                <Download className='feedback-download-icon' />
                Download PDF
              </button>
            </div>
          </div>
          {/* feedback second container */}
          <div
            className='interview-feedbacks-containers'>
            {/* first container */}
            <div className='feedback'>
              <div className='feedback-icon-container'>
                <CircleCheckBig className='feedback-icon' />
              </div>
              <div className='feedback-score-container'>
                <h2>{feedback.overallScore}</h2>
              </div>
              <div className='feedback-score-heading'>
                <p>Overall Score</p>
              </div>
            </div>
            {/* second container */}
            <div className='feedback'>
              <div className='feedback-icon-container feedback-message-square-container'>
                <MessageSquare className='feedback-icon feedback-message-square-icon' />
              </div>
              <div className='feedback-score-container feedback-message-square-score-container'>
                <h2>{feedback.communication}</h2>
              </div>
              <div className='feedback-score-heading'>
                <p>Communication</p>
              </div>
            </div>
            {/* third container */}
            <div className='feedback'>
              <div className='feedback-icon-container feedback-technical-icon-container'>
                <Cpu className='feedback-icon feedback-technical-icon' />
              </div>
              <div className='feedback-score-container feedback-technical-score-container'>
                <h2>{feedback.technical}</h2>
              </div>
              <div className='feedback-score-heading'>
                <p>Technical</p>
              </div>
            </div>
            {/* fourth container */}
            <div className='feedback'>
              <div className='feedback-icon-container feedback-confidence-container'>
                <Zap className='feedback-icon feedback-confidence-icon' />
              </div>
              <div className='feedback-score-container feedback-confidence-score-container'>
                <h2>{feedback.confidence}</h2>
              </div>
              <div className='feedback-score-heading'>
                <p>Confidence</p>
              </div>
            </div>
            {/* five container */}
            <div className='feedback'>
              <div className='feedback-icon-container'>
                <Brain className='feedback-icon' />
              </div>
              <div className='feedback-score-container'>
                <h2>{feedback.problemSolving}</h2>
              </div>
              <div className='feedback-score-heading'>
                <p>Problem Solving</p>
              </div>
            </div>
          </div>
          {/* Performance container */}
          <div className='performance-container'>
            <div className='performance-left-container'>
              <div
                style={{
                  background: `conic-gradient(
                ${circleColor} ${feedback.overallScore * 3.6}deg, #e5e7eb 0deg
                )`
                }}
                className='performance-ats-circle-container'>
                <div className='performance-ats-inner-circle'>
                  <div>
                    <h1>{feedback.overallScore}</h1>
                    <p>/100</p>
                  </div>
                </div>
              </div>
              <div className={`performance-badge ${getStatusClass(feedback.overallScore)}`}>
                <CircleCheckBig className='performance-circle-check-icon' />
                <p>
                  {
                    getInterviewStatus(feedback.overallScore)
                  }</p>
              </div>
            </div>
            <div className='performance-right-container'>
              <div className='performance-right-upper-container'>
                <div>
                  <h3>
                    {
                      getPerformanceTitle(feedback.overallScore)
                    }</h3>
                </div>
                <div>
                  <p className='performance-right-upper-para'>
                    {feedback.summary}
                  </p>
                </div>
              </div>
              <div className='performance-right-lower-container'>
                {/* first performance */}
                <div className='performance'>
                  <div className='performance-title-container'>
                    <div>Communication</div>
                    <p className='communication-para'>{feedback.communication}%</p>
                  </div>
                  {/* performance outer container */}
                  <div className='performance-outerbar-container'>
                    {/* performance inner container */}
                    <div
                      style={{
                        width: `${feedback.communication}%`
                      }}
                      className='performance-innerbar-container'>

                    </div>
                  </div>
                </div>
                {/* second performance */}
                <div className='performance'>
                  <div className='performance-title-container'>
                    <div>Technical Knowledge</div>
                    <p className='technical-para'>{feedback.technical}%</p>
                  </div>
                  {/* performance outer container */}
                  <div className='performance-outerbar-container technical-performance-outerbar-container'>
                    {/* performance inner container */}
                    <div
                      style={{
                        width: `${feedback.technical}%`
                      }}
                      className='performance-innerbar-container technical-innerbar-container'>

                    </div>
                  </div>
                </div>
                {/* third performance */}
                <div className='performance'>
                  <div className='performance-title-container'>
                    <div>Problem Solving</div>
                    <p className='problem-solving-para'>{feedback.problemSolving}%</p>
                  </div>
                  {/* performance outer container */}
                  <div className='performance-outerbar-container problem-solving-outerbar-container'>
                    {/* performance inner container */}
                    <div
                      style={{
                        width: `${feedback.problemSolving}%`
                      }}
                      className='performance-innerbar-container problem-solving-innerbar-container'>

                    </div>
                  </div>
                </div>
                {/* fourth performance */}
                <div className='performance'>
                  <div className='performance-title-container'>
                    <div>Confidence</div>
                    <p className='performance-confidence-para'>{feedback.confidence}%</p>
                  </div>
                  {/* performance outer container */}
                  <div className='performance-outerbar-container performance-confidence-outerbar-container'>
                    {/* performance inner container */}
                    <div
                      style={{
                        width: `${feedback.confidence}%`
                      }}
                      className='performance-innerbar-container performance-confidence-innerbar-container'>
                    </div>
                  </div>
                </div>
                {/* fiveth performance */}
                <div className='performance'>
                  <div className='performance-title-container'>
                    <div>Clarity</div>
                    <p className='performance-clarity-para'>{feedback.clarity}%</p>
                  </div>
                  {/* performance outer container */}
                  <div className='performance-outerbar-container performance-clarity-outerbar-container'>
                    {/* performance inner container */}
                    <div
                      style={{
                        width: `${feedback.clarity}%`
                      }}
                      className='performance-innerbar-container performance-clarity-innerbar-container'>

                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* strengths and areas to improve containers */}
          <div className='performance-strengths-areasToImprove-container'>
            <div className='performance-strengths-container'>
              <div className='performance-strengths-upper-container'>
                <CircleCheckBig className='performance-strengths-circle-check-icon' />
                <p>Strengths</p>
              </div>
              <div className='strengths-scroll'>
                <div className='performance-strengths-lower-container'>
                  {
                    feedback.strengths.map((strength, index) => (
                      <div
                        key={index}
                        className='performance-strength'>
                        <div className='performance-strength-point-container'>
                          <Dot className='performance-strength-dot-icon' />
                        </div>
                        <div className='performance-strength-content'>
                          <p>
                            {strength}
                          </p>
                        </div>
                      </div>
                    ))
                  }
                </div>
              </div>
            </div>
            {/* areas to improve container */}
            <div className='performance-areasToImprove-container'>
              <div className='performance-areasToImprove-upper-container'>
                <CircleX className='performance-areasToImprove-circle-x-icon' />
                <p>Areas to Improve</p>
              </div>
              <div className='improvements-scroll'>
                <div className='performance-areasToImprove-lower-container'>
                  {
                    feedback.improvements.map((improvement, index) => (
                      <div
                        key={index}
                        className='performance-areasToImprove'>
                        <div className='performance-areasToImprove-point-container'>
                          <Dot className='performance-areasToImprove-dot-icon' />
                        </div>
                        <div className='performance-areasToImprove-content'>
                          <p>
                            {improvement}
                          </p>
                        </div>
                      </div>
                    ))
                  }
                </div>
              </div>
            </div>
          </div>
          {/* recommendations container */}
          <div className='feedback-recommendations-container'>
            <div className='feedback-recommendations-upper-container'>
              <Lightbulb className='lightbulb-icon' />
              <p>Recommendations</p>
            </div>
            <div className='recommendations-scroll'>
              <div className='feedback-recommendations-lower-container'>
                {
                  feedback.recommendations.map((recommendation, index) => (
                    <div
                      key={index}
                      className='feedback-recommendations'>
                      <div className='feedback-recommendations-point-container'>
                        <p>{index + 1}</p>
                      </div>
                      <div className='feedback-recommendations-content'>
                        <p>{recommendation}</p>
                      </div>
                    </div>
                  ))
                }
              </div>
            </div>
          </div>
          {/* buttons */}
          <div className='feedback-btns-container'>
            <div
              onClick={handlePracticeAgain}
              className='feedback-practice-btn-container'>
              <RefreshCcw className='feedback-refresh-ccw-icon' />
              <button>Practice Again</button>
            </div>
            <div>
              <button
                onClick={handleViewQuestions}
                className='feedback-view-questions-btn'>View Questions</button>
            </div>
            <div>
              <button
                onClick={handleDasboard}
                className='feedback-dashboard-btn'>
                Dashboard
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default FeedBack