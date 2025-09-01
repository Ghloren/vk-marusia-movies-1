import axios from 'axios';

const API_URL = 'https://cinemaguide.skillbox.cc';

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true, // Для работы с куками
});

export default api;