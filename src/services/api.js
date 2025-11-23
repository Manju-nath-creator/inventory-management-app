import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000", // your backend URL
});

// ===================== Products ======================
export const getProducts = () => API.get("/products");
export const searchProducts = (query) => API.get(`/products/search?q=${query}`);

// ===================== History ======================
export const getHistory = () => API.get("/history");

export default API;
