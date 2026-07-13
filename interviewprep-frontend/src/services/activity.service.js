import axiosInstance from "../utils/axiosInstance"


export const getActivities = async () => {
  const response = await axiosInstance(
    "/api/v1/activity/activities"
  );
  return response.data;
}