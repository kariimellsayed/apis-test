import axios from "axios";

// Api Key
const API_KEY = import.meta.env.VITE_API_SPORTS_KEY;

// Base Url
const BASE_URL =
  import.meta.env.VITE_API_SPORTS_BASE || "https://v3.football.api-sports.io";

// if Api key not found
if (!API_KEY) {
  console.warn("VITE_API_SPORTS_KEY not found. Add it to your .env");
}

// Axios Instance
const api = axios.create({
  baseURL: BASE_URL,
  timeout: 5000, // optional
  headers: {
    Accept: "application/json",
    "x-apisports-key": API_KEY,
  },
});

export default api;
