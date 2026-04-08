import axios from "axios";
import useAuthStore from "@/store/useAuthStore";

const api = axios.create({

  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:5000/api",


  headers: {
    "Content-Type": "application/json",
  },
});


// Request interceptor for JWT
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});


// Response interceptor for error handling
api.interceptors.response.use(

  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear store and redirect to login if unauthorized
      if (typeof window !== "undefined") {
        useAuthStore.getState().logout();
        if (window.location.pathname !== "/login") {
          window.location.href = "/login";
        }
      }
    }
    return Promise.reject(error);
  }
);


export default api;
