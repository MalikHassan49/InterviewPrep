import { useState } from 'react';
import './Sidebar.css'
import { Sparkles, User, FileText, LayoutDashboard, Upload, Video, ChartColumn, MessageSquare, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { logoutUser } from '../../../services/auth.service';
import { useAuth } from '../../../hooks/useAuth';



function Sidebar() {
  const { setUser } = useAuth();
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const response = await logoutUser();
      console.log("Logout Response: ", response);
      setUser(null);
      if (response?.success) {
        toast.success("Logout successfully");
        navigate("/login");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Logout Failed");
      console.log("Logout Error: ", error);
    }
  }

  return (
    <>
      <aside>
        <div className='interviewprep-logo'>
          <div className='logo-icon'>
            <Sparkles size={18} />
          </div>
          <h4>InterviewPrep</h4>
        </div>
        <div className='navigation-container'>
          <h5>NAVIGATION</h5>
          <div className={`dashboard-navigation-container ${activeMenu === "dashboard"
            ? "active"
            : ""
            }
            `}
            onClick={() => {
              setActiveMenu("dashboard")
            }}
          >
            <LayoutDashboard className='dashboard-icon' size={16} />
            <p>Dashboard</p>
          </div>
          <div className={`upload-resume-navigation-container ${activeMenu === "upload-resume"
            ? "active"
            : ""
            }`}
            onClick={() => {
              setActiveMenu("upload-resume")
              navigate("/upload-resume")
            }}
          >
            <Upload className='upload-icon' size={16} />
            <p>Upload Resume</p>
          </div>
          <div className={`filetext-navigation-container ${activeMenu === "filetext"
            ? "active"
            : ""
            }`}
            onClick={() => {
              setActiveMenu("filetext")
            }}
          >
            <FileText className='filetext-icon' size={15} />
            <p>Resume Analysis</p>
          </div>
          <div className={`messagesquare-navigation-container ${activeMenu === "message-square"
            ? "active"
            : ""
            }`}
            onClick={() => {
              setActiveMenu("message-square")
            }}
          >
            <MessageSquare className='message-square-icon' size={15} />
            <p>Questions</p>
          </div>
          <div className={`mock-interview-navigation-container ${activeMenu === "mock-interview"
            ? "active"
            : ""
            }`}
            onClick={() => {
              setActiveMenu("mock-interview")
            }}
          >
            <Video className='mock-interview-icon' size={15} />
            <p>Mock Interview</p>
          </div>
          <div className={`chart-column-navigation-container ${activeMenu === "chart-column"
            ? "active"
            : ""
            }`}
            onClick={() => {
              setActiveMenu("chart-column")
            }}
          >
            <ChartColumn className='chart-column-icon' size={15} />
            <p>Feedback</p>
          </div>
          <div className={`user-profile-navigation-container ${activeMenu === "user-profile"
            ? "active"
            : ""
            }`}
            onClick={() => {
              setActiveMenu("user-profile")
            }}
          >
            <User className='user-profile-icon' size={15} />
            <p>Profile</p>
          </div>
          <div className='logout-layout-container'>
            <div
              className='logout-btn-container'
              onClick={handleLogout}
            >
              <LogOut className='logout-logo' size={16} />
              <p>Logout</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar