import axios from 'axios';

const resolveApiBaseUrl = () => {
  const envUrl = import.meta.env.VITE_API_URL?.trim();
  if (envUrl) {
    return envUrl.replace(/\/+$/, '');
  }
  return import.meta.env.PROD ? '/api' : 'http://127.0.0.1:8000/api';
};

const API_BASE_URL = resolveApiBaseUrl();

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

export const placementApi = {
  // Students CRUD
  getStudents: async (params = {}) => {
    const response = await apiClient.get('/students/', { params });
    return response.data;
  },

  getStudent: async (id) => {
    const response = await apiClient.get(`/students/${id}/`);
    return response.data;
  },

  createStudent: async (studentData) => {
    const response = await apiClient.post('/students/', studentData);
    return response.data;
  },

  updateStudent: async (id, studentData) => {
    const response = await apiClient.put(`/students/${id}/`, studentData);
    return response.data;
  },

  patchStudent: async (id, studentData) => {
    const response = await apiClient.patch(`/students/${id}/`, studentData);
    return response.data;
  },

  deleteStudent: async (id) => {
    const response = await apiClient.delete(`/students/${id}/`);
    return response.data;
  },

  // KPI Analytics
  getStatistics: async () => {
    const response = await apiClient.get('/students/statistics/');
    return response.data;
  },

  // Company Drives reference
  getDrives: async () => {
    const response = await apiClient.get('/drives/');
    return response.data;
  },

  // Authentication
  login: async (credentials) => {
    const response = await apiClient.post('/auth/login/', credentials);
    return response.data;
  },

  // Health Check
  checkHealth: async () => {
    const response = await apiClient.get('/health/');
    return response.data;
  },
};

export default apiClient;
