import axios from "axios";

// Replace 5000 with your backend port if different
const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Attach token automatically to requests if available
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;
