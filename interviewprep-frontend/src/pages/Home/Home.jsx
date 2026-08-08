import { useRef } from "react";
import AceInterview from "./components/AceInterview";
import FeaturesSection from "./components/FeaturesSection";
import HeroSection from "./components/HeroSection";
import HowItWorks from "./components/HowItWorks";
import WhyInterviewPrep from "./components/WhyInterviewPrep";

function Home() {

    const heroRef = useRef(null);
    const featuresRef = useRef(null);
    const howItWorksRef = useRef(null);
    const whyInterviewPrepRef = useRef(null);

    return (
        <>
            <section ref={heroRef}>
                <HeroSection
                    heroRef={heroRef}
                    featuresRef={featuresRef}
                    howItWorksRef={howItWorksRef}
                    whyInterviewPrepRef={whyInterviewPrepRef}
                />
            </section>
            <section ref={featuresRef}>
                <FeaturesSection />
            </section>
            <section ref={howItWorksRef}>
                <HowItWorks />
            </section>
            <section ref={whyInterviewPrepRef}>
                <WhyInterviewPrep />
            </section>
            <AceInterview />
        </>
    )
}

export default Home
