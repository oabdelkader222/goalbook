import axios from 'axios';

const api = axios.create({
  baseURL: 'https://goalbook.onrender.com',
  withCredentials: true,
});

export default api;
