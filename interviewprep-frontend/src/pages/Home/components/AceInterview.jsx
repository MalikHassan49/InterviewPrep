import { ArrowLeft, ArrowRight, ChevronRight, Copyright, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../styles/AceInterview.css';

function AceInterview() {
  return (
    <div>
      <div className='ace-interview-container'>
        <div className='start-interview-container'>
          <p className='ace-next-interview-para'>Ready to Ace Your Next Interview?</p>
          <p className='start-preparing-para'>Start preparing smarter today and turn every <br /> practice session into progress.</p>
          <div className='start-interview-btns-container'>
            <Link to="/signup" className='link-btn'>
              <button className='get-started-free-btn-container'>
                Get Started Free
                <ArrowRight size={18} />
              </button>
            </Link>
            <Link to="/login" className='link-btn'>
              <button className='start-interview-sign-in-btn-container'>
                Sign In
                <ChevronRight size={18} />
              </button>
            </Link>
          </div>
        </div>
      </div>
      {/* ace interview footer container */}
      <div className='ace-interview-footer-container'>
        <div className='ace-interview-footer-left-container'>
          {/* interviewPrep logo */}
          <div className='interview-login-logo'>
            <div className='logo-icon interview-logo-icon'>
              <div className="sparkle-icon-container">
                <Sparkles size={19} />
              </div>
            </div>
            <p className="interviewprep-para">InterviewPrep</p>
          </div>
          <p className='ace-interview-para'>
            AI-powered interview preparation to help you <br /> practice smarter and perform better.
          </p>
        </div>
        <div>
          <ul className='ace-interview-footer-list'>
            <li>Home</li>
            <li>Features</li>
            <li>How It Works</li>
            <li>Sign In</li>
            <li>Get Started</li>
          </ul>
        </div>
      </div>
      <div className='alrights-container'>
        <p>
          <Copyright size={15} />
          2026 InterviewPrep.All rights reserved.</p>
      </div>
    </div>
  )
}

export default AceInterview
