import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000", // API adresinizi buraya yazın
});

export default api;
