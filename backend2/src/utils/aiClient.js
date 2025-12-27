// utils/aiClient.js
import axios from "axios";

export const callAIPlanner = async (payload) => {
  const res = await axios.post("http://127.0.0.1:5000/predict", payload);
  return res.data;
};
