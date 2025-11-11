// src/services/adminService.js
import axios from 'axios';

// ✅ Base API URL (make sure to set REACT_APP_API_BASE_URL in .env)
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'https://your-backend.com/api';

// ✅ Create a reusable Axios instance for admin requests
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' }
});

// ✅ Optional: Add a request interceptor for Authorization
// (Assumes token is stored in localStorage or sessionStorage)
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token'); // or sessionStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ✅ Add a response interceptor to handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error.response?.data || error);
  }
);

export const adminService = {
  // ============================
  // DASHBOARD
  // ============================
  getDashboardStats: async () => {
    try {
      const response = await api.get('/admin/dashboard-stats');
      return response.data; // { stats, recentInstitutes, recentReviews }
    } catch (error) {
      console.error('Failed to fetch dashboard stats:', error);
      throw error;
    }
  },

  // ============================
  // INSTITUTES
  // ============================
  getInstitutes: async (filters = {}) => {
    try {
      const response = await api.get('/admin/institutes', { params: filters });
      return response.data; // { institutes, totalPages, currentPage, total }
    } catch (error) {
      console.error('Failed to fetch institutes:', error);
      throw error;
    }
  },

  updateInstituteStatus: async (instituteId, status) => {
    try {
      const response = await api.patch(`/admin/institutes/${instituteId}/status`, { status });
      return response.data; // { success: true/false }
    } catch (error) {
      console.error('Failed to update institute status:', error);
      throw error;
    }
  },

  // ============================
  // REVIEWS
  // ============================
  getReviews: async (filters = {}) => {
    try {
      const response = await api.get('/admin/reviews', { params: filters });
      return response.data; // { reviews, totalPages, currentPage, total }
    } catch (error) {
      console.error('Failed to fetch reviews:', error);
      throw error;
    }
  },

  updateReviewStatus: async (reviewId, status) => {
    try {
      const response = await api.patch(`/admin/reviews/${reviewId}/status`, { status });
      return response.data; // { success: true/false }
    } catch (error) {
      console.error('Failed to update review status:', error);
      throw error;
    }
  },

  // ============================
  // USERS
  // ============================
  getUsers: async (filters = {}) => {
    try {
      const response = await api.get('/admin/users', { params: filters });
      return response.data; // { users, totalPages, currentPage, total }
    } catch (error) {
      console.error('Failed to fetch users:', error);
      throw error;
    }
  },

  updateUserStatus: async (userId, isActive) => {
    try {
      const response = await api.patch(`/admin/users/${userId}/status`, { isActive });
      return response.data; // { success: true/false }
    } catch (error) {
      console.error('Failed to update user status:', error);
      throw error;
    }
  }
};
