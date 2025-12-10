import axios from 'axios'; // Or apiClient from './api' if preferred, but for auth raw axios is often used for direct token handling
import { jwtDecode } from 'jwt-decode'; // This library needs to be installed: npm install jwt-decode

const API_URL = 'http://localhost:3001/auth/'; // Base URL for authentication endpoints

const login = async (username, password) => {
  const response = await axios.post(API_URL + 'login', {
    username,
    password,
  });
  if (response.data.token) {
    localStorage.setItem('user', JSON.stringify(response.data.user));
    localStorage.setItem('token', response.data.token);
  }
  return response.data;
};

const logout = () => {
  localStorage.removeItem('user');
  localStorage.removeItem('token');
  // Optionally, hit a backend logout endpoint if server-side session management or token invalidation is used
  // await axios.post(API_URL + 'logout');
};

const getCurrentUser = () => {
  const user = localStorage.getItem('user');
  const token = localStorage.getItem('token');
  if (user && token) {
    try {
      // Check if token is expired
      const decodedToken = jwtDecode(token);
      const currentTime = Date.now() / 1000; // in seconds
      if (decodedToken.exp < currentTime) {
        logout(); // Token expired, log out user
        return null;
      }
      return JSON.parse(user);
    } catch (error) {
      console.error("Error decoding token or token is invalid:", error);
      logout();
      return null;
    }
  }
  return null;
};

// Function to get the token for authenticated requests
const getAuthToken = () => {
  return localStorage.getItem('token');
};

const authService = {
  login,
  logout,
  getCurrentUser,
  getAuthToken,
};

export default authService;