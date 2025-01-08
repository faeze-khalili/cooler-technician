import axios from "axios";

const ApiClient = axios.create({
  baseURL: "/http://localhost:8000/", // مسیر پایه برای API‌ها
  withCredentials: true, // ارسال کوکی‌ها
});

export default ApiClient;
