// src/services/studentService.ts
import axios from "axios";

const BASE_URL = "https://ensuloschoolbackend.onrender.com/api/enrollments";

// Fetch all students
export const getStudents = async () => {
  const response = await axios.get(BASE_URL);
  return response.data; // backend returns a list of students
};

// Get a single student by ID
export const getStudentById = async (id: string) => {
  const response = await axios.get(`${BASE_URL}/${id}`);
  return response.data; // backend returns a single student object
};

// Create a new student
export const createStudent = async (studentData: any) => {
  const response = await axios.post(BASE_URL, studentData, {
    headers: { "Content-Type": "application/json" },
  });
  return response.data; 
  // { message, admissionNumber, id, house } OR { message: "Student already exists" }
};

// Update a student
export const updateStudent = async (id: string, studentData: any) => {
  const response = await axios.put(`${BASE_URL}/${id}`, studentData, {
    headers: { "Content-Type": "application/json" },
  });
  return response.data; // updated student object
};

// Delete a student
export const deleteStudent = async (id: string) => {
  const response = await axios.delete(`${BASE_URL}/${id}`);
  return response.data; // { message: "Student deleted successfully" }
};

// Update student status dynamically
// Update student status dynamically
export const updateStudentStatus = async (
  id: string,
  status: "Active" | "Inactive" | "Pending"
) => {
  try {
    const response = await axios.put(
      `${BASE_URL}/${id}/status/${status}`
    );
    return response.data; // updated student object
  } catch (error) {
    console.error("Failed to update student status:", error);
    throw error;
  }
};
