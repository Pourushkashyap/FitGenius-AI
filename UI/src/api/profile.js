import api from "./apiClient.js";

export const getProfile = () => api.get("/profile");
export const createProfile = (data) => api.post("/profile", data);
export const updateProfile = (data) => api.patch("/profile", data);
