import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to add JWT token
api.interceptors.request.use(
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

// Response interceptor for error handling
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Token expired or invalid
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// Auth endpoints
export const authAPI = {
    register: (data) => api.post('/auth/register', data),
    login: (data) => api.post('/auth/login', data),
    getProfile: () => api.get('/auth/profile'),
};

// Student endpoints
export const studentAPI = {
    getProfile: () => api.get('/student/profile'),
    updateProfile: (data) => api.put('/student/profile', data),
    getAvailability: () => api.get('/student/availability'),
    addAvailability: (data) => api.post('/student/availability', data),
    deleteAvailability: (id) => api.delete(`/student/availability/${id}`),
    browseJobs: (filters) => api.get('/student/jobs', { params: filters }),
    applyToJob: (job_id) => api.post('/student/applications', { job_id }),
    getMyApplications: () => api.get('/student/applications'),
};

// Employer endpoints
export const employerAPI = {
    getProfile: () => api.get('/employer/profile'),
    updateProfile: (data) => api.put('/employer/profile', data),
    postJob: (data) => api.post('/employer/jobs', data),
    getMyJobs: () => api.get('/employer/jobs'),
    getJobApplicants: (jobId) => api.get(`/employer/jobs/${jobId}/applicants`),
    updateApplicationStatus: (applicationId, job_id, status) =>
        api.put(`/employer/applications/${applicationId}`, { job_id, status }),
    closeJob: (jobId) => api.post(`/employer/jobs/${jobId}/close`),
};

// Admin endpoints
export const adminAPI = {
    getAllUsers: () => api.get('/admin/users'),
    toggleUserStatus: (userId, is_active) =>
        api.put(`/admin/users/${userId}/status`, { is_active }),
    getAllJobs: () => api.get('/admin/jobs'),
    getAllApplications: () => api.get('/admin/applications'),
    markJobCompleted: (jobId) => api.post(`/admin/jobs/${jobId}/complete`),
};

export default api;
