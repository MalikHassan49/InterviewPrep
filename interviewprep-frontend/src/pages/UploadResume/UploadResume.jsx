import { useEffect } from "react";
import { useState } from "react"
import ResumeCard from "../../components/Resume/ResumeCard/ResumeCard";
import ResumeUploadBox from "../../components/Resume/ResumeUploadBox/ResumeUploadBox";
import { getResume } from "../../services/resume.service";
import Loader from "../../components/Loader/Loader";
import AnalysisLoadingCard from "../../components/AnalysisLoadingCard/AnalysisLoadingCard";
import { getAnalysis } from "../../services/analysis.service";


function UploadResume() {
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isReplacing, setIsReplacing] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  console.log("Analysis: ", analysis);

  const fetchData = async () => {
    try {
      const resumeResponse = await getResume();
      console.log("Resume Response: ", resumeResponse);
      if (resumeResponse?.success) {
        setResume(resumeResponse.data);
      }

      try {
        const analysisResponse = await getAnalysis();
        console.log("Analysis Response: ", analysisResponse);
        if (analysisResponse?.success) {
          setAnalysis(analysisResponse.data);
        }
      }
      catch (error) {
        console.log("Analysis not found!", error);
      }

    }
    catch (error) {
      console.log(error);
    }
    finally {
      setLoading(false);
    }

  }

  useEffect(() => {
    fetchData();
  }, []);

  console.log("Resume: ", resume);
  console.log("replace: ", isReplacing);

  if (loading) {
    return <Loader />;
  }

  if (isReplacing) {
    return (
      <ResumeUploadBox
        setIsReplacing={setIsReplacing}
        setResume={setResume}
        isReplacing={true}
        setAnalysis={setAnalysis}
      />
    );
  }

  return (
    resume
      ? <ResumeCard
        resume={resume}
        setResume={setResume}
        analysis={analysis}
        setAnalysis={setAnalysis}
        setIsReplacing={setIsReplacing}
        isAnalyzing={isAnalyzing}
        setIsAnalyzing={setIsAnalyzing}
      />
      : <ResumeUploadBox
        setResume={setResume}
      />
  )
}

export default UploadResume