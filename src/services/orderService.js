import axios from 'axios';
import { userService } from './userService';

const BASE_URL = 'http://localhost:8080/api/v1/repair-orders';

// Create axios instance with default configuration
const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// API service methods
export const orderService = {
  // Get order by code
  getOrderByCode: async (orderCode) => {
    try {
      const response = await apiClient.get(`/code/${orderCode}`);
      // Get creator information
      if (response.data?.creatorId) {
        const user = await userService.getUserById(response.data.creatorId);
        response.data.creator = user.name;
      }
      console.log('Fetched Order by Code:', response.data);
      return response.data;
    } catch (error) {
      console.error('Error fetching Order by Code:', error);
      throw new Error('Failed to fetch Order by Code');
    }
  },

  // Get all users
  getOrders: async () => {
    try {
      const response = await apiClient.get('');
      response.data = await Promise.all(response.data.map(async order => {
        let user = await userService.getUserById(order.creatorId)
        order.creator = user.name;
        return order;
      }));
      console.log('Fetched Orders:', response.data);
      return response.data;
    } catch (error) {
      console.error('Error fetching Orders:', error);
      throw new Error('Failed to fetch Orders');
    }
  },

  // Create a new user
  createOrder: async (orderData) => {
    try {
      const response = await apiClient.post('', orderData);
      return response.data;
    } catch (error) {
      console.error('Error creating Order:', error);
      throw new Error('Failed to create Order');
    }
  },
};
