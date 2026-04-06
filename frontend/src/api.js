import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.DEV ? '' : (import.meta.env.VITE_API_URL || 'https://goalbook.onrender.com'),
  withCredentials: true,
});

export default api;
