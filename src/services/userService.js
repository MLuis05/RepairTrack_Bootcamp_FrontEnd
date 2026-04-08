import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api/v1/users';

// Create axios instance with default configuration
const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// API service methods
export const userService = {
  // Get user by ID
  getUserById: async (userId) => {
    try {
      const response = await apiClient.get(`/${userId}`);
      console.log('Fetched User:', response.data);
      return response.data;
    } catch (error) {
      console.error('Error fetching User:', error);
      throw new Error('Failed to fetch User');
    }
  },

  // Create a new user
  createUser: async (userData) => {
    try {
      const response = await apiClient.post('', userData);
      return response.data;
    } catch (error) {
      console.error('Error creating User:', error);
      throw new Error('Failed to create User');
    }
  },
};
