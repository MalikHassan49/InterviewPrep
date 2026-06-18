import { FileText, Video, TrendingUp } from 'lucide-react';
import './StatsCards.css'

function StatsCards() {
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
            <h2>12</h2>
            <p>+3 this month</p>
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
            <h2>Analyzed</h2>
            <p>ATS Score: 85/100</p>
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
            <h2>85%</h2>
            <p>+5 from last session</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StatsCards