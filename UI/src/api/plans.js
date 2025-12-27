import api from "./apiClient";

// export const generatePlans = () => api.post("/plans/generate");
export const getCurrentPlans = () => api.get("/plans/current");
