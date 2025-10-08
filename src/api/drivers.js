// api/drivers.js
import api from './auth'  // общий axios с интерцепторами и токеном

export const driversAPI = {
  getDrivers: () => api.get('/drivers'),          // список водителей
  getDriver: (id) => api.get(`/drivers/${id}`),  // один водитель
  createDriver: (data) => api.post('/drivers', data),
  updateDriver: (id, data) => api.put(`/drivers/${id}`, data),
  deleteDriver: (id) => api.delete(`/drivers/${id}`),
}
