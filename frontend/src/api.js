import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:3000',
});

export const getDashboard = () => API.get('/dashboard');
export const updateState = (id, data) =>
  API.put(`/workitem/${id}/state`, data);