import axiosInstance from "../utils/axiosInstance"


export const startMockInterview = async () => {
  const response = await axiosInstance.post(
    "/api/v1/interview/start-mock-interview"
  );
  return response.data;
}

export const getInterviewDetails = async (interviewId) => {
  const response = await axiosInstance.get(
    `/api/v1/interview/${interviewId}`
  );
  return response;
}

export const saveDraft = async (interviewId, answer) => {
  const response = await axiosInstance.post(
    `/api/v1/interview/${interviewId}/save-draft`,
    {
      answer
    }
  );
  return response.data;
}

export const nextQuestion = async (interviewId, answer) => {
  const response = await axiosInstance.post(
    `/api/v1/interview/${interviewId}/next-question`,
    {
      answer
    }
  );
  return response.data;
}

export const endInterview = async (interviewId) => {
  const response = await axiosInstance.patch(
    `/api/v1/interview/${interviewId}/end`
  );
  return response.data;
}

export const practiceAgain = async (interviewId) => {
  const response = await axiosInstance.post(
    `/api/v1/interview/practice-again/${interviewId}`
  );
  return response.data;
}