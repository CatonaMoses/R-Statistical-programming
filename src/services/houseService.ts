// src/services/houseService.ts
import axios from "axios";

const BASE_URL = "https://ensuloschoolbackend.onrender.com/api/houses";

// ✅ Get all house allocations
export const getHouses = async () => {
  const response = await axios.get(BASE_URL);
  return response.data; // array of allocations
};

// ✅ Get all students in a specific house
export const getByHouseName = async (houseName: string) => {
  const response = await axios.get(`${BASE_URL}/by-name/${houseName}`);
  return response.data;
};

// ✅ Get house allocation by admission number
export const getByAdmissionNumber = async (admissionNumber: string) => {
  const response = await axios.get(`${BASE_URL}/by-admission/${admissionNumber}`);
  return response.data;
};

// ✅ Assign a student to a house
export const assignHouse = async (studentId: string, houseName: string) => {
  const response = await axios.post(BASE_URL, { studentId, houseName });
  return response.data;
};

// ✅ Transfer student to another house
export const transferHouse = async (admissionNumber: string, newHouse: string) => {
  const response = await axios.put(`${BASE_URL}/transfer/${admissionNumber}`, null, {
    params: { newHouse },
  });
  return response.data;
};

// ✅ Update an existing house allocation
export const updateHouse = async (id: string, updatedHouse: any) => {
  const response = await axios.put(`${BASE_URL}/${id}`, updatedHouse);
  return response.data;
};

// ✅ Delete a house allocation by ID
export const deleteHouse = async (id: string) => {
  await axios.delete(`${BASE_URL}/${id}`);
};

// ✅ Delete a house allocation by admission number
export const deleteByAdmissionNumber = async (admissionNumber: string) => {
  await axios.delete(`${BASE_URL}/by-admission/${admissionNumber}`);
};
