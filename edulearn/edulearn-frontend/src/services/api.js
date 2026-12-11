import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8089/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor: attach JWT bearer token if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('edulearn_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: handle unauthorized/forbidden
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      // Clear token if expired or unauthorized
      if (localStorage.getItem('edulearn_token')) {
        localStorage.removeItem('edulearn_token');
        localStorage.removeItem('edulearn_user');
      }
    }
    return Promise.reject(error.response?.data || { message: error.message || 'An error occurred' });
  }
);

// Authentication Services
export const authService = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (name, email, password, role) => api.post('/auth/register', { name, email, password, role }),
  logout: () => api.post('/auth/logout'),
  getCurrentUser: () => api.get('/auth/me'),
};

// Course Services
export const courseService = {
  getAll: (params) => api.get('/courses', { params }),
  getById: (id) => api.get(`/courses/${id}`),
  create: (data) => api.post('/courses', data),
  update: (id, data) => api.put(`/courses/${id}`, data),
  delete: (id) => api.delete(`/courses/${id}`),
  togglePublish: (id) => api.patch(`/courses/${id}/publish`),
  getFacultyCourses: () => api.get('/courses/faculty/my'),
};

// Lesson Services
export const lessonService = {
  getByCourse: (courseId) => api.get(`/courses/${courseId}/lessons`),
  create: (courseId, data) => api.post(`/courses/${courseId}/lessons`, data),
  update: (id, data) => api.put(`/lessons/${id}`, data),
  delete: (id) => api.delete(`/lessons/${id}`),
};

// Enrollment Services
export const enrollmentService = {
  enroll: (courseId) => api.post(`/courses/${courseId}/enroll`),
  getMy: () => api.get('/enrollments/my'),
  getStudents: (courseId) => api.get(`/courses/${courseId}/students`),
};

// Progress Services
export const progressService = {
  completeLesson: (courseId, lessonId) => api.post(`/progress/${courseId}/lessons/${lessonId}/complete`),
  getCourseProgress: (courseId) => api.get(`/progress/course/${courseId}`),
  getMyProgress: () => api.get('/progress/my'),
};

// Assignment Services
export const assignmentService = {
  getByCourse: (courseId) => api.get(`/courses/${courseId}/assignments`),
  create: (courseId, data) => api.post(`/courses/${courseId}/assignments`, data),
  submit: (id, data) => api.post(`/assignments/${id}/submissions`, data),
  getSubmissions: (id) => api.get(`/assignments/${id}/submissions`),
  grade: (id, data) => api.patch(`/submissions/${id}/grade`, data),
  getMySubmissions: () => api.get('/assignments/my-submissions'),
};

// Exam Services
export const examService = {
  getByCourse: (courseId) => api.get(`/courses/${courseId}/exams`),
  create: (courseId, data) => api.post(`/courses/${courseId}/exams`, data),
  startAttempt: (id) => api.post(`/exams/${id}/attempts`),
  getAttempt: (id) => api.get(`/attempts/${id}`),
  submitAttempt: (id, data) => api.post(`/attempts/${id}/submit`, data),
  getMyResults: () => api.get('/results/my'),
};

// Certificate Services
export const certificateService = {
  getMyCertificates: () => api.get('/certificates/my'),
  getByAttemptId: (attemptId) => api.get(`/certificates/attempt/${attemptId}`),
  downloadPdf: async (certificateId, filename) => {
    const token = localStorage.getItem('edulearn_token');
    const response = await fetch(`${API_BASE_URL}/certificates/${certificateId}/pdf`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (!response.ok) throw new Error('Failed to download certificate PDF');
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename || `EduLearn-Certificate-${certificateId}.pdf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.URL.revokeObjectURL(url);
  },
};

// Admin Services
export const adminService = {
  getUsers: () => api.get('/admin/users'),
  updateStatus: (id, active) => api.patch(`/admin/users/${id}/status`, { active }),
  updateRole: (id, role) => api.patch(`/admin/users/${id}/role`, { role }),
  getStats: () => api.get('/admin/stats'),
  getAllCourses: () => api.get('/admin/courses'),
};

export default api;
