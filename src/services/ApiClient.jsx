import axios from "axios";

const apiClient = axios.create({
  baseURL: "/api", // مسیر پایه برای API‌ها
  withCredentials: true, // ارسال کوکی‌ها
});

export default apiClient;
