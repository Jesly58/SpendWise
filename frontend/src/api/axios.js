import axios from "axios";

const API = axios.create({
  baseURL: "https://spendwise-backend-aqqr.onrender.com/api",
});

export default API;