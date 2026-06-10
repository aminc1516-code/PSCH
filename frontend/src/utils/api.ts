import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { useAuthStore } from '../store';

const api = axios.create({
  baseURL: '/api',
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
});

// Request interceptor - attach token
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = useAuthStore.getState().accessToken;
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - refresh token on 401
api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      const refreshToken = useAuthStore.getState().refreshToken;

      if (refreshToken) {
        try {
          const { data } = await axios.post('/api/auth/refresh', { refreshToken });
          const { setAuth, user } = useAuthStore.getState();
          setAuth(user!, data.accessToken, refreshToken);

          if (originalRequest.headers) {
            originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
          }
          return api(originalRequest);
        } catch {
          useAuthStore.getState().clearAuth();
          window.location.href = '/login';
        }
      } else {
        useAuthStore.getState().clearAuth();
      }
    }
    return Promise.reject(error);
  }
);

// ─── API Functions ───────────────────────────────────────────────

// Auth
export const authApi = {
  login: (username: string, password: string) =>
    api.post('/auth/login', { username, password }),
  register: (data: Record<string, string>) =>
    api.post('/auth/register', data),
  me: () => api.get('/auth/me'),
  updateProfile: (data: Record<string, string>) =>
    api.patch('/auth/me', data),
  refresh: (refreshToken: string) =>
    api.post('/auth/refresh', { refreshToken }),
};

// Patients
export const patientApi = {
  list: (params?: Record<string, string | number>) =>
    api.get('/patients', { params }),
  get: (id: string) => api.get(`/patients/${id}`),
  create: (data: Record<string, unknown>) => api.post('/patients', data),
  update: (id: string, data: Record<string, unknown>) => api.patch(`/patients/${id}`, data),
  delete: (id: string) => api.delete(`/patients/${id}`),
  summary: (id: string) => api.get(`/patients/${id}/summary`),
};

// Assessments
export const assessmentApi = {
  list: (params?: Record<string, string | number>) =>
    api.get('/assessments', { params }),
  get: (id: string) => api.get(`/assessments/${id}`),
  create: (data: Record<string, unknown>) => api.post('/assessments', data),
  update: (id: string, data: Record<string, unknown>) => api.patch(`/assessments/${id}`, data),
  delete: (id: string) => api.delete(`/assessments/${id}`),
  runEngine: (id: string) => api.post(`/assessments/${id}/run-engine`),
  confirmDiagnosis: (id: string, data: Record<string, unknown>) =>
    api.post(`/assessments/${id}/confirm-diagnosis`, data),
  progress: (patientId: string) =>
    api.get(`/assessments/patient/${patientId}/progress`),
};

// Diagnostics
export const diagnosticApi = {
  runRaw: (symptoms: Record<string, { present: boolean; severity: number }>) =>
    api.post('/diagnostics/run', { symptoms }),
  icd11: () => api.get('/diagnostics/icd11'),
  getCode: (code: string) => api.get(`/diagnostics/icd11/${code}`),
};

// Reports
export const reportApi = {
  downloadPdf: (assessmentId: string) =>
    api.get(`/reports/assessment/${assessmentId}/pdf`, { responseType: 'blob' }),
};

export default api;
