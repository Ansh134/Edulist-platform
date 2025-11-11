import api from './api';

export const authService = {
  login: (email, password) => {
    return api.post('/auth/login', { email, password });
  },

  register: (userData) => {
    return api.post('/auth/register', userData);
  },

  getProfile: () => {
    return api.get('/users/profile').then(response => response.data);
  },

  updateProfile: (userData) => {
    return api.put('/users/profile', userData);
  }
};