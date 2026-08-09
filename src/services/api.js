import axios from 'axios';

// Configuration de base d'Axios
const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  }
});

// Ajouter automatiquement le token à chaque requête
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ── AUTHENTIFICATION ─────────────────────────────────────────
export const authService = {
  register: (data) => api.post('/register', data),
  login:    (data) => api.post('/login', data),
  logout:   ()     => api.post('/logout'),
  me:       ()     => api.get('/me'),
};

// ── COURS ────────────────────────────────────────────────────
export const coursService = {
  getAll:  ()   => api.get('/cours'),
  getById: (id) => api.get(`/cours/${id}`),
};

// ── FAVORIS ──────────────────────────────────────────────────
export const favoriService = {
  getAll: ()   => api.get('/favoris'),
  add:    (id) => api.post(`/favoris/${id}`),
  remove: (id) => api.delete(`/favoris/${id}`),
};

// ── CHATBOT ──────────────────────────────────────────────────
export const chatbotService = {
  sendMessage: (data) => api.post('/chatbot/message', data),
};

// ── HISTORIQUE ───────────────────────────────────────────────
export const historiqueService = {
  getAll:    ()        => api.get('/conversations'),
  getById:   (id)      => api.get(`/conversations/${id}`),
  rename:    (id, data)=> api.put(`/conversations/${id}`, data),
  delete:    (id)      => api.delete(`/conversations/${id}`),
};

// ── PROGRAMME ────────────────────────────────────────────────
export const programmeService = {
  getAll:  ()        => api.get('/evenements'),
  create:  (data)    => api.post('/evenements', data),
  update:  (id, data)=> api.put(`/evenements/${id}`, data),
  delete:  (id)      => api.delete(`/evenements/${id}`),
};

export default api;