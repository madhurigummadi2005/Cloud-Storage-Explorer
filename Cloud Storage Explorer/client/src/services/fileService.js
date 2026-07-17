import api from './api';

export const uploadFiles = (formData, onUploadProgress) =>
  api.post('/files', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress,
  });

export const getFiles = (params) => api.get('/files', { params });
export const getFile = (id) => api.get(`/files/${id}`);
export const downloadFile = (id) => api.get(`/files/download/${id}`);
export const deleteFile = (id) => api.delete(`/files/${id}`);
export const getStats = () => api.get('/files/stats');
