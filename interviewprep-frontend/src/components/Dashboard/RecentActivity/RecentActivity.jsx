import { Clock, ArrowRight } from 'lucide-react';
import './RecentActivity.css'

function RecentActivity() {
  return (
    <div>
      <div className='activities-container'>
        <div className='activity-container-header'>
          <h4>Recent Activity</h4>
          <div className='move-right-btn-container'>
            <button className='move-right-btn'>View all</button>
            <ArrowRight />
          </div>
        </div>
        <div className='recent-activity'>
          <div className='recent-activity-left-container'>
            <div className='clock-container'>
              <Clock className='first-clock-icon' size={18} />
            </div>
            <div>
              <p className='main-heading'>Mock Interview Completed</p>
              <p className='sub-heading'>Software Engineer Position</p>
            </div>
          </div>
          <div>
            <p className='activity-time-para'>2 hours ago</p>
          </div>
        </div>
        <div className='recent-activity'>
          <div className='recent-activity-left-container'>
            <div className='clock-container'>
              <Clock className='second-clock-icon' size={18} />
            </div>
            <div>
              <p className='main-heading'>Resume Analyzed</p>
              <p className='sub-heading'>ATS Score: 92/100</p>
            </div>
          </div>
          <div>
            <p className='activity-time-para'>1 day ago</p>
          </div>
        </div>
        <div className='recent-activity'>
          <div className='recent-activity-left-container'>
            <div className='clock-container'>
              <Clock className='third-clock-icon' size={18} />
            </div>
            <div>
              <p className='main-heading'>Practical Questions Generated</p>
              <p className='sub-heading'>15 technical questions created</p>
            </div>
          </div>
          <div>
            <p className='activity-time-para'>2 days ago</p>
          </div>
        </div>
        <div className='recent-activity last-recent-activity'>
          <div className='recent-activity-left-container'>
            <div className='clock-container'>
              <Clock className='fourth-clock-icon' size={18} />
            </div>
            <div>
              <p className='main-heading'>Profile Updated</p>
              <p className='sub-heading'>Add new skills</p>
            </div>
          </div>
          <div>
            <p className='activity-time-para'>3 days ago</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RecentActivity