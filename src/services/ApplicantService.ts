import axios from "axios";

const API_BASE = "https://ensuloschoolbackend.onrender.com/api/applicants";

// Get applicants by role
export const getApplicantsByRole = async (role) => {
  try {
    const res = await axios.get(`${API_BASE}/role/${role}`);
    return res.data || [];
  } catch (err) {
    console.error("Error fetching applicants by role:", err);
    return [];
  }
};

// Approve applicant for interview
export const approveApplicant = async (id) => {
  try {
    const res = await axios.put(`${API_BASE}/${id}/approve-for-interview`);
    return res.data;
  } catch (err) {
    console.error("Error approving applicant:", err);
    throw err;
  }
};

// Delete applicant
export const deleteApplicant = async (id) => {
  try {
    await axios.delete(`${API_BASE}/${id}`);
    return true;
  } catch (err) {
    console.error("Error deleting applicant:", err);
    throw err;
  }
};

// Add applicant to staff
export const addApplicantToStaff = async (id) => {
  try {
    const res = await axios.post(`${API_BASE}/${id}/to-staff`);
    return res.data;
  } catch (err) {
    console.error("Error adding applicant to staff:", err);
    throw err;
  }
};

// Create new applicant (status: pending)
export const createApplicant = async (payload) => {
  try {
    const res = await axios.post(API_BASE, { ...payload, status: "Pending" });
    return res.data;
  } catch (err) {
    console.error("Error creating applicant:", err);
    throw err;
  }
};

// Update applicant
export const updateApplicant = async (id, payload) => {
  try {
    const res = await axios.put(`${API_BASE}/${id}`, payload);
    return res.data;
  } catch (err) {
    console.error("Error updating applicant:", err);
    throw err;
  }
};
