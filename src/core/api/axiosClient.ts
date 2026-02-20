import axios from 'axios';

export const apiClient = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000, // 10 segundos de espera antes de dar error
  headers: {
    'Content-Type': 'application/json',
  },
});