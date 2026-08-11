import Header from "../../components/Dashboard/Header/Header"
import Sidebar from "../../components/Dashboard/Sidebar/Sidebar"
import './QuestionsPage.css'
import { getQuestions, regenerateQuestions } from "../../services/analysis.service";
import { RefreshCw, ArrowRight, Search } from 'lucide-react';
import { useEffect, useState } from "react";
import Loader from "../../components/Loader/Loader";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { startMockInterview } from "../../services/interview.service";
import { getProfile } from "../../services/profile.service";

function QuestionsPage() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");
  const [isRegerating, setIsRegerating] = useState(false);
  const [desiredRole, setDesiredRole] = useState("");
  const navigate = useNavigate();

  const fetchQuestions = async () => {
    try {
      setLoading(true);

      const response = await getQuestions();
      setQuestions(response?.data?.questions);
      console.log("Questions Response: ", response);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchQuestions();
  }, []);


  const fetchProfile = async () => {
    try {
      const response = await getProfile();
      console.log("Desired Role Response: ", response);
      setDesiredRole(response?.data?.profile?.desiredRole);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchProfile();
  }, []);

  if (loading) {
    return <Loader />;
  }

  const filteredQuestions =
    questions?.filter((question) => {
      const matchesSearch = question.question.toLowerCase()
        .includes(searchTerm.toLowerCase())

      const matchesCategory = selectedCategory === "All" || question.category.toLowerCase() === selectedCategory.toLowerCase();

      const matchesDifficulty = selectedDifficulty === "All" || question.difficulty.toLowerCase() === selectedDifficulty.toLowerCase();

      console.log("Matches Category: ", matchesCategory);
      console.log("Matches Difficulty: ", matchesDifficulty);
      return (
        matchesSearch &&
        matchesCategory &&
        matchesDifficulty
      );

    });

  console.log("Filtered Questions: ", filteredQuestions);
  console.log(typeof filteredQuestions);

  const handleRegenerateQuestions = async () => {
    try {
      setIsRegerating(true);
      const response = await regenerateQuestions();
      console.log("Regenerate Response: ", response);
      console.log("Regenerate Data: ", response?.data);
      console.log("Regenerate Questions: ", response?.data?.questions);
      setQuestions(response.data.questions);
      toast.success("Questions regerated successfully");
    } catch (error) {
      console.log("Regenerate Error: ", error);
      console.log("Response: ", error?.response);
      console.log("Data: ", error?.response?.data);
      toast.error("Please try again");
      console.log(error);
    } finally {
      setIsRegerating(false);
    }
  }

  const handleMockInterview = async () => {
    try {
      const response = await startMockInterview();
      console.log(response);
      navigate(`/mock-interview/${response?.data?._id}`);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="questions-container">
      <Sidebar />
      <main>
        <Header />
        <section className='questions-section'>
          <div className="questions-main-heading-container">
            <div className="questions-main-heading-upper-container">
              <h3>Interview Questions</h3>
              <p>Generated for: {desiredRole || "Software Engineer"}</p>
            </div>
            <div className="questions-right-heading-container">
              <div className="questions-container-btns-container">
                <button
                  onClick={handleRegenerateQuestions}
                  disabled={isRegerating}
                  className="refreshCw-button">
                  <RefreshCw
                    className={
                      isRegerating
                        ? "rotate-icon"
                        : "questions-container-refresh-cw-icon"
                    } />
                  {
                    isRegerating
                      ? "Regenerating..."
                      : "Regenerate"

                  }
                </button>
                <button
                  onClick={handleMockInterview}
                  className="questions-container-start-interview-btn">
                  Start Interview
                  <ArrowRight className="moveright-btn" />
                </button>
              </div>
            </div>
          </div>
          {/* questions category and difficulty container */}
          <div className="questions-category-difficulty-container">
            <div className="filter-category-difficulty-container">
              <Search className="search-icon" />
              <input
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                }}
                type="text"
                placeholder="Search questions..."
              />
            </div>
            <div className="category-and-difficult-container">
              <div className="category-container">
                <p className="category-para">Category:</p>
                <p
                  onClick={() => {
                    setSelectedCategory("All");
                  }}
                  className={
                    selectedCategory === "All"
                      ? "active-btn"
                      : "filter-btn"
                  }>All</p>
                <p
                  onClick={() => {
                    setSelectedCategory("Technical");
                  }}
                  className={
                    selectedCategory === "Technical"
                      ? "active-btn"
                      : "filter-btn"
                  }>Technical</p>
                <p
                  onClick={() => {
                    setSelectedCategory("Behavioral");
                  }}
                  className={
                    selectedCategory === "Behavioral"
                      ? "active-btn"
                      : "filter-btn"
                  }>Behavioral</p>
                <p>|</p>
              </div>
              <div className="difficulty-container">
                <p className="difficulty-para">Difficulty:</p>
                <p
                  onClick={() => {
                    setSelectedDifficulty("All");
                  }}
                  className={
                    selectedDifficulty === "All"
                      ? "active-btn"
                      : "filter-btn"
                  }>All</p>
                <p
                  onClick={() => {
                    setSelectedDifficulty("Easy");
                  }}
                  className={
                    selectedDifficulty === "Easy"
                      ? "active-btn"
                      : "filter-btn"
                  }>Easy</p>
                <p
                  onClick={() => {
                    setSelectedDifficulty("Medium");
                  }}
                  className={
                    selectedDifficulty === "Medium"
                      ? "active-btn"
                      : "filter-btn"
                  }>Medium</p>
                <p
                  onClick={() => {
                    setSelectedDifficulty("Hard");
                  }}
                  className={
                    selectedDifficulty === "Hard"
                      ? "active-btn"
                      : "filter-btn"
                  }>Hard</p>
              </div>
            </div>
            <div className="questions-category-difficult-lower-container">
              <p>Showing <span className="question-para">{filteredQuestions?.length}</span> of {questions?.length} questions</p>
            </div>
          </div>
          {/* questions section */}
          <div className="all-questions-container">

            {
              filteredQuestions?.length === 0 ? (
                <div className="empty-questions-state">
                  <h3>No Questions Found</h3>
                  <p>
                    Generate interview questions by analyzing your resume first.
                  </p>
                </div>
              ) : (filteredQuestions?.map((question, index) => (
                <div
                  key={index}
                  className="question">
                  <div className="question-point-container">
                    {index + 1}
                  </div>
                  <div className="question-content">
                    <div className="question-upper-content">
                      <p>{question.question}</p>
                    </div>
                    <div className="question-lower-content">
                      <p className="behavioral-p">{question.category}</p>
                      <p className="easy-p">{question.difficulty}</p>
                    </div>
                  </div>
                </div>
              )))
            }
          </div>
          {/* interview practice container */}
          <div className="interview-practice-container">
            <div className="interview-practice-first-container">
              <p>Ready to Practice?</p>
            </div>
            <div className="interview-practice-second-container">
              <p>Start your mock interview and receive AI-powered feedback on every answer.</p>
            </div>
            <div className="interview-practice-btn-container">
              <button
                onClick={handleMockInterview}
              >Start Mock Interview</button>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default QuestionsPage