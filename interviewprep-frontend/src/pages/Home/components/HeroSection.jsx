import '../styles/HeroSection.css'
import { Link } from "react-router-dom"
import { useState } from "react";
import { ArrowRight, CircleCheck, Menu, Sparkles, X } from "lucide-react"

function HeroSection({ heroRef, featuresRef, howItWorksRef, whyInterviewPrepRef }) {
    const [menuOpen, setMenuOpen] = useState(false);

    const scrollToSection = (ref) => {
        ref.current?.scrollIntoView({
            behavior: "smooth"
        });
    }

    return (
        <div
            // ref={heroRef}
            className="landing-page-container">
            <nav className="landing-page-navbar">
                {/* interviewPrep logo */}
                <div className='interview-login-logo'>
                    <div className='logo-icon interview-logo-icon'>
                        <div className="sparkle-icon-container">
                            <Sparkles size={19} />
                        </div>
                    </div>
                    <p className="interviewprep-para">InterviewPrep</p>
                </div>
                {/* nav links container */}
                <div className="nav-links-container">
                    <button className="landing-menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((isOpen) => !isOpen)}>
                        {menuOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                    <ul className={`nav-links ${menuOpen ? 'mobile-open' : ''}`}>
                        <li
                            onClick={() => {
                                scrollToSection(heroRef);
                                setMenuOpen(false);
                            }}>Home</li>
                        <li
                            onClick={() => {
                                scrollToSection(featuresRef);
                                setMenuOpen(false);
                            }}>Features</li>
                        <li
                            onClick={() => {
                                scrollToSection(howItWorksRef);
                                setMenuOpen(false);
                            }}>How It Works</li>
                        <li
                            onClick={() => {
                                scrollToSection(whyInterviewPrepRef);
                                setMenuOpen(false);
                            }}>Why InterviewPrep</li>
                        <li className="mobile-auth-links"><Link to="/login">Sign In</Link></li>
                        <li className="mobile-auth-links"><Link to="/signup">Get Started</Link></li>
                    </ul>
                </div>
                {/* btns conatiner */}
                <div className="credentials-btns">
                    <Link to="/login">
                        <button className="sign-in-btn">Sign In</button>
                    </Link>
                    <Link to="/signup">
                        <button className="get-started-btn">Get Started</button>
                    </Link>
                </div>
            </nav>
            {/* landing-page-main-container */}
            <div className="landing-page-hero-container">
                <div className="preparation-logo-container">
                    <Sparkles size={15} />
                    <p>AI-Powered Interview Preparation</p>
                </div>
                {/* hero section content conatiner */}
                <div className="hero-section-content-container">
                    <div className="hero-section-left-content-container">
                        <p className="hero-section-first-para">Ace Your Next <br /> Interview <span style={{
                            color: '#4361ee'
                        }}>With AI</span></p>
                        <p className="hero-section-second-para">Practice smarter with AI-powered resume analysis, <br />
                            personalized interview questions, realistic mock interviews, <br />
                            and actionable feedback — all in one place.</p>
                        <div className="hero-section-left-content-btns-container">
                            <button className="preparing-free-btn">
                                Start Preparing Free
                                <ArrowRight />
                            </button>
                            <button className="explore-feature-btn">
                                Explore Features
                            </button>
                        </div>
                        {/* left content features */}
                        <div className="hero-section-left-content-features-container">
                            <div className="content-feature-container">
                                <CircleCheck className="circle-check-box-icon" />
                                Build confidence
                            </div>
                            <div className="content-feature-container">
                                <CircleCheck className="circle-check-box-icon" />
                                Improve your skills
                            </div>
                            <div className="content-feature-container">
                                <CircleCheck className="circle-check-box-icon" />
                                Land your dream role
                            </div>
                        </div>
                    </div>
                    {/* <div className="hero-section-right-content-image-container">
                    <img src={HeroSectionImage} alt="Hero Section" />
                </div> */}
                </div>
            </div>
        </div>
    )
}

export default HeroSection
