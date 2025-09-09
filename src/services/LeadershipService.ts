// src/services/LeadershipService.js
import axios from "axios";

const API_BASE = "https://ensuloschoolbackend.onrender.com/api/jobs";

const LeadershipService = {
  // Create a new leadership job
  create: async (jobData) => {
    return axios.post(API_BASE, jobData);
  },

  // Get all jobs
  getAll: async () => {
    return axios.get(API_BASE);
  },

  // Get job by ID
  getById: async (id) => {
    return axios.get(`${API_BASE}/${id}`);
  },

  // Update job
  update: async (id, jobData) => {
    return axios.put(`${API_BASE}/${id}`, jobData);
  },

  // Delete job
  delete: async (id) => {
    return axios.delete(`${API_BASE}/${id}`);
  },

  // Get jobs by role (Leadership, Teaching, Support)
  getByRole: async (role) => {
    return axios.get(`${API_BASE}/role/${role}`);
  },

  // Like a job
  like: async (id) => {
    return axios.post(`${API_BASE}/${id}/like`);
  },

  // Share a job
  share: async (id) => {
    return axios.post(`${API_BASE}/${id}/share`);
  },

  // Search jobs
  search: async (query) => {
    return axios.get(`${API_BASE}/search`, { params: { q: query } });
  },
};

export default LeadershipService;
