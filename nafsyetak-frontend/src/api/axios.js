import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
const BACKEND_URL = API_URL.replace(/\/api\/?$/, '');

export const resolveMediaUrl = (value, fallback = '') => {
    if (!value) return fallback;
    if (/^(https?:|data:|blob:)/i.test(value)) return value;
    if (!value.startsWith('/api/') && !value.startsWith('/uploads/')) return value;
    return `${BACKEND_URL}${value}`;
};

const axiosInstance = axios.create({
    baseURL: API_URL,
    // Do NOT set a default Content-Type here.
    // axios sets 'application/json' automatically for JSON bodies,
    // and lets 'multipart/form-data' (with boundary) be set correctly for file uploads.
});

// Request interceptor - add auth token
axiosInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor - handle errors
axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Unauthorized - clear token and redirect to login
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;
