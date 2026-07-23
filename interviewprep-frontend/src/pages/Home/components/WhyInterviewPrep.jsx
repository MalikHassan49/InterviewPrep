import { Clock, Cpu, Target, Zap } from 'lucide-react';
import '../styles/WhyInterviewPrep.css';

function WhyInterviewPrep() {
  return (
    <div className='why-interview-prep-container'>
      <p className='why-us-para'>WHY US</p>
      <p className='why-interviewprep-para'>Why Prepare with InterviewPrep?</p>
      <div className='why-us-containers'>
        {/* first para */}
        <div className='why-us-container'>
          <div className='why-us-icon-container'>
            <div className='why-us-icon-inner-container'>
              <Cpu className='why-us-cpu-icon-container' />
            </div>
          </div>
          <div className='why-us-content-container'>
            <p className='personalized-para'>Personalized AI Preparation</p>
            <p className='specific-resume-para'>Questions and feedback are tailored to your specific <br /> resume, skills, and target role.</p>
          </div>
        </div>
        {/* second para */}
        <div className='why-us-container'>
          <div className='why-us-icon-container zap-icon-container'>
            <div className='why-us-icon-inner-container'>
              <Zap className='why-us-cpu-icon-container' />
            </div>
          </div>
          <div className='why-us-content-container'>
            <p className='personalized-para'>Personalized AI Preparation</p>
            <p className='specific-resume-para'>Questions and feedback are tailored to your specific <br /> resume, skills, and target role.</p>
          </div>
        </div>
        {/* third para */}
        <div className='why-us-container'>
          <div className='why-us-icon-container target-icon-container'>
            <div className='why-us-icon-inner-container'>
              <Target className='why-us-cpu-icon-container' />
            </div>
          </div>
          <div className='why-us-content-container'>
            <p className='personalized-para'>Personalized AI Preparation</p>
            <p className='specific-resume-para'>Questions and feedback are tailored to your specific <br /> resume, skills, and target role.</p>
          </div>
        </div>
        {/* fourth para */}
        <div className='why-us-container'>
          <div className='why-us-icon-container why-us-clock-icon-container'>
            <div className='why-us-icon-inner-container'>
              <Clock className='why-us-cpu-icon-container' />
            </div>
          </div>
          <div className='why-us-content-container'>
            <p className='personalized-para'>Personalized AI Preparation</p>
            <p className='specific-resume-para'>Questions and feedback are tailored to your specific <br /> resume, skills, and target role.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WhyInterviewPrep
