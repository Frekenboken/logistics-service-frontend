// api/applications.js
import api from './auth'  // общий axios с интерцепторами и токеном

export const applicationsAPI = {
  getApplications: () => api.get('/applications'),          // список водителей
  getApplication: (id) => api.get(`/applications/${id}`),  // один водитель
  createApplication: (data) => api.post('/applications', data),
  updateApplication: (id, data) => api.put(`/applications/${id}`, data),
  deleteApplication: (id) => api.delete(`/applications/${id}`),
}
