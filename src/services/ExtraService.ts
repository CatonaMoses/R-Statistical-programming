// src/services/SportsService.js
import axios from "axios";

const API_BASE = "https://ensuloschoolbackend.onrender.com/api/sports";

const SportsService = {
  // Get all sports
  getAll: () => axios.get(API_BASE),

  // Get a single sport by ID
  getById: (id) => axios.get(`${API_BASE}/${id}`),

  // Create a new sport
  create: (name, description, body) =>
    axios.post(`${API_BASE}?name=${encodeURIComponent(name)}&description=${encodeURIComponent(description)}`, body, {
      headers: {
        "Content-Type": "application/json",
      },
    }),

  // Update an existing sport
  update: (id, name, description, body) =>
    axios.put(`${API_BASE}/${id}?name=${encodeURIComponent(name)}&description=${encodeURIComponent(description)}`, body, {
      headers: {
        "Content-Type": "application/json",
      },
    }),

  // Delete a sport
  delete: (id) => axios.delete(`${API_BASE}/${id}`),
};

export default SportsService;
