import { Bold, ChartColumn, TrendingUp, Upload, Video } from 'lucide-react'
import '../styles/HowItWorks.css'

function HowItWorks() {
    return (
        <div className='how-it-works-container'>
            <p className='process-para'>PROCESS</p>
            <p className='interview-ready-para'>From Resume to Interview-Ready</p>
            {/* processes container */}
            <div className='processes-container'>
                <div className='process-container'>
                    <div className='process-upload-container'>
                        <div>
                            <Upload size={35} />
                        </div>
                        <div className='process-upload-child-container'>
                            <p>1</p>
                        </div>
                    </div>
                    <p style={{ color: 'gray'}}>01</p>
                    <p style={{ fontWeight: 'bold'}}>Upload Your Resume</p>
                    <p className='pdf-parse-para'>Drop your PDF or DOCX and let the <br /> AI parse your experience instantly</p>
                </div>
                <div className='process-container'>
                    <div className='process-upload-container'>
                        <div>
                            <TrendingUp size={35} />
                        </div>
                        <div className='process-upload-child-container'>
                            <p>2</p>
                        </div>
                    </div>
                    <p style={{ color: 'gray'}}>02</p>
                    <p style={{ fontWeight: 'bold'}}>Get AI Resume Analysis</p>
                    <p className='pdf-parse-para'>Receive your ATS score, keyword <br /> gaps, and improvement <br /> recommendations.</p>
                </div>
                <div className='process-container'>
                    <div className='process-upload-container'>
                        <div>
                            <Video size={35} />
                        </div>
                        <div className='process-upload-child-container'>
                            <p>3</p>
                        </div>
                    </div>
                    <p style={{ color: 'gray'}}>03</p>
                    <p style={{ fontWeight: 'bold'}}>Practice Questions & Mock <br /> Interviews</p>
                    <p className='pdf-parse-para'>Answer AI-generated questions <br /> with a live timer and real session <br /> tracking.</p>
                </div>
                <div className='process-container'>
                    <div className='process-upload-container'>
                        <div>
                            <ChartColumn size={35} />
                        </div>
                        <div className='process-upload-child-container'>
                            <p>4</p>
                        </div>
                    </div>
                    <p style={{ color: 'gray'}}>04</p>
                    <p style={{ fontWeight: 'bold'}}>Review Feedback & Improve</p>
                    <p className='pdf-parse-para'>Study your scores, read AI <br />coaching notes, and track progress <br /> over time.</p>
                </div>
            </div>
        </div>
    )
}

export default HowItWorks
