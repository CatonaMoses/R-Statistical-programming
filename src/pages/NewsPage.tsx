// src/pages/NewsPage.tsx
"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Trash2, Plus, Edit, Loader2 } from "lucide-react";

const API_URL = "https://ensuloschoolbackend.onrender.com/api";

const NewsPage = () => {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [resources, setResources] = useState<any[]>([]);

  const [newBlog, setNewBlog] = useState({ title: "", author: "", message: "" });
  const [profilePic, setProfilePic] = useState<File | null>(null);
  const [thumbnail, setThumbnail] = useState<File | null>(null);
  const [editBlogId, setEditBlogId] = useState<string | null>(null);

  const [newResource, setNewResource] = useState({ title: "" });
  const [resourceFile, setResourceFile] = useState<File | null>(null);
  const [editResourceId, setEditResourceId] = useState<string | null>(null);

  const [expanded, setExpanded] = useState<{ [key: string]: boolean }>({});
  const [loading, setLoading] = useState(false); // global loading state

  // Fetch Blogs + Resources
  useEffect(() => {
    fetch(`${API_URL}/blogs`).then((res) => res.json().then(setBlogs));
    fetch(`${API_URL}/resources`).then((res) => res.json().then(setResources));
  }, []);

  /** BLOG CRUD **/
  const handleSaveBlog = async () => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("title", newBlog.title);
      formData.append("author", newBlog.author);
      formData.append("message", newBlog.message);
      if (profilePic) formData.append("profilePic", profilePic);
      if (thumbnail) formData.append("thumbnail", thumbnail);

      const method = editBlogId ? "PUT" : "POST";
      const url = editBlogId
        ? `${API_URL}/blogs/${editBlogId}`
        : `${API_URL}/blogs`;

      const res = await fetch(url, { method, body: formData });
      if (res.ok) {
        const data = await res.json();
        if (editBlogId) {
          setBlogs((prev) => prev.map((b) => (b.id === editBlogId ? data : b)));
        } else {
          setBlogs((prev) => [...prev, data]);
        }
        setNewBlog({ title: "", author: "", message: "" });
        setProfilePic(null);
        setThumbnail(null);
        setEditBlogId(null);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteBlog = async (id: string) => {
    setLoading(true);
    try {
      await fetch(`${API_URL}/blogs/${id}`, { method: "DELETE" });
      setBlogs((prev) => prev.filter((b) => b.id !== id));
    } finally {
      setLoading(false);
    }
  };

  const handleEditBlog = (blog: any) => {
    setNewBlog({
      title: blog.title,
      author: blog.author,
      message: blog.message,
    });
    setEditBlogId(blog.id);
  };

  /** RESOURCE CRUD **/
  const handleSaveResource = async () => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("title", newResource.title);
      if (resourceFile) formData.append("file", resourceFile);

      const method = editResourceId ? "PUT" : "POST";
      const url = editResourceId
        ? `${API_URL}/resources/${editResourceId}`
        : `${API_URL}/resources`;

      const res = await fetch(url, { method, body: formData });
      if (res.ok) {
        const data = await res.json();
        if (editResourceId) {
          setResources((prev) =>
            prev.map((r) => (r.id === editResourceId ? data : r))
          );
        } else {
          setResources((prev) => [...prev, data]);
        }
        setNewResource({ title: "" });
        setResourceFile(null);
        setEditResourceId(null);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteResource = async (id: string) => {
    setLoading(true);
    try {
      await fetch(`${API_URL}/resources/${id}`, { method: "DELETE" });
      setResources((prev) => prev.filter((r) => r.id !== id));
    } finally {
      setLoading(false);
    }
  };

  const handleEditResource = (res: any) => {
    setNewResource({ title: res.title });
    setEditResourceId(res.id);
  };

  const toggleExpand = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-[#002855] mb-8">
        Manage Blogs & Resources
      </h1>

      {/* Blogs Section */}
      <h2 className="text-2xl font-semibold mb-4">Blogs</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="border p-4 rounded-lg shadow-md bg-white flex flex-col"
          >
            <h3 className="font-bold text-lg text-[#002855]">{blog.title}</h3>
            <p className="text-sm text-gray-500">By {blog.author}</p>
            <p
              className={`mt-2 text-gray-700 ${
                expanded[blog.id] ? "" : "line-clamp-3"
              }`}
            >
              {blog.message}
            </p>
            <button
              onClick={() => toggleExpand(blog.id)}
              className="text-[#c2185b] text-sm mt-1 hover:underline self-start"
            >
              {expanded[blog.id] ? "Show Less" : "Read More"}
            </button>

            <div className="flex gap-3 mt-3">
              <Button
                variant="outline"
                size="sm"
                disabled={loading}
                onClick={() => handleEditBlog(blog)}
                className="flex items-center gap-2"
              >
                <Edit size={16} /> Edit
              </Button>
              <Button
                variant="destructive"
                size="sm"
                disabled={loading}
                onClick={() => handleDeleteBlog(blog.id)}
                className="flex items-center gap-2"
              >
                {loading ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />}
                Delete
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Blog */}
      <div className="mt-8 p-6 border rounded-lg bg-gray-50">
        <h3 className="font-semibold mb-4">
          {editBlogId ? "Edit Blog" : "Add New Blog"}
        </h3>

        <label className="block text-sm font-medium text-gray-700 mb-1">
          Blog Title
        </label>
        <Input
          placeholder="Enter blog title"
          value={newBlog.title}
          onChange={(e) => setNewBlog({ ...newBlog, title: e.target.value })}
          className="mb-3"
        />

        <label className="block text-sm font-medium text-gray-700 mb-1">
          Author
        </label>
        <Input
          placeholder="Enter author's name"
          value={newBlog.author}
          onChange={(e) => setNewBlog({ ...newBlog, author: e.target.value })}
          className="mb-3"
        />

        <label className="block text-sm font-medium text-gray-700 mb-1">
          Blog Content
        </label>
        <textarea
          placeholder="Write the blog content here..."
          value={newBlog.message}
          onChange={(e) => setNewBlog({ ...newBlog, message: e.target.value })}
          className="w-full p-3 border rounded mb-3"
          rows={6}
        />

        <label className="block text-sm font-medium text-gray-700 mb-1">
          Author Profile Picture
        </label>
        <Input
          type="file"
          onChange={(e) => setProfilePic(e.target.files?.[0] || null)}
          className="mb-3"
        />

        <label className="block text-sm font-medium text-gray-700 mb-1">
          Blog Thumbnail Image
        </label>
        <Input
          type="file"
          onChange={(e) => setThumbnail(e.target.files?.[0] || null)}
          className="mb-4"
        />

        <Button
          onClick={handleSaveBlog}
          disabled={loading}
          className="flex items-center gap-2"
        >
          {loading ? <Loader2 size={16} className="animate-spin" /> : <Plus size={16} />}
          {editBlogId ? "Update Blog" : "Add Blog"}
        </Button>
      </div>

      {/* Resources Section */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Resources</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {resources.map((res) => (
            <div
              key={res.id}
              className="border p-4 rounded-lg shadow-md bg-white flex justify-between items-center"
            >
              <h3 className="font-bold">{res.title}</h3>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={loading}
                  onClick={() => handleEditResource(res)}
                  className="flex items-center gap-2"
                >
                  <Edit size={16} /> Edit
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  disabled={loading}
                  onClick={() => handleDeleteResource(res.id)}
                  className="flex items-center gap-2"
                >
                  {loading ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />}
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Add / Edit Resource */}
        <div className="mt-8 p-6 border rounded-lg bg-gray-50">
          <h3 className="font-semibold mb-4">
            {editResourceId ? "Edit Resource" : "Add New Resource"}
          </h3>
          <Input
            placeholder="Title"
            value={newResource.title}
            onChange={(e) => setNewResource({ ...newResource, title: e.target.value })}
            className="mb-2"
          />
          <Input
            type="file"
            onChange={(e) => setResourceFile(e.target.files?.[0] || null)}
            className="mb-2"
          />
          <Button
            onClick={handleSaveResource}
            disabled={loading}
            className="flex items-center gap-2"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Plus size={16} />}
            {editResourceId ? "Update Resource" : "Add Resource"}
          </Button>
        </div>
      </section>
    </div>
  );
};

export default NewsPage;
