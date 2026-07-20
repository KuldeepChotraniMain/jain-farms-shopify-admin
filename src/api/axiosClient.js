import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api/v1";

const axiosClient = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach auth token to every request
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("sp_access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Normalize responses / handle 401 globally
axiosClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const status = error?.response?.status;

    if (status === 401) {
      localStorage.removeItem("sp_access_token");
      localStorage.removeItem("sp_refresh_token");
      // Let the app redirect via the router guard instead of a hard reload,
      // but keep this fallback in case the guard isn't mounted yet.
      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }

    const message =
      error?.response?.data?.message ||
      error?.message ||
      "Something went wrong. Please try again.";

    return Promise.reject({ status, message, raw: error });
  }
);

export default axiosClient;
export { BASE_URL };
