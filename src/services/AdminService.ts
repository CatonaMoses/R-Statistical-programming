// src/services/AdminService.ts
import axios from "axios";

const API_BASE_URL = "https://ensuloschoolbackend.onrender.com";

export const AdminService = {
  /** ---------------- ADD ADMIN ---------------- **/
  addAdmin: async (
    data: { username: string; email: string; password: string },
    token: string
  ) => {
    const res = await axios.post(`${API_BASE_URL}/api/auth/add-admin`, data, {
      headers: {
        Authorization: token,
        "Content-Type": "application/json",
        Accept: "*/*",
      },
    });
    return res.data;
  },

  /** ---------------- GET ALL ADMINS ---------------- **/
  getAllAdmins: async (token: string) => {
    const res = await axios.get(`${API_BASE_URL}/api/auth/admins`, {
      headers: {
        Authorization: token,
        Accept: "*/*",
      },
    });
    return res.data; // { status, message, data: Admin[] }
  },

  /** ---------------- UPDATE ADMIN ---------------- **/
  updateAdmin: async (
    id: string,
    data: { username: string; email: string; password?: string },
    token: string
  ) => {
    const res = await axios.put(
      `${API_BASE_URL}/api/auth/update-admin/${id}`,
      data,
      {
        headers: {
          Authorization: token,
          "Content-Type": "application/json",
          Accept: "*/*",
        },
      }
    );
    return res.data; // { status, message, data: Admin }
  },

  /** ---------------- DELETE ADMIN ---------------- **/
  deleteAdmin: async (id: string, token: string) => {
    const res = await axios.delete(
      `${API_BASE_URL}/api/auth/delete-admin/${id}`,
      {
        headers: {
          Authorization: token,
          Accept: "*/*",
        },
      }
    );
    return res.data; // { status, message, data: id }
  },

  /** ---------------- DEACTIVATE ADMIN ---------------- **/
  deactivateAdmin: async (id: string, token: string) => {
    const res = await axios.put(
      `${API_BASE_URL}/api/auth/deactivate-admin/${id}`,
      {},
      {
        headers: {
          Authorization: token,
          Accept: "*/*",
        },
      }
    );
    return res.data; // { status, message, data: Admin }
  },

  /** ---------------- ACTIVATE ADMIN ---------------- **/
  activateAdmin: async (id: string, token: string) => {
    const res = await axios.put(
      `${API_BASE_URL}/api/auth/activate-admin/${id}`,
      {},
      {
        headers: {
          Authorization: token,
          Accept: "*/*",
        },
      }
    );
    return res.data; // { status, message, data: Admin }
  },
};
