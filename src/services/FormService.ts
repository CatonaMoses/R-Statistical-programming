// src/services/FormService.js
import axios from "axios";

const ADMIN_API_BASE = "https://ensuloschoolbackend.onrender.com/api/admin/forms";
const FORMS_API_BASE = "https://ensuloschoolbackend.onrender.com/api/forms";

const FormService = {
  // ----------------- ADMIN FORMS -----------------
  // Create a new form
  create: async (data) => {
    return axios.post(ADMIN_API_BASE, data);
  },

  // Get all forms
  getAll: async () => {
    return axios.get(ADMIN_API_BASE);
  },

  // Get form by ID
  getById: async (id) => {
    return axios.get(`${ADMIN_API_BASE}/${id}`);
  },

  // Update form
  update: async (id, data) => {
    return axios.put(`${ADMIN_API_BASE}/${id}`, data);
  },

  // Delete form
  delete: async (id) => {
    return axios.delete(`${ADMIN_API_BASE}/${id}`);
  },

  // ----------------- FORM RESPONSES -----------------
  // Get responses for a specific form
  getResponses: async (formId) => {
    return axios.get(`${FORMS_API_BASE}/${formId}/responses`);
  },
};

export default FormService;
