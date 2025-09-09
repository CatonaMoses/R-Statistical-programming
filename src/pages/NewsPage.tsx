import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Newspaper } from "lucide-react";
import { NewsService, NewsItem } from "@/services/NewsService";

const CLOUDINARY_UPLOAD_PRESET = "news-image"; // your preset
const CLOUDINARY_CLOUD_NAME = "ddver1mw9"; // your cloud name

const NewsPage = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [deleteLoadingId, setDeleteLoadingId] = useState<string | null>(null);

  // Form states
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Fetch news
  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      const data = await NewsService.getAll();
      setNews(data);
      setLoading(false);
    };
    fetchNews();
  }, []);

  // Upload image to Cloudinary
  const uploadToCloudinary = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
      { method: "POST", body: formData }
    );
    const data = await res.json();
    return data.secure_url;
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitLoading(true);

    try {
      let imageUrl = "";
      if (file) {
        imageUrl = await uploadToCloudinary(file);
      } else if (editingId) {
        const existing = news.find((n) => n.id === editingId);
        imageUrl = existing?.imageUrl || "";
      } else {
        alert("Please select an image");
        setSubmitLoading(false);
        return;
      }

      if (editingId) {
        // Update existing news
        const updatedItem = await NewsService.update(editingId, { title, date, description, imageUrl });
        setNews(news.map((item) => (item.id === editingId ? updatedItem : item)));
      } else {
        // Add new news
        const newItem = await NewsService.create({ title, date, description, imageUrl });
        setNews([newItem, ...news]);
      }

      // Reset form
      setTitle("");
      setDate("");
      setDescription("");
      setFile(null);
      setEditingId(null);
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    } finally {
      setSubmitLoading(false);
    }
  };

  // Edit news
// Edit news
const handleEdit = (item: NewsItem) => {
  setEditingId(item.id);
  setTitle(item.title);
  setDate(item.date);
  setDescription(item.description);
  setFile(null); // reset file

  // Auto-scroll to top
  window.scrollTo({ top: 0, behavior: "smooth" });
};


  // Delete news
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this news?")) return;

    setDeleteLoadingId(id);
    try {
      const success = await NewsService.delete(id);
      if (success) setNews(news.filter((item) => item.id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete!");
    } finally {
      setDeleteLoadingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Hero */}
      <div className="flex items-center space-x-4 mb-8">
        <Newspaper size={40} />
        <h1 className="text-3xl font-bold">News & Events</h1>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-xl font-semibold mb-4">
          {editingId ? "Edit Event" : "Add New Event"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="p-2 border rounded"
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            className="p-2 border rounded"
          />
          <input
            type="file"
            accept="image/*"
            onChange={(e) => e.target.files && setFile(e.target.files[0])}
            className="col-span-1 md:col-span-2"
          />
          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            className="p-2 border rounded col-span-1 md:col-span-2"
          />
        </div>
        <button
          type="submit"
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
          disabled={submitLoading}
        >
          {submitLoading ? (editingId ? "Updating..." : "Adding...") : editingId ? "Update News" : "Add News"}
        </button>
      </form>

      {/* News cards */}
      {loading ? (
        <p className="text-gray-500">Loading news...</p>
      ) : news.length === 0 ? (
        <p className="text-gray-500">No news available.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {news.map((item) => (
            <Card key={item.id} className="hover:shadow-lg transition-shadow">
              {item.imageUrl && (
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-40 object-cover rounded-t-lg"
                />
              )}
              <CardHeader>
                <CardTitle>{item.title}</CardTitle>
                <p className="text-sm text-gray-400">
                  {new Date(item.date).toLocaleDateString()}
                </p>
              </CardHeader>
              <CardContent>
                <p>{item.description}</p>
                <div className="mt-2 flex space-x-2">
                  <button
                    onClick={() => handleEdit(item)}
                    className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    disabled={deleteLoadingId === item.id}
                    className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700 disabled:opacity-50"
                  >
                    {deleteLoadingId === item.id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default NewsPage;
