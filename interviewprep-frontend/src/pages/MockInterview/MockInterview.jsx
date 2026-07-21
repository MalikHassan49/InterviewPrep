import { useEffect, useState } from 'react';
import Header from '../../components/Dashboard/Header/Header';
import Sidebar from '../../components/Dashboard/Sidebar/Sidebar';
import './MockInterview.css';
import { Pause, AlarmClock, Square, ArrowRight, Lightbulb, Dot, Save, Play, CircleCheckBig } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { endInterview, getInterviewDetails, nextQuestion, saveDraft } from '../../services/interview.service';
import toast from 'react-hot-toast';
import Loader from '../../components/Loader/Loader';
import { useNavigate } from 'react-router-dom';
import { useProfile } from '../../hooks/useProfile';

function MockInterview() {
  const INTERVIEW_DURATION = 600
  const [interview, setInterview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [seconds, setSeconds] = useState(null);
  const [answer, setAnswer] = useState("");
  const [isPaused, setIsPaused] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [isInterviewCompleted, setIsInterviewCompleted] = useState(false);
  const [timeUp, setTimeUp] = useState(false);
  const navigate = useNavigate();
  const { interviewId } = useParams();
  const { profile } = useProfile();

  const fetchInterviewDetails = async () => {
    try {
      const response = await getInterviewDetails(interviewId);
      setInterview(response.data.data);
      console.log("Interview Details: ", response);
    } catch (error) {
      toast.error("Please try agian");
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!interview) return;
    if (isPaused || isInterviewCompleted) return;
    const interval = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setTimeUp(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(interval);
    }
  }, [isPaused, isInterviewCompleted, interview]);

  const completeInterview = async () => {
    try {
      setLoading(true);
      const response = await endInterview(interviewId);
      setIsInterviewCompleted(true);
      setInterview(response.data);
      console.log("Interview End Response: ", response);
    } catch (error) {
      setLoading(false);
      toast.error("Failed to end interview");
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchInterviewDetails();
  }, []);

  useEffect(() => {
    if (!timeUp) return;

    completeInterview();
  }, [timeUp]);

  // implement permanent time
  useEffect(() => {
    if (!interview?.startedAt) return;
    console.log("Interview startedAt: ", interview?.startedAt);

    const startedTime = new Date(interview.startedAt);
    const currentTime = new Date();

    const elepsedSeconds = Math.floor((currentTime - startedTime) / 1000);

    const remainingSeconds = Math.max(INTERVIEW_DURATION - elepsedSeconds, 0);

    setSeconds(remainingSeconds);
  }, [interview]);


  useEffect(() => {
    if (!interview) return;

    if (!interview?.answers) return;

    console.log("Interview answers: ", interview?.answers);
    const currentAnswer = interview?.answers.find((item) => {
      return (
        item.questionId.toString() === interview.currentQuestion?._id.toString()
      );
    });

    setAnswer(currentAnswer?.answer || "");
    console.log("Current Answer: ", currentAnswer);

  }, [interview]);

  if (loading) {
    return <Loader />;
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  const formattedTime =
    `${String(minutes).padStart(2, "0")}: ` +
    `${String(remainingSeconds).padStart(2, "0")}`;

  const remainingQuestions = interview?.totalQuestions - (interview?.currentQuestionIndex + 1);

  const percentage = Math.round(
    ((interview?.currentQuestionIndex + 1) / interview?.totalQuestions) * 100
  );

  // interview time taken calculation
  const spentTime = INTERVIEW_DURATION - seconds;
  const spentMinutes = Math.floor(spentTime / 60);
  const spentSeconds = spentTime % 60;

  const formattedTimeSpent = `${String(spentMinutes).padStart(2, "0")}:${String(spentSeconds).padStart(2, "0")}`;

  const handleSaveDraft = async () => {
    if (!answer.trim()) {
      toast.error("Please write an answer first");
      return;
    }
    try {
      const response = await saveDraft(interviewId, answer);
      console.log("Save Draft Resposne: ", response);
      setIsSaved(true);
      toast.success("Draft Saved");
    } catch (error) {
      console.log(error);
    }
  }

  const handleNextQuestion = async () => {
    if (!answer.trim()) {
      toast.error("Please write an answer first");
      return;
    }
    try {
      const response = await nextQuestion(interviewId, answer);
      console.log("Next Question Response: ", response);
      setAnswer("");
      setInterview(response.data);
      setIsSaved(false);
    } catch (error) {
      console.log(error);
    }
  }


  const handleEndInterview = async () => {
    const confirmEnd = window.confirm(
      "Are you sure you want to end the interview"
    );
    if (!confirmEnd) return;

    await completeInterview();

  }

  return (
    <div className="mock-interview-container">
      <Sidebar />
      <main>
        <Header />
        <section className='mock-interview-section'>
          {
            !isInterviewCompleted ? (
              <div className='hide-container'>
                {/* main heading container */}
                <div className='mock-interview-main-heading-container'>
                  <div className='main-heading-left-container'>
                    <div>
                      <h3>Mock Interview</h3>
                    </div>
                    <div>
                      <p className='questions-para'>{profile?.profile?.desiredRole} . {interview?.totalQuestions} Questions</p>
                    </div>
                  </div>
                  {/* main heading right container */}
                  <div className='main-heading-right-container'>
                    <div className='alarm-clock-container'>
                      <AlarmClock className='alarm-clock-icon' />
                      {formattedTime}
                    </div>
                    <div
                      onClick={() => {
                        setIsPaused(prev => !prev);
                      }}
                      className='pause-icon-container'>
                      {
                        isPaused ? (
                          <Play className='new-play-icon' />
                        ) : (
                          <Pause className='pause-icon' />
                        )
                      }
                    </div>
                    <div
                      onClick={handleEndInterview}
                      className='square-icon-container'>
                      <Square className='square-icon' />
                      <p>End</p>
                    </div>
                  </div>
                </div>
                {/* interview pause container */}
                {
                  isPaused && (
                    <div
                      className='interview-paused-container
          '>
                      <div className='pause-container'>
                        <Pause className='interview-pause-icon' />
                        <p>Interview paused</p>
                      </div>
                      <div className='resume-container'>
                        <Play className='play-icon' />
                        <p>Resume</p>
                      </div>
                    </div>
                  )
                }
                {/* question complete container */}

                <div className='question-complete-container'>
                  <div className='question-complete-inner-container'>
                    <div className='question-complete-left-container'>
                      <div>
                        <p>Question {interview?.currentQuestionIndex + 1} <span>to {interview?.totalQuestions}</span></p>
                      </div>
                      <div className='remaining-question-container'>
                        <p>{remainingQuestions} remaining</p>
                      </div>
                    </div>
                    <div className='question-complete-right-container'>
                      {percentage}% complete
                    </div>
                  </div>
                  {/* percentage container */}
                  <div className='question-percentage-container'>
                    {/* question percentage upper container */}
                    <div className='question-percentage-upper-container'>
                      <div className='question-percentage'
                        style={{
                          width: `${percentage}%`
                        }}
                      >

                      </div>
                    </div>
                    {/* question percentage lower container */}
                  </div>
                </div>
                {/* current question container */}
                <div className='current-question-container'>
                  <div className='current-question-upper-container'>
                    <div className='current-question'>
                      <p>Current Question</p>
                    </div>
                    <div className='question-category-container'>
                      <p>{interview?.currentQuestion?.category}</p>
                    </div>
                  </div>
                  <div className='current-question-lower-container'>
                    <p>{interview?.currentQuestion?.question}</p>
                  </div>
                </div>
                {/* answer container */}
                <div className='answer-container'>
                  <div className='answer-upper-container'>
                    <div className='answer-left-container'>
                      <p>Your answer</p>
                    </div>
                    <div
                      className='answer-right-container'>
                      <Save className='save-icon' />
                      <p>
                        {
                          isSaved
                            ? "Saved"
                            : "Unsaved Changes"
                        }
                      </p>
                    </div>
                  </div>
                  <div className='answer-lower-container'>
                    <div className='textarea-container'>
                      <textarea
                        disabled={isPaused}
                        value={answer}
                        onChange={(e) => {
                          setAnswer(e.target.value);
                          setIsSaved(false);
                        }}
                        name="answer"
                        id="answer"
                        cols="30"
                        rows="10"
                        placeholder='Type your answer here - be specific and use real examples'></textarea>
                    </div>
                    <div className='answer-btns-container'>
                      <button
                        disabled={isPaused}
                        onClick={handleNextQuestion}
                        className='next-question-btn'>
                        Next Question <ArrowRight className='answer-arrow-right-icon' />
                      </button>
                      <button
                        disabled={isPaused}
                        onClick={handleSaveDraft}
                        className='save-draft-btn'>
                        Save Draft
                      </button>
                    </div>
                  </div>

                </div>
                {/* interview tips */}
                <div className='interview-tips-container'>
                  <div className='interview-tips-upper-container'>
                    <Lightbulb className='light-bulb-icon' />
                    <p>Interview tips</p>
                  </div>
                  <div className='interview-tips-lower-container'>
                    <div className='interview-tip'>
                      <Dot className='interview-tip-dot-icon' />
                      <p>Use the STAR method: Situation, Task, Action, Result.</p>
                    </div>
                    <div className='interview-tip'>
                      <Dot className='interview-tip-dot-icon' />
                      <p>Be specific — use real examples and concrete outcomes.</p>
                    </div>
                    <div className='interview-tip'>
                      <Dot className='interview-tip-dot-icon' />
                      <p>Aim for 2–3 minutes per answer.</p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className='interview-complete-screen'>
                <div className='interview-complete-circle-check-container'>
                  <CircleCheckBig className='interview-circle-check-icon' />
                </div>
                <div>
                  <h2>Interview Complete</h2>
                </div>
                <div>
                  <p>You answered {" "}
                    {interview.answeredQuestions} of {interview.totalQuestions} questions in {formattedTimeSpent}</p>
                </div>
                <div className='feedback-report-btn-container'>
                  <button
                    onClick={() => {
                      navigate(`/feedback-page/${interviewId}`);
                    }}
                  >
                    View Feedback Report
                  </button>
                </div>
              </div>
            )
          }
        </section>
      </main>
    </div>
  )
}

export default MockInterview