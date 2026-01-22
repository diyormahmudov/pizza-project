import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3333/auth",
  withCredentials: true,
});

export const signup = (data) => API.post("/local/signup", data);
export const signin = (data) => API.post("/local/signin", data);
export const forgotPassword = (data) => API.post("/forgot-password", data);
export const resetPassword = (data) => API.post("/reset-password", data);
export const refresh = () => API.post("/refresh");
export const logout = (token) =>
  API.post("/logout", {}, { headers: { Authorization: `Bearer ${token}` } });

export default API;
