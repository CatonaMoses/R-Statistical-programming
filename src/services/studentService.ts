// src/services/studentService.ts
import axios from "axios";

const BASE_URL = "https://ensuloschoolbackend.onrender.com/api/enrollments";

// Fetch all students
export const getStudents = async () => {
  const response = await axios.get(BASE_URL);
  return response.data.data;
};

// Get a single student by ID
export const getStudentById = async (id: string) => {
  const response = await axios.get(`${BASE_URL}/${id}`);
  return response.data.data;
};

// Create a new student
export const createStudent = async (studentData: any) => {
  const response = await axios.post(BASE_URL, studentData, {
    headers: { "Content-Type": "application/json" },
  });
  return response.data.data;
};

// Update a student
export const updateStudent = async (id: string, studentData: any) => {
  const response = await axios.put(`${BASE_URL}/${id}`, studentData, {
    headers: { "Content-Type": "application/json" },
  });
  return response.data.data;
};

// Delete a student
export const deleteStudent = async (id: string) => {
  const response = await axios.delete(`${BASE_URL}/${id}`);
  return response.data;
};

// Update student status dynamically
export const updateStudentStatus = async (id: string, status: "Active" | "Inactive" | "Pending") => {
  const response = await axios.patch(`${BASE_URL}/${id}/status?status=${status}`);
  return response.data.data; // returns the updated student object
};
