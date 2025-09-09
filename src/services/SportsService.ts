// src/services/SportsService.js
import axios from "axios";

// API base URL
const API_BASE = "https://ensuloschoolbackend.onrender.com/api/sports";

// Cloudinary configuration
const CLOUDINARY_UPLOAD_PRESET = "news-image";
const CLOUDINARY_CLOUD_NAME = "ddver1mw9";
const CLOUDINARY_URL = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`;

const SportsService = {
  // Get all sports
  getAll: () => axios.get(API_BASE),

  // Get a single sport by ID
  getById: (id) => axios.get(`${API_BASE}/${id}`),

  // Upload image to Cloudinary
  uploadImage: async (file) => {
    if (!file) return "";
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

    try {
      const res = await axios.post(CLOUDINARY_URL, formData);
      return res.data.secure_url; // Return uploaded image URL
    } catch (error) {
      console.error("Cloudinary upload failed:", error);
      return "";
    }
  },

  // Create a new sport
  create: async (name, description, file) => {
    const imageUrl = await SportsService.uploadImage(file); // Upload local file
    return axios.post(
      `${API_BASE}?name=${encodeURIComponent(name)}&description=${encodeURIComponent(description)}`,
      { image: imageUrl },
      { headers: { "Content-Type": "application/json" } }
    );
  },

  // Update an existing sport
  update: async (id, name, description, file) => {
    const imageUrl = await SportsService.uploadImage(file); // Upload new file if provided
    return axios.put(
      `${API_BASE}/${id}?name=${encodeURIComponent(name)}&description=${encodeURIComponent(description)}`,
      { image: imageUrl },
      { headers: { "Content-Type": "application/json" } }
    );
  },

  // Delete a sport
  delete: (id) => axios.delete(`${API_BASE}/${id}`),
};

export default SportsService;
