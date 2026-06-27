import './AnalysisLoadingCard.css';
import { Clock3 } from 'lucide-react';

function AnalysisLoadingCard() {
  return (
    <div className='analysis-resume-container'>
      <div className='loading-header'>
        <Clock3 className='clock-icon' />
        <div>
          <h3>
            Analyzing Resume...
          </h3>
          <p>
            This usually takes a few seconds
          </p>
        </div>
      </div>
      {/* progress container */}
      <div className='progress-container'>
        <div className='progress-bar'>

        </div>
      </div>
    </div>
  )
}

export default AnalysisLoadingCard