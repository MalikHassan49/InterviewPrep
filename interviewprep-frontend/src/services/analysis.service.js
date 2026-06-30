import axiosInstance from "../utils/axiosInstance";

// analyze resume
export const analyzeResume = async () => {
  const response = await axiosInstance.post(
    "/api/v1/analysis/analyze-resume"
  );
  return response.data;
}

// get analysis
export const getAnalysis = async () => {
  const response = await axiosInstance.get(
    "/api/v1/analysis/get-analysis"
  );
  return response.data;
}

// reanalyze resume
export const reAnalyzeResume = async () => {
  const response = await axiosInstance.patch(
    "/api/v1/analysis/reanalyze-resume"
  );
  return response.data;
}

// export analysis pdf
export const exportAnalysisPDF = async () => {
  const response = await axiosInstance.get(
    "/api/v1/analysis/export-pdf", {
      responseType: "blob"
    }
  );
  return response.data;
}

// get questions

export const getQuestions = async () => {
  const response = await axiosInstance.get(
    "/api/v1/analysis/questions"
  );
  return response.data;
}

export const regenerateQuestions = async () => {
  const response = await axiosInstance.post(
    "/api/v1/analysis/regenerate-questions"
  );
  return response.data;
}