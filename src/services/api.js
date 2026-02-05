import axios from "axios";

// Backend URL - Change this to your Node.js server URL
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add token to requests if available (for authentication)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("authToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// Product endpoints
export const fetchAllProducts = () => api.get("/products");
export const fetchProductById = (id) => api.get(`/products/${id}`);
export const searchProducts = (query) => api.get(`/products/search?q=${query}`);
export const filterProducts = (filters) => api.post("/products/filter", filters);

// Category endpoints
export const fetchCategories = () => api.get("/categories");

// Order endpoints
export const createOrder = (orderData) => api.post("/orders", orderData);
export const fetchUserOrders = () => api.get("/orders");
export const fetchOrderById = (id) => api.get(`/orders/${id}`);

// Cart endpoints
export const addToCart = (productId, quantity) => 
  api.post("/cart", { productId, quantity });
export const removeFromCart = (productId) => 
  api.delete(`/cart/${productId}`);

// User endpoints
export const registerUser = (userData) => api.post("/auth/register", userData);
export const loginUser = (credentials) => api.post("/auth/login", credentials);
export const logoutUser = () => api.post("/auth/logout");

export default api;
