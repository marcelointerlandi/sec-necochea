import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

api.interceptors.request.use(config => {
  const token = localStorage.getItem('sec_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('sec_token');
      if (window.location.pathname.startsWith('/admin') && window.location.pathname !== '/admin/login') {
        window.location.href = '/admin/login';
      }
    }
    return Promise.reject(err);
  }
);

export const authService = {
  login: (data) => api.post('/auth/login', data).then(r => r.data),
  me: () => api.get('/auth/me').then(r => r.data),
};

export const actividadesService = {
  getAll: () => api.get('/actividades').then(r => r.data),
  getOne: (id) => api.get(`/actividades/${id}`).then(r => r.data),
  create: (formData) => api.post('/actividades', formData, { headers: { 'Content-Type': 'multipart/form-data' } }).then(r => r.data),
  update: (id, formData) => api.put(`/actividades/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } }).then(r => r.data),
  remove: (id) => api.delete(`/actividades/${id}`).then(r => r.data),
};

export const profesionalesService = {
  getAll: (params) => api.get('/profesionales', { params }).then(r => r.data),
  getOne: (id) => api.get(`/profesionales/${id}`).then(r => r.data),
  create: (formData) => api.post('/profesionales', formData, { headers: { 'Content-Type': 'multipart/form-data' } }).then(r => r.data),
  update: (id, formData) => api.put(`/profesionales/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } }).then(r => r.data),
  remove: (id) => api.delete(`/profesionales/${id}`).then(r => r.data),
};

export const especialidadesService = {
  getAll: () => api.get('/especialidades').then(r => r.data),
  create: (data) => api.post('/especialidades', data).then(r => r.data),
  update: (id, data) => api.put(`/especialidades/${id}`, data).then(r => r.data),
  remove: (id) => api.delete(`/especialidades/${id}`).then(r => r.data),
};

export const practicasService = {
  getAll: (params) => api.get('/practicas', { params }).then(r => r.data),
  create: (data) => api.post('/practicas', data).then(r => r.data),
  update: (id, data) => api.put(`/practicas/${id}`, data).then(r => r.data),
  remove: (id) => api.delete(`/practicas/${id}`).then(r => r.data),
};

export const clinicasService = {
  getAll: () => api.get('/clinicas').then(r => r.data),
  update: (id, data) => api.put(`/clinicas/${id}`, data).then(r => r.data),
};

export const beneficiosService = {
  getAll: (params) => api.get('/beneficios', { params }).then(r => r.data),
  create: (data) => api.post('/beneficios', data).then(r => r.data),
  update: (id, data) => api.put(`/beneficios/${id}`, data).then(r => r.data),
  remove: (id) => api.delete(`/beneficios/${id}`).then(r => r.data),
};

export const galeriaService = {
  getAll: () => api.get('/galeria').then(r => r.data),
  create: (formData) => api.post('/galeria', formData, { headers: { 'Content-Type': 'multipart/form-data' } }).then(r => r.data),
  update: (id, formData) => api.put(`/galeria/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } }).then(r => r.data),
  remove: (id) => api.delete(`/galeria/${id}`).then(r => r.data),
};

export default api;
