// src/services/FeeService.js
import axios from "axios";

const API_BASE = "https://ensuloschoolbackend.onrender.com/api/feestructures";

const FeeService = {
  getAll: () => axios.get(`${API_BASE}`),
  getById: (id) => axios.get(`${API_BASE}/${id}`),
  create: (fee) => axios.post(`${API_BASE}`, fee),
  update: (id, fee) => axios.put(`${API_BASE}/${id}`, fee),
  delete: (id) => axios.delete(`${API_BASE}/${id}`),
  uploadFile: (id, file) =>
    axios.post(`${API_BASE}/${id}/upload`, { file }),
};

export default FeeService;
