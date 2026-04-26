import axios from "axios";

const API = axios.create({
//   baseURL: "http://localhost:8080/api/auth",
  baseURL: import.meta.env.VITE_API_BASE_URL + '/api/auth',
});

// SIGNUP API
export const signupUser = async (data) => {
  return API.post("/signup", data);
};

// LOGIN (future use)
export const loginUser = async (data) => {
  return API.post("/login", data);
};

// FORGOT PASSWORD
export const forgotPassword = async (email) => {
  return API.post("/forgot-password", { email });
};

// RESET PASSWORD
export const resetPassword = async (token, newPassword) => {
  return API.post(`/reset-password?token=${token}&newPassword=${newPassword}`);
};