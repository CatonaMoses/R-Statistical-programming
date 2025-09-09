import axios from "axios";

const API_BASE = "https://ensuloschoolbackend.onrender.com/api/tenders";

const TenderService = {
  // Get all tenders
  getAll: () => axios.get(API_BASE),

  // Get tender by ID
  getById: (id) => axios.get(`${API_BASE}/${id}`),

  // Create new tender
  create: (tenderData) => axios.post(API_BASE, tenderData),

  // Update tender by ID
  update: (id, tenderData) => axios.put(`${API_BASE}/${id}`, tenderData),

  // Delete tender by ID
  delete: (id) => axios.delete(`${API_BASE}/${id}`),
};

export default TenderService;
