import axios from "axios";

export const API_ROOT = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
export const BACKEND_ROOT =
  import.meta.env.VITE_BACKEND_URL || API_ROOT.replace(/\/api$/, "");

const api = axios.create({
  baseURL: API_ROOT
});

export const getAuthConfig = (token) => ({
  headers: {
    Authorization: `Bearer ${token}`
  }
});

export const resolveImageUrl = (image) => {
  if (!image) {
    return "https://placehold.co/800x520/fef1d8/8f4815?text=BookBridge";
  }

  if (image.startsWith("http")) {
    return image;
  }

  if (image.startsWith("/")) {
    return `${BACKEND_ROOT}${image}`;
  }

  return image;
};

export default api;
