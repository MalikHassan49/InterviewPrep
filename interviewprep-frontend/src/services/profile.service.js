import axiosInstance from "../utils/axiosInstance";


export const updateProfile = async (profileData) => {
  const response = await axiosInstance.post(
    "/api/v1/profile/update-profile",
    profileData
  );
  return response.data;
}


export const getProfile = async () => {
  const response = await axiosInstance.get(
    "/api/v1/profile/get-profile"
  );
  return response.data;
}

export const changePassword = async (passwordData) => {
  const response = await axiosInstance.patch(
    "/api/v1/profile/change-password",
    passwordData
  );
  return response.data;
}