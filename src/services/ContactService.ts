// src/services/ContactService.js
import axios from "axios";

const API_BASE = "https://ensuloschoolbackend.onrender.com/api/contact-messages";

const ContactService = {
  // Get all contact messages
  getAll: async () => {
    return axios.get(API_BASE);
  },

  // Get a contact message by ID
  getById: async (id) => {
    return axios.get(`${API_BASE}/${id}`);
  },

  // Delete a contact message
  delete: async (id) => {
    return axios.delete(`${API_BASE}/${id}`);
  },

  // Reply to a contact message
  reply: async (id, replyData) => {
    // Adjust endpoint according to your backend implementation
    return axios.post(`${API_BASE}/${id}/reply`, replyData);
  },
};

export default ContactService;
