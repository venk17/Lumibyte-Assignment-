import axios from 'axios';

const API_BASE_URL = 'https://lumibyte-assignment-qxkr.onrender.com/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    console.error('API Error:', error);
    
    if (error.response) {
      // Server responded with error status
      return Promise.reject(error.response.data);
    } else if (error.request) {
      // Request was made but no response received
      return Promise.reject({
        success: false,
        error: 'Network error. Please check if the backend server is running.'
      });
    } else {
      // Something else happened
      return Promise.reject({
        success: false,
        error: 'An unexpected error occurred'
      });
    }
  }
);

export default {
  // Get all sessions
  getSessions: () => api.get('/sessions'),
  
  // Create new chat session
  createNewChat: () => api.get('/new-chat'),
  
  // Get session history
  getSessionHistory: (sessionId) => api.get(`/session/${sessionId}`),
  
  // Send message and get response
  sendMessage: (sessionId, message) => 
    api.post(`/chat/${sessionId}`, { message }),
  
  // Update message feedback
  updateFeedback: (messageId, feedback) =>
    api.post(`/feedback/${messageId}`, { feedback }),
  
  // Health check
  healthCheck: () => api.get('/health'),
};