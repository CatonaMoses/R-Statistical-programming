// src/pages/Gallery.jsx
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import GalleryService from "@/services/GalleryService";
import axios from "axios";
import { Trash2 } from "lucide-react";

const CLOUDINARY_UPLOAD_PRESET = "news-image"; // ✅ your preset
const CLOUDINARY_CLOUD_NAME = "ddver1mw9"; // ✅ your cloud name

export default function Gallery() {
  const [items, setItems] = useState([]);
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  // ✅ Fetch gallery items on mount
  useEffect(() => {
    loadGallery();
  }, []);

  const loadGallery = async () => {
    try {
      const res = await GalleryService.getAll();
      setItems(res.data);
    } catch (err) {
      console.error("Failed to fetch gallery:", err);
    }
  };

  // ✅ Upload file to Cloudinary
  const uploadToCloudinary = async (file) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

    const res = await axios.post(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
      formData
    );

    return res.data.secure_url;
  };

  // ✅ Add new image
  const handleAdd = async (e) => {
    e.preventDefault();
    if (!title || !file) return;

    try {
      setLoading(true);
      const imageUrl = await uploadToCloudinary(file);
      await GalleryService.create(title, imageUrl);
      await loadGallery();
      setTitle("");
      setFile(null);
      e.target.reset();
    } catch (err) {
      console.error("Failed to add image:", err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Delete image
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this image?")) return;
    try {
      await GalleryService.delete(id);
      await loadGallery();
    } catch (err) {
      console.error("Failed to delete image:", err);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="p-6"
    >
      <h1 className="text-2xl font-bold text-blue-700 mb-4">Gallery</h1>
      <p className="text-gray-600">Here you can upload and manage images.</p>

      {/* ✅ Add new gallery form */}
      <form onSubmit={handleAdd} className="flex gap-2 mb-6 items-center">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="border rounded p-2 w-40"
        />
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files[0])}
          required
          className="border rounded p-2 flex-1"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          {loading ? "Uploading..." : "Add"}
        </button>
      </form>

      {/* ✅ Display images */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
        {items.length > 0 ? (
          items.map((item) => (
            <div
              key={item.id}
              className="rounded-xl shadow-md overflow-hidden bg-gray-100 relative group"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-40 object-cover"
              />
              <div className="p-2 text-center font-medium text-gray-700">
                {item.title}
              </div>

              {/* ✅ Delete button (visible on hover) */}
              <button
                onClick={() => handleDelete(item.id)}
                className="absolute top-2 right-2 bg-red-600 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))
        ) : (
          <p className="col-span-full text-gray-500 text-center">
            No images found.
          </p>
        )}
      </div>
    </motion.div>
  );
}
