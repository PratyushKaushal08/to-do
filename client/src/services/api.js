import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000",
  withCredentials: true, // 🔐 IMPORTANT for JWT cookies
});

export default api;
