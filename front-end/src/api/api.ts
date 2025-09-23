import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'https://api.memoryproto.co';
const API_TOKEN = process.env.REACT_APP_API_TOKEN || 'mem_bcea8c5181ddd5dd361ae6b02023a66e6d7047e6f0054611';

// Create axios instance with interceptors for better debugging
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'Authorization': `Bearer ${API_TOKEN}`
  },
});

// Add request interceptor for debugging
// apiClient.interceptors.request.use(
//   config => {
//     console.log('API Request:', {
//       method: config.method,
//       url: config.url,
//       headers: config.headers,
//       data: config.data
//     });
//     return config;
//   },
//   error => {
//     console.error('API Request Error:', error);
//     return Promise.reject(error);
//   }
// );

// // Add response interceptor for debugging
// apiClient.interceptors.response.use(
//   response => response,
//   error => {
//     if (error.response) {
//       console.error('API Error Response:', {
//         status: error.response.status,
//         data: error.response.data,
//         headers: error.response.headers
//       });
//     }
//     return Promise.reject(error);
//   }
// );