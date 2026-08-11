import { Clock, ArrowRight } from 'lucide-react';
import { formatDistanceToNow } from "date-fns";
import './RecentActivity.css'
import { useProfile } from '../../../hooks/useProfile';
import { useEffect, useState } from 'react';
import { getActivities } from '../../../services/activity.service';

function RecentActivity() {

  const { profile } = useProfile();
  const [activities, setActivities] = useState([]);

  const fetchActivities = async () => {
    try {
      const response = await getActivities();
      console.log("Activity Data: ", response.data);
      setActivities(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchActivities();
  }, []);

  return (
    <div>
      {activities.length === 0 ? (
        <div className='no-activity-container'>
          {/* <Clock size={30} /> */}
          <h2>No recent activity yet</h2>
          <p>Your recent activities will appear here once you start using InterviewPrep.</p>
        </div>
      ) : (
        <div className='activities-container'>
          <div className='activity-container-header'>
            <h4>Recent Activity</h4>
            <div className='move-right-btn-container'>
              <button className='move-right-btn'>View all</button>
              <ArrowRight />
            </div>
          </div>
          {activities.map((activity) => (
            <div key={activity._id} className='recent-activity'>
              <div className='recent-activity-left-container'>
                <div className='clock-container'>
                  <Clock className='first-clock-icon' size={18} />
                </div>
                <div className='activity-content'>
                  <p className='main-heading'>{activity.title}</p>
                  <p className='sub-heading'>{activity.description}</p>
                </div>
              </div>
              <div>
                <p className='activity-time-para'>
                  {formatDistanceToNow(new Date(activity.createdAt), { addSuffix: true })}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default RecentActivity