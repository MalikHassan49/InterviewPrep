import axiosInstance from "../utils/axiosInstance"


export const getFeedback = async (interviewId) => {
  const response = await axiosInstance.get(
    `/api/v1/feedback/${interviewId}`
  );
  return response.data;
}