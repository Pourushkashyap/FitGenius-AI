import axios from "axios";

const flaskClient = axios.create({
  baseURL: "http://localhost:5000",
  timeout: 20000,
});

export const callFlaskPredict = async (payload) => {
  const { data } = await flaskClient.post("/predict", payload);
  return data;
};
