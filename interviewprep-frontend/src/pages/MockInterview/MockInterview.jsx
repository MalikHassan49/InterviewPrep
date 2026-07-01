import { useEffect, useState } from 'react';
import Header from '../../components/Dashboard/Header/Header';
import Sidebar from '../../components/Dashboard/Sidebar/Sidebar';
import './MockInterview.css';
import { Pause, AlarmClock, Square, ArrowRight, Lightbulb, Dot, Save, Play } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { getInterviewDetails, nextQuestion, saveDraft } from '../../services/interview.service';
import toast from 'react-hot-toast';
import Loader from '../../components/Loader/Loader';

function MockInterview() {
  const [interview, setInterview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [seconds, setSeconds] = useState(600);
  const [answer, setAnswer] = useState("");
  const [isPaused, setIsPaused] = useState(false);
  const { interviewId } = useParams();
  console.log("InterviewId: ", interviewId);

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
    if (isPaused) return;
    const interval = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(interval);
    }
  }, [isPaused]);

  useEffect(() => {
    fetchInterviewDetails();
  }, []);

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

  const handleSaveDraft = async () => {
    if (!answer.trim()) {
      toast.error("Please write an answer first");
      return;
    }
    try {
      const response = await saveDraft(interviewId, answer);
      console.log("Save Draft Resposne: ", response);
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
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="mock-interview-container">
      <Sidebar />
      <main>
        <Header />
        <section className='mock-interview-section'>
          {/* main heading container */}
          <div className='mock-interview-main-heading-container'>
            <div className='main-heading-left-container'>
              <div>
                <h3>Mock Interview</h3>
              </div>
              <div>
                <p className='questions-para'>Software Engineer . {interview?.totalQuestions} Questions</p>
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
              <div className='square-icon-container'>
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
              <div className='answer-right-container'>
                <Save className='save-icon' />
                <p>Autosaved</p>
              </div>
            </div>
            <div className='answer-lower-container'>
              <div className='textarea-container'>
                <textarea
                  disabled={isPaused}
                  value={answer}
                  onChange={(e) => {
                    setAnswer(e.target.value);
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
        </section>
      </main>
    </div>
  )
}

export default MockInterview