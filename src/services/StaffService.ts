import axios from "axios";

const API_URL = "https://ensuloschoolbackend.onrender.com/api/staff";

export const StaffService = {
  // Get staff by role
  getStaffByRole: async (role) => {
    const response = await axios.get(`${API_URL}/role/${role}`);
    return response.data;
  },

  // Get all staff
  getAllStaff: async () => {
    const response = await axios.get(API_URL);
    return response.data;
  },

  // Get staff by ID
  getStaffById: async (id) => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  },

  // Add new staff
  addStaff: async (staffData) => {
    const response = await axios.post(API_URL, staffData);
    return response.data;
  },

  // Update staff
  updateStaff: async (id, staffData) => {
    const response = await axios.put(`${API_URL}/${id}`, staffData);
    return response.data;
  },

  // Delete staff
  deleteStaff: async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
  },
};
