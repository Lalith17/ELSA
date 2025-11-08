import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const analyzeText = async (text) => {
  const response = await apiClient.post("/api/analyze-text", { text });
  return response.data;
};

export const evaluateDataset = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await apiClient.post("/api/evaluate-dataset", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

export const healthCheck = async () => {
  const response = await apiClient.get("/api/health");
  return response.data;
};

export default apiClient;
