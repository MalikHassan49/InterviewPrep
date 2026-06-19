import { Upload, Video, MessageSquare } from 'lucide-react';
import { useAuth } from '../../../hooks/useAuth';
import './WelcomeSection.css'

function WelcomeSection() {
  const { user } = useAuth();
  return (
    <>
      <div className='welcome-container'>
        <div className='welcome-upper-container'>
          <p>Welcome back</p>
          <h1>Good Morning, {user?.username}!</h1>
          <p>You're on track.Keep practicing to land your dream role.</p>
        </div>
        <div className='welcome-lower-container'>
          <div className='welcome-container-item'>
            <Upload className='icon' size={15} />
            <p>Upload Resume</p>
          </div>
          <div className='welcome-container-item'>
            <MessageSquare className='icon' size={15} />
            <p>Practice Questions</p>
          </div>
          <div className='welcome-container-item'>
            <Video className='icon' size={15} />
            <p>Start interview</p>
          </div>
        </div>
      </div>
    </>
  )
}

export default WelcomeSection