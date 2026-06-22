import { useEffect } from "react";
import { useState } from "react"
import ResumeCard from "../../components/Resume/ResumeCard/ResumeCard";
import ResumeUploadBox from "../../components/Resume/ResumeUploadBox/ResumeUploadBox";
import { getResume } from "../../services/resume.service";
import Loader from "../../components/Loader/Loader";


function UploadResume() {
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchResume = async () => {
    try {
      const response = await getResume();
      console.log("Resume Response: ", response);
      if (response?.success) {
        setResume(response.data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }

  }

  useEffect(() => {
    fetchResume();
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    resume
      ? <ResumeCard
        resume={resume}
        setResume={setResume}
      />
      : <ResumeUploadBox setResume={setResume} />
  )
}

export default UploadResume