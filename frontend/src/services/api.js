import axios from 'axios';

const baseURL = import.meta.env.VITE_API_BASE_URL || '/api';
const api = axios.create({ baseURL, headers: { 'Content-Type': 'application/json' } });

export const quizApi = {
  generate: (payload) => api.post('/quiz/generate', payload).then((r) => r.data.quiz),
  get: (quizId) => api.get(`/quiz/${quizId}`).then((r) => r.data.quiz),
  submit: (quizId, payload) => api.post(`/quiz/${quizId}/submit`, payload).then((r) => r.data.result),
  performance: (params) => api.get('/quiz/performance', { params }).then((r) => r.data.attempts),
};

export default api;
