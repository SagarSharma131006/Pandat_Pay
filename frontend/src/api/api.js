import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_BACKEND_URL || '';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

export const api = {
  // Health check
  checkHealth: async () => {
    const response = await apiClient.get('/api/health');
    return response.data;
  },

  // List all payments
  getPayments: async () => {
    const response = await apiClient.get('/api/payments');
    return response.data;
  },

  // Get payment by ID
  getPaymentById: async (id) => {
    const response = await apiClient.get(`/api/payments/${id}`);
    return response.data;
  },

  // Initiate a new payment
  initiatePayment: async (paymentData) => {
    const response = await apiClient.post('/api/payments/initiate', paymentData);
    return response.data;
  },

  // Process payment (mark success or failure)
  processPayment: async (id, success = true) => {
    const response = await apiClient.post(`/api/payments/${id}/process`, null, {
      params: { success },
    });
    return response.data;
  },

  // Refund payment
  refundPayment: async (id) => {
    const response = await apiClient.post(`/api/payments/${id}/refund`);
    return response.data;
  },
};

export default api;
