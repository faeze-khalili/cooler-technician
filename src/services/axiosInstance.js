// src/api/axiosInstance.js
import axios from 'axios';
import store from '../redux/store';
import { logout } from '../redux/auth/authSlice';
import { getGuestToken } from '../redux/auth/authThunks';
import { toast } from 'react-toastify';

const api = axios.create({
  baseURL: 'https://ecoolapi.e-cool.app/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// اضافه کردن توکن به هر درخواست
api.interceptors.request.use(
  (config) => {
    const token = store.getState().auth?.token;
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// هندل خطای 401 و گرفتن توکن مهمان بعد از logout
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const { response } = error;

    if (response?.status === 401) {
      const state = store.getState();
      const role = state.auth?.user?.name || "guest";

      // dispatch logout
      store.dispatch(logout());

      // گرفتن guest token
      try {
        await store.dispatch(getGuestToken()).unwrap();
        // toast.info("با موفقیت به عنوان مهمان وارد شدید.");

        // تعیین مسیر ریدایرکت مناسب
        let redirectPath = "/login";
        switch (role) {
          case "customer":
            redirectPath = "/loginU";
            break;
          case "delivery":
            redirectPath = "/loginD";
            break;
          case "technician":
            redirectPath = "/login";
            break;
          default:
            redirectPath = "/login";
        }

        // ریدایرکت
        window.location.href = redirectPath;
      } catch {
        window.location.href = "/error"; 
      }

      return Promise.reject("توکن منقضی شده یا نامعتبر است.");
    }

    return Promise.reject(error);
  }
);

export default api;
