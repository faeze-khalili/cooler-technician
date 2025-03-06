import axios from "axios";

 export const  API_BASE_URL = "https://ecoolapi.ecool.myways.pro/api";

 const Api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
  // withCredentials: true, // ارسال کوکی‌های HTTPOnly// حتما حتما فعال شود
  
});

//بررسی اتصال اینترنت
Api.interceptors.request.use((config) => {
  if (!navigator.onLine) {
    return Promise.reject(new Error("❌ اتصال اینترنت برقرار نیست."));
  }
  return config;
}, (error) => Promise.reject(error));


// 📌 مدیریت خودکار توکن در درخواست‌ها
Api.interceptors.request.use(async (config) => {
  const token = localStorage.getItem("accessToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => Promise.reject(error));

let isRefreshing = false;
let refreshSubscribers = [];

const onTokenRefreshed = (newToken) => {
  refreshSubscribers.forEach((callback) => callback(newToken));
  refreshSubscribers = [];
};

const addRefreshSubscriber = (callback) => {
  refreshSubscribers.push(callback);
};

// 📌 هندل کردن خطاهای 401 (عدم احراز هویت) و دریافت توکن جدید
Api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // اگر خطا 401 بود و قبلاً درخواست رفرش توکن ارسال نشده:
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const response = await axios.post(
          `${API_BASE_URL}/Authentication/Authenticate`,
          {"UserName":"Guest","Password":"QtuCRIjq"},
          { withCredentials: true }
        );

        localStorage.setItem("accessToken", response.data.accessToken);
        originalRequest.headers.Authorization = `Bearer ${response.data.accessToken}`;
        console.log("sssssssssssssssss")
        console.log(`${response.data.accessToken}`)
        console.log("sssssssssssssssss")
        return Api(originalRequest); // ارسال مجدد درخواست با توکن جدید
      } catch (err) {
        console.error("❌ خطای رفرش توکن:", err);
        localStorage.removeItem("accessToken"); // حذف توکن نامعتبر
        window.location.href = "/login"; // هدایت به صفحه ورود
        return Promise.reject(err);
      }
    }

    // مدیریت سایر خطاهای سرور
    if (error.response?.status === 403) {
      console.warn("⛔ دسترسی غیرمجاز!");
    } else if (error.response?.status === 500) {
      console.error("💥 خطای داخلی سرور!");
    }

    return Promise.reject(error);
  }
);


// // 🚀 جلوگیری از درخواست بی‌نهایت برای رفرش توکن
// let isRefreshing = false;
// let refreshSubscribers = [];

// const onTokenRefreshed = (newToken) => {
//   refreshSubscribers.forEach((callback) => callback(newToken));
//   refreshSubscribers = [];
// };

// const addRefreshSubscriber = (callback) => {
//   refreshSubscribers.push(callback);
// };

// Api.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     const originalRequest = error.config;

//     if (error.response?.status === 401 && !originalRequest._retry) {
//       if (isRefreshing) {
//         return new Promise((resolve) => {
//           addRefreshSubscriber((newToken) => {
//             originalRequest.headers.Authorization = `Bearer ${newToken}`;
//             resolve(Api(originalRequest));
//           });
//         });
//       }

//       originalRequest._retry = true;
//       isRefreshing = true;

//       try {
//         const response = await axios.post(
//           `${API_BASE_URL}/auth/refresh`,
//           {},
//           { withCredentials: true }
//         );

//         const newToken = response.data.accessToken;
//         localStorage.setItem("accessToken", newToken);
//         Api.defaults.headers.Authorization = `Bearer ${newToken}`;
//         onTokenRefreshed(newToken);
//         return Api(originalRequest);
//       } catch (err) {
//         localStorage.removeItem("accessToken");
//         window.location.href = "/login";
//         return Promise.reject(err);
//       } finally {
//         isRefreshing = false;
//       }
//     }

//     return Promise.reject(error);
//   }
// );




// ✅ جلوگیری از ارسال چند درخواست همزمان برای OTP
let isOtpSending = false;

export const sendOtp = async (phone) => {
  if (isOtpSending) {
    throw new Error("⏳ لطفاً منتظر بمانید. در حال ارسال OTP...");
  }

  isOtpSending = true;
  try {
    // const response = await Api.post("/auth/send-otp", { phone });
    return response.data;
  } catch (error) {
    throw new Error("❌ خطا در ارسال OTP.");
  } finally {
    isOtpSending = false;
  }
};

// 📌 بررسی شماره موبایل (قبلاً ثبت‌نام کرده یا نه)
export const checkUser = async (phone) => {
  try {
    const response = await Api.post("/check-user", { phone });
    return response.data.exists; // مقدار صحیح برگردانده شود
  } catch (error) {
    throw new Error("❌ خطا در بررسی شماره موبایل.");
  }
};

// 📌 ارسال فرم
let isSubmitting = false;

export const submitForm = async (formData) => {
  if (isSubmitting) {
    throw new Error("⏳ در حال پردازش، لطفاً منتظر بمانید.");
  }

  isSubmitting = true;
  try {
    const response = await Api.post("/formSubmit", formData);
    return response.data;
  } catch (error) {
    throw new Error("❌ مشکلی در ارسال اطلاعات وجود دارد.");
  } finally {
    isSubmitting = false;
  }
};


export default Api;
