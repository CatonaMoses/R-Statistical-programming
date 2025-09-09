// src/services/GalleryService.js
import axios from "axios";

const API_BASE = "https://ensuloschoolbackend.onrender.com/api/gallery";

const GalleryService = {
  // ✅ Get all gallery images
  getAll: async () => {
    return await axios.get(API_BASE);
  },

  // ✅ Add new gallery image
  create: async (title, imageUrl) => {
    return await axios.post(`${API_BASE}?title=${encodeURIComponent(title)}`, {
      image: imageUrl,
    });
  },

  // ✅ Delete image by id
  delete: async (id) => {
    return await axios.delete(`${API_BASE}/${id}`);
  },
};

export default GalleryService;
