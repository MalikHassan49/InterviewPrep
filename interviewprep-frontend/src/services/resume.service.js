import axiosInstance from "../utils/axiosInstance"


// upload resume
export const uploadResume = async (formData) => {
  const response = await axiosInstance.post(
    "/api/v1/resumes/upload-resume",
    formData
  );
  return response.data;
}

// get Resume
export const getResume = async () => {
  const response = await axiosInstance.get(
    "/api/v1/resumes/get-resume"
  );
  return response.data;
}

// delete resume
export const deleteResume = async () => {
  const response = await axiosInstance.delete(
    "/api/v1/resumes/delete-resume"
  );
  return response.data;
}

//replace Resume
export const replaceResume = async (formData) => {
  const response = await axiosInstance.patch(
    "/api/v1/resumes/replace-resume",
    formData
  );
  return response.data;
}

// analyze resume
export const analyzeResume = async () => {
  const response = await axiosInstance.post(
    "/api/v1/resumes/analyze-resume"
  );
  return response.data;
}