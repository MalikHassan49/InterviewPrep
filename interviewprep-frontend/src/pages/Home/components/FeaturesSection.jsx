import { ChartColumn, FileText, MessageSquare, Video } from 'lucide-react'
import '../styles/FeaturesSection.css'

function FeaturesSection() {
    return (
        <div className='features-section-container'>
            <div className='features-section-upper-content-container'>
                <p className='features-section-first-para'>Features</p>
                <p className='features-section-second-para'>Everything You Need to <br />
                    Prepare with Confidence</p>
                <p className='features-section-third-para'>AI-powered tools designed to help you improve at every stage of <br /> your interview preparation</p>
            </div>
            {/* features cards container */}
            <div className='features-card-container'>
                <div className='feature-card'>
                    <div className='feature-filetext-icon'>
                        <div>
                            <FileText size={22} />
                        </div>
                    </div>
                    <p className='resume-analysis-para'>Resume Anlysis</p>
                    <p className='upload-resume-para'>Upload your resume and receive an ATS score, strengths, missing keywords, areas to improve, and actionable recommendations.</p>
                </div>
                <div className='feature-card'>
                    <div className='feature-filetext-icon feature-filetext-second-icon'>
                        <div>
                            <MessageSquare size={22} />
                        </div>
                    </div>
                    <p className='resume-analysis-para'>AI Interview Questions</p>
                    <p className='upload-resume-para'>Get personalized technical and behavioral questions based on your resume and skill set.</p>
                </div>
                <div className='feature-card'>
                    <div className='feature-filetext-icon feature-filetext-third-icon'>
                        <div>
                            <Video size={22} />
                        </div>
                    </div>
                    <p className='resume-analysis-para'>Mock Interviews</p>
                    <p className='upload-resume-para'>Practice realistic timed interview sessions with a built-in timer and autosave — build confidence before the real thing.</p>
                </div>
                <div className='feature-card'>
                    <div className='feature-filetext-icon feature-filetext-fourth-icon'>
                        <div>
                            <ChartColumn size={22} />
                        </div>
                    </div>
                    <p className='resume-analysis-para'>AI Performance Feedback</p>
                    <p className='upload-resume-para'>Receive detailed feedback on communication, technical knowledge, confidence, clarity, and problem-solving.</p>
                </div>
            </div>
        </div>
    )
}

export default FeaturesSection
