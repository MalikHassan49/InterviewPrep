import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import '../styles/AceInterview.css';

function AceInterview() {
  return (
    <div className='ace-interview-container'>
      <div className='start-interview-container'>
        <p className='ace-next-interview-para'>Ready to Ace Your Next Interview?</p>
        <p className='start-preparing-para'>Start preparing smarter today and turn every <br /> practice session into progress.</p>
        <div className='start-interview-btns-container'>
        <button className='get-started-free-btn-container'>
            Get Started Free
            <ArrowRight size={18} />
        </button>
        <button className='start-interview-sign-in-btn-container'>
            Sign In
            <ChevronRight size={18} />
        </button>
        </div>
      </div>
    </div>
  )
}

export default AceInterview
