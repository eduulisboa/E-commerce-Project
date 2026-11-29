import axios from "axios";

// One place for the backend address. Before, "https://backend-fqad.onrender.com"
// was hardcoded in 7 different files, so when that server went away the whole
// app broke. Set REACT_APP_API_URL in client/.env to point somewhere else.
export const API_URL = process.env.REACT_APP_API_URL || "http://localhost:8000";

// The app used two different keys ("userToken" and "Access_token"), which is
// why the orders page always got 401 Unauthorized.
export const TOKEN_KEY = "userToken";

const api = axios.create({ baseURL: API_URL });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return `Can't reach the server at ${API_URL}. Is the API running?`;
    }
    return error.response.data?.message || error.message;
  }
  return "Something went wrong";
}

export function formatPrice(value: number): string {
  return `$${value.toFixed(2)}`;
}

export default api;
