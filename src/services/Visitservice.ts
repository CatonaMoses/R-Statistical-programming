// src/services/VisitService.js
import axios from "axios";

const API_BASE = "https://ensuloschoolbackend.onrender.com/api/visit-bookings";

const VisitService = {
  // Get all visits
  getAllVisits: async () => {
    try {
      const response = await axios.get(API_BASE);
      return response.data.data || [];
    } catch (error) {
      console.error("Error fetching visits:", error);
      throw new Error(error.response?.data?.message || "Failed to fetch visits");
    }
  },

  // Mark visit as complete
  completeVisit: async (id) => {
    try {
      const response = await axios.put(`${API_BASE}/${id}/complete`);
      return response.data.data;
    } catch (error) {
      console.error("Error completing visit:", error);
      throw new Error(error.response?.data?.message || "Failed to mark visit as complete");
    }
  },

  // Delete a visit
  deleteVisit: async (id) => {
    try {
      const response = await axios.delete(`${API_BASE}/${id}`);
      return response.data.data;
    } catch (error) {
      console.error("Error deleting visit:", error);
      throw new Error(error.response?.data?.message || "Failed to delete visit");
    }
  },
};

export default VisitService;
