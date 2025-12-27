import api from "./apiClient.js";

export const loginUser = async (data) => {
  return api.post("/auth/login", data);
};

export const signupUser = async (data) => {
  return api.post("/auth/register", data);
};

export const logoutUser = async () => {
  return api.post("/auth/logout");
};

export const getMe = async () => {
  return api.get("/auth/me");
};
