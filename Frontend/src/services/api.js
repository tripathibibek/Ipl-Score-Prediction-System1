import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000'; // Your Flask/FastAPI backend URL

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const cricketAPI = {
  // Auth endpoints
  register: (data) => api.post('/api/register', data),
  login: (data) => api.post('/api/login', data),

  // Prediction endpoints
  predictScore: (data) => api.post('/api/predict', data),
  predictWinner: (data) => api.post('/api/predict-winner', data),

  // Match endpoints
  getMatches: () => api.get('/api/matches'),
  getMatchDetails: (matchId) => api.get(`/api/matches/${matchId}`),
  addMatch: (data) => api.post('/api/matches', data),
  deleteMatch: (id) => api.delete(`/api/matches/${id}`),

  // Team endpoints
  getTeams: () => api.get('/api/teams'),
  getTeamStats: (teamId) => api.get(`/api/teams/${teamId}/stats`),
  addTeam: (data) => api.post('/api/teams', data),
  deleteTeam: (id) => api.delete(`/api/teams/${id}`),


  // Admin User Management
  getUsers: () => api.get('/api/admin/users'),
  deleteUser: (id) => api.delete(`/api/admin/users/${id}`),

  // Analytics endpoints
  getSeasonStats: (season) => api.get(`/api/analytics/season/${season}`),
  getVenueStats: (venue) => api.get(`/api/analytics/venue/${venue}`),

  // History and Stats endpoints
  getPredictionHistory: (userId) => api.get('/api/predictions/history', { params: { userId } }),
  savePrediction: (data) => api.post('/api/predictions/save', data),
  getDashboardStats: (userId) => api.get('/api/dashboard/stats', { params: { userId } }),
  getAdminStats: () => api.get('/api/admin/stats'),
};

export default cricketAPI;