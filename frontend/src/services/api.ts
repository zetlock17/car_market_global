import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://localhost:8000', // Your backend URL
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to include the token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      // Ensure the header is set correctly for all requests needing auth
      config.headers.Authorization = `Bearer ${token}`;
      // If sending FormData, Content-Type might need to be multipart/form-data
      // Axios usually handles this automatically when data is FormData,
      // but remove the default 'application/json' if it causes issues.
      if (config.data instanceof FormData) {
        delete config.headers['Content-Type'];
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default apiClient;
