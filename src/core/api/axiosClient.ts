import axios from 'axios';
import { environment } from '../config/environment';

export const apiClient = axios.create({
  baseURL: environment.apiUrl,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});


apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || 'Error inesperado';
    console.error('API Error:', message);
    return Promise.reject(new Error(message));
  }
);