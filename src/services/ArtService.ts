import axios from "axios";

const API_BASE = "https://ensuloschoolbackend.onrender.com/api/student-showcase";

export interface ArtSubmission {
  id?: string;
  title: string;
  image?: string; // local preview before upload
  imageUrl?: string; // URL from server
}

const StudentShowcaseService = {
  getAll: () => axios.get<ArtSubmission[]>(API_BASE),

  create: (title: string, formData: FormData) =>
    axios.post(`${API_BASE}?title=${title}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),

  update: (id: string, title: string, formData: FormData) =>
    axios.put(`${API_BASE}/${id}?title=${title}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),

  delete: (id: string) => axios.delete(`${API_BASE}/${id}`),

  getById: (id: string) => axios.get(`${API_BASE}/${id}`),
};

export default StudentShowcaseService;
