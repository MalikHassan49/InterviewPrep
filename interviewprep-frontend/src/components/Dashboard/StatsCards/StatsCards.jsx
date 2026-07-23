import { FileText, Video, TrendingUp } from 'lucide-react';
import './StatsCards.css'
import { useProfile } from '../../../hooks/useProfile';

function StatsCards() {
  const { profile } = useProfile();

  return (
    <div>
      <div className='user-interview-credentials-container'>
        <div className='user-interview-container'>
          <div className='interview-upper-container'>
            <p>Total interviews</p>
            <div className='interview-video-container'>
              <Video className='interview-video-icon' size={18} />
            </div>
          </div>
          <div className='interview-lower-container'>
            <h2>{profile?.profile?.totalInterviews || 0}</h2>
            <p>+{profile?.interviewsThisMonth || 0} this month</p>
          </div>
        </div>
        <div className='user-interview-container'>
          <div className='interview-upper-container'>
            <p>Resume Status</p>
            <div className='interview-video-container'>
              <FileText className='interview-file-icon' size={18} />
            </div>
          </div>
          <div className='interview-lower-container'>
            <h2>{profile?.analysis?.analyzed}</h2>
            <p>ATS Score: {profile?.analysis?.atsScore || 0} / 100</p>
          </div>
        </div>
        <div className='user-interview-container'>
          <div className='interview-upper-container'>
            <p>Average Score</p>
            <div className='interview-video-container'>
              <TrendingUp className='interview-video-icon' size={18} />
            </div>
          </div>
          <div className='interview-lower-container'>
            <h2>{profile?.profile?.averageScore || 0}%</h2>
            <p>{profile?.profile?.totalInterviews < 2
              ? "No previous session"
              : `${profile?.scoreDifference >= 0
                ? "+" : ""
              }${profile?.scoreDifference} from last session`
            }</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StatsCards