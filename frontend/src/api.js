import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
});

export const createCapsule = async (data) => {
  const response = await api.post("/capsule/create", data);
  return response.data;
};

export default api;
