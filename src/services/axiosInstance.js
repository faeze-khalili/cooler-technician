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

// هندل خطای 401
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const { response } = error;

    if (response?.status === 401) {
      const state = store.getState();
      const role = state.auth?.user?.name || "guest";

      try {
        // اول پاک کردن کامل توکن‌های فعلی
        localStorage.removeItem("accessToken");
        localStorage.removeItem("name");
        localStorage.removeItem("guest");
        localStorage.removeItem("role");

        store.dispatch(logout());

        // گرفتن توکن مهمان
        await store.dispatch(getGuestToken()).unwrap();

        // پیغام دلخواه
        toast.info("با موفقیت به عنوان مهمان وارد شدید.");

        // مسیر مناسب برای نقش قبلی
        let redirectPath = "/login-technician";
        switch (role) {
          case "customer":
            redirectPath = "/login-customer";
            break;
          case "delivery":
            redirectPath = "/login-courier";
            break;
          case "technician":
            redirectPath = "/login-technician";
            break;
          default:
            redirectPath = "/";
        }

        // تأخیر کوچک برای اطمینان از ذخیره مهمان، سپس ریدایرکت
        setTimeout(() => {
          window.location.href = redirectPath;
        }, 100);

      } catch (err) {
        toast.error("ورود به عنوان مهمان ناموفق بود.");
        window.location.href = "/";
      }

      return Promise.reject("توکن منقضی یا نامعتبر است.");
    }

    return Promise.reject(error);
  }
);

export default api;
