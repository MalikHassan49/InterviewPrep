import axiosInstance from "../utils/axiosInstance";

// register user
export const registerUser = async (userData) => {
  const response = await axiosInstance.post(
    "/api/v1/auth/register",
    userData
  );
  return response.data;
}

// login user
export const loginUser = async (userData) => {
  const response = await axiosInstance.post(
    "/api/v1/auth/login",
    userData
  );
  return response.data;
}

// logout user
export const logoutUser = async () => {
  const response = await axiosInstance.post(
    "/api/v1/auth/logout",
  );
  return response.data;
}

// get current user
export const getCurrentUser = async () => {
  const response = await axiosInstance.get(
    "/api/v1/auth/current-user");
  return response.data;
}

// Refresh Token
export const refreshToken = async () => {
  const response = await axiosInstance.post(
    "/api/v1/auth/refresh-token"
  );
  return response.data;
}