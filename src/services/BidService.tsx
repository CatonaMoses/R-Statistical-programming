import axios from "axios";

const API_BASE = "https://ensuloschoolbackend.onrender.com/api/bids";

const BidService = {
  // ✅ Get all bids for a specific tender
  getByTenderId: (tenderId) => axios.get(`${API_BASE}/tender/${tenderId}`),

  // ✅ Get number of bids for a tender
  getCountByTenderId: (tenderId) =>
    axios.get(`${API_BASE}/tender/${tenderId}/count`),

  // (Optional) Create a new bid
  create: (bidData) => axios.post(API_BASE, bidData),
};

export default BidService;
