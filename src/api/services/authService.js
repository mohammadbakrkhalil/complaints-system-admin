// api/services/authService.js
import axiosInstance from '../axiosInstance';

export const login = async (credentials) => {
  const response = await axiosInstance.post('/login', credentials);
  if (response.data.token) {
    localStorage.setItem('admin_token', response.data.token);
  }
  return response.data;
};

export const logout = () => axiosInstance.post('/logout');