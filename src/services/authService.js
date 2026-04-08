import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api/v1/users';

// Create axios instance with default configuration
const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Authentication service methods
export const authService = {
  // Login user
  login: async (username, password) => {
    try {
      const response = await apiClient.post('/login', {
        username,
        password
      });
      
      // Add avatar property for compatibility with existing components
      const userData = {
        ...response.data,
        avatar: '/vite.svg' // Default avatar since API doesn't provide one
      };
      
      console.log('Login successful:', userData);
      return userData;
    } catch (error) {
      console.error('Login error:', error);
      if (error.response?.status === 401) {
        throw new Error('Invalid credentials');
      } else if (error.response?.status === 400) {
        throw new Error('Invalid request format');
      } else {
        throw new Error('Login failed. Please try again.');
      }
    }
  },
};

// Session management functions
export const setUserSession = (user) => {
  localStorage.setItem('user', JSON.stringify(user));
  localStorage.setItem('isAuthenticated', 'true');
};

export const getUserSession = () => {
  const user = localStorage.getItem('user');
  const isAuthenticated = localStorage.getItem('isAuthenticated');
  
  if (user && isAuthenticated === 'true') {
    return JSON.parse(user);
  }
  return null;
};

export const clearUserSession = () => {
  localStorage.removeItem('user');
  localStorage.removeItem('isAuthenticated');
};

export const isAuthenticated = () => {
  return localStorage.getItem('isAuthenticated') === 'true';
};
