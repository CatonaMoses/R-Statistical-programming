import axios from "axios";

// Create an Axios instance
const api = axios.create({
  baseURL: "https://ensuloschoolbackend.onrender.com", // 👈 your backend URL
});

// Attach token to requests automatically
api.interceptors.request.use((config) => {
  const authData = localStorage.getItem("ensulo-auth");
  const parsedAuth = authData ? JSON.parse(authData) : null;
  const token = parsedAuth?.token;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Handle expired/invalid tokens globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid → clear storage & redirect to login
      localStorage.removeItem("ensulo-auth");
      window.location.href = "/login"; // 👈 force redirect
    }
    return Promise.reject(error);
  }
);

export default api;
