import { useState } from 'react';
import './Sidebar.css'
import { Sparkles, User, FileText, LayoutDashboard, Upload, Video, ChartColumn, MessageSquare, LogOut, Menu, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { logoutUser } from '../../../services/auth.service';
import { useAuth } from '../../../hooks/useAuth';
import { useLocation } from "react-router-dom"
import { useProfile } from '../../../hooks/useProfile';


function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { setUser } = useAuth();
  const { setProfile } = useProfile();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    try {
      const response = await logoutUser();
      console.log("Logout Response: ", response);
      setUser(null);
      setProfile(null);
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
      <button
        className='mobile-nav-toggle'
        type='button'
        aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={mobileOpen}
        onClick={() => setMobileOpen((isOpen) => !isOpen)}
      >
        {mobileOpen ? <X size={22} /> : <Menu size={22} />}
      </button>
      {mobileOpen && <button className='mobile-nav-backdrop' type='button' aria-label='Close navigation menu' onClick={() => setMobileOpen(false)} />}
      <aside className={mobileOpen ? 'mobile-open' : ''}>
        <div className='interviewprep-logo'>
          <div className='logo-icon'>
            <Sparkles size={18} />
          </div>
          <h4>InterviewPrep</h4>
        </div>
        <div className='navigation-container'>
          <h5>NAVIGATION</h5>
          <div className={`dashboard-navigation-container ${location.pathname === "/dashboard"
            ? "active"
            : ""
            }
            `}
            onClick={() => {
              navigate("/dashboard");
              setMobileOpen(false);
            }}
          >
            <LayoutDashboard className='dashboard-icon' size={16} />
            <p>Dashboard</p>
          </div>

          <div className={`upload-resume-navigation-container ${location.pathname === "/upload-resume"
            ? "active"
            : ""
            }`}
            onClick={() => {
              navigate("/upload-resume")
              setMobileOpen(false);
            }}
          >
            <Upload className='upload-icon' size={16} />
            <p>Upload Resume</p>
          </div>

          <div className={`filetext-navigation-container ${location.pathname === "/resume-analysis"
            ? "active"
            : ""
            }`}
            onClick={() => {
              navigate("/resume-analysis");
              setMobileOpen(false);
            }}
          >
            <FileText className='filetext-icon' size={15} />
            <p>Resume Analysis</p>
          </div>
          <div className={`messagesquare-navigation-container ${location.pathname === "/questions-page"
            ? "active"
            : ""
            }`}
            onClick={() => {
              navigate("/questions-page");
              setMobileOpen(false);
            }}
          >
            <MessageSquare className='message-square-icon' size={15} />
            <p>Questions</p>
          </div>

          <div className={`mock-interview-navigation-container ${location.pathname.startsWith("/mock-interview")
            ? "active"
            : ""
            }`}
          >
            <Video className='mock-interview-icon' size={15} />
            <p>Mock Interview</p>
          </div>

          <div className={`chart-column-navigation-container ${location.pathname.startsWith("/feedback-page")
            ? "active"
            : ""
            }`}
          >
            <ChartColumn className='chart-column-icon' size={15} />
            <p>Feedback</p>
          </div>

          <div className={`user-profile-navigation-container ${location.pathname === "/profile"
            ? "active"
            : ""
            }`}
            onClick={() => {
              navigate("/profile");
              setMobileOpen(false);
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
