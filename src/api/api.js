import axios from "axios";

const API = axios.create({
  baseURL: "https://ar-video-ai.onrender.com/api",
});

export default API;
