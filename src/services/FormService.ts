// src/services/FormService.js
import axios from "axios";

const API_BASE = "https://ensuloschoolbackend.onrender.com/api/admin/forms";

const FormService = {
  // Create a new form
  create: async (data) => {
    return axios.post(API_BASE, data);
  },

  // Get all forms
  getAll: async () => {
    return axios.get(API_BASE);
  },

  // Get form by ID
  getById: async (id) => {
    return axios.get(`${API_BASE}/${id}`);
  },

  // Update form
  update: async (id, data) => {
    return axios.put(`${API_BASE}/${id}`, data);
  },

  // Delete form
  delete: async (id) => {
    return axios.delete(`${API_BASE}/${id}`);
  },
};

export default FormService;
