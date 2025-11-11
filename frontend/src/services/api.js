import axios from "axios";

// ✅ Automatically detect environment
const API_BASE_URL =
  window.location.hostname === "localhost"
    ? process.env.REACT_APP_API_BASE_URL_LOCAL || "http://localhost:5000/api"
    : process.env.REACT_APP_API_BASE_URL_PROD || "https://edulist-platform-backend.onrender.com/api";

// ✅ Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // <---- 🔥 Required for cross-origin cookies / sessions
});

// ✅ Request interceptor — attach JWT token (if any)
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ✅ Response interceptor — handle unauthorized responses globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      // Optional: redirect only if not already on login page
      if (!window.location.pathname.includes("/login")) {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

export default api;
