import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// API Services
export const authService = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  signup: (data) => api.post('/auth/signup', data),
  demo: (role) => api.post('/auth/demo', { role }),
  me: () => api.get('/auth/me'),
  logout: () => localStorage.removeItem('authToken'),
};

export const agentsService = {
  getAll: () => api.get('/agents'),
  getById: (id) => api.get(`/agents/${id}`),
  create: (data) => api.post('/agents', data),
  update: (id, data) => api.put(`/agents/${id}`, data),
  delete: (id) => api.delete(`/agents/${id}`),
  getStats: (id) => api.get(`/agents/${id}/stats`),
};

export const leadsService = {
  getAll: (_organizationId, status) => api.get(`/leads${status ? `?status=${status}` : ''}`),
  getById: (id) => api.get(`/leads/${id}`),
  create: (data) => api.post('/leads', data),
  update: (id, data) => api.put(`/leads/${id}`, data),
  delete: (id) => api.delete(`/leads/${id}`),
};

export const ticketsService = {
  getAll: (_organizationId, status) => api.get(`/tickets${status ? `?status=${status}` : ''}`),
  getById: (id) => api.get(`/tickets/${id}`),
  create: (data) => api.post('/tickets', data),
  update: (id, data) => api.put(`/tickets/${id}`, data),
  delete: (id) => api.delete(`/tickets/${id}`),
  assignToAgent: (ticketId, agentId) => api.post(`/tickets/${ticketId}/assign/${agentId}`),
};

export const agentWorkspaceService = {
  getQueue: () => api.get('/agent-workspace/queue'),
  getCommunicated: () => api.get('/agent-workspace/communicated'),
  submitLead: (id, data) => api.post(`/agent-workspace/leads/${id}/submit`, data),
};

export const analyticsService = {
  getDashboard: (organizationId) => api.get(`/analytics/dashboard${organizationId ? `?org=${organizationId}` : ''}`),
  getAgentStats: (agentId) => api.get(`/analytics/agent/${agentId}`),
  exportReport: (data) => api.post('/analytics/export', data),
};

export const billingService = {
  getPlans: () => api.get('/billing/plans'),
  getSubscription: () => api.get('/billing/subscription'),
  subscribe: (data) => api.post('/billing/subscribe', data),
  updateSubscription: (id, data) => api.put(`/billing/subscription/${id}`, data),
  cancelSubscription: (id) => api.delete(`/billing/subscription/${id}`),
};

export const trackingService = {
  getCampaigns: () => api.get('/tracking/campaigns'),
  createCampaign: (data) => api.post('/tracking/campaigns', data),
  getSmartLinks: () => api.get('/tracking/smart-links'),
  createSmartLink: (data) => api.post('/tracking/smart-links', data),
  getAnalytics: () => api.get('/tracking/analytics'),
  getPixels: () => api.get('/tracking/pixels'),
  createPixel: (data) => api.post('/tracking/pixels', data),
  getQrCodes: () => api.get('/tracking/qr-codes'),
  createQrCode: (data) => api.post('/tracking/qr-codes', data),
};

export const publicLeadService = {
  create: (data) => api.post('/public/leads', data),
};

export const auditService = {
  getAll: () => api.get('/audit-logs'),
  create: (data) => api.post('/audit-logs', data),
};

export default api;
