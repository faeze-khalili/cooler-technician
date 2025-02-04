// import axios from "axios";
// import Cookie from "js-cookie";

// // ذخیره توکن در حافظه (Memory) به‌جای کوکی
// let accessTokenMemory = null;

// const setAccessToken = (token) => {
//   accessTokenMemory = token;
// };



// // دریافت `baseURL` از متغیر محیطی
// export const Api = axios.create({
//   baseURL: process.env.REACT_APP_API_URL || "http://localhost:8000",
//   timeout: 10000,
//   withCredentials: true,
// });
// // اضافه کردن `Access Token` به همه درخواست‌ها
// Api.interceptors.request.use((config) => {
//   if (accessTokenMemory) {
//     config.headers.Authorization = `Bearer ${accessTokenMemory}`;
//   }
//   return config;
// });

// // تابع خروج از حساب
// const logout = () => {
//   Cookie.remove("accessToken");
//   Cookie.remove("refreshToken");
//   window.location.href = "/login";
// };

// // اینترسپتور برای اضافه کردن Access Token به همه درخواست‌ها
// // Api.interceptors.request.use(
// //   (config) => {
// //     const accessToken = Cookie.get("accessToken");
// //     if (accessToken) {
// //       config.headers.Authorization = `Bearer ${accessToken}`;
// //     }
// //     return config;
// //   },
// //   (error) => Promise.reject(error)
// // );




// // اینترسپتور برای مدیریت خطای 401 و تمدید Access Token
// Api.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     if (error.response?.status === 401) {
//       console.log("⏳ توکن منقضی شد، در حال دریافت توکن جدید...");
//       try {
//         const refreshToken = Cookie.get("refreshToken");

//         if (!refreshToken) {
//           console.log("⚠️ ریفرش توکن یافت نشد، خروج از حساب...");
//           logout();
//           return Promise.reject(error);
//         }

//         // ارسال درخواست برای دریافت توکن جدید
//         const response = await axios.post("http://localhost:8000/auth/refresh", {
//           refreshToken,
//         });

//         const newAccessToken = response.data.accessToken;
//         Cookie.set("accessToken", newAccessToken, { expires: 1 });

//         // ارسال مجدد درخواست اصلی با توکن جدید
//         error.config.headers.Authorization = `Bearer ${newAccessToken}`;
//         return axios(error.config);
//       } catch (err) {
//         console.log("❌ رفرش توکن نامعتبر است، خروج از حساب...");
//         logout();
//         return Promise.reject(err);
//       }
//     }
//     return Promise.reject(error);
//   }
// );

// // تابع برای ارسال فرم
// export const submitForm = async (formData) => {
//   try {
//     const response = await Api.post("/submit-form", formData);
//     return response.data;
//   } catch (error) {
//     throw new Error(error.response ? error.response.data.message : "خطا در ارسال اطلاعات");
//   }
// };

// // تابع برای ارسال کد تایید به سرور (اصلاح شده)
// export const sendPhoneVerificationCode = async (phoneNumber) => {
//   try {
//     const response = await Api.post("/send-verification-code", {
//       phone: phoneNumber, // ارسال شماره تلفن کاربر به سرور
//     });
//     return response.data;
//   } catch (error) {
//     throw new Error("خطا در ارسال کد تایید. لطفا دوباره تلاش کنید.");
//   }
// };

// // تابع برای آپلود فایل (صورتحساب الکترونیکی)
// export const uploadElectronicBill = async (formData) => {
//   try {
//     const response = await Api.post("/upload-bill", formData, {
//       headers: {
//         "Content-Type": "multipart/form-data",
//       },
//     });
//     return response.data;
//   } catch (error) {
//     throw new Error("خطا در آپلود فایل. لطفاً دوباره تلاش کنید.");
//   }
// };

// // خروجی گرفتن از API
// export default { Api, submitForm, sendPhoneVerificationCode, uploadElectronicBill };
import axios from "axios";
import Cookie from "js-cookie";

// ذخیره توکن در حافظه (Memory) به‌جای کوکی
let accessTokenMemory = null;

const setAccessToken = (token) => {
  accessTokenMemory = token;
};
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export const Api = axios.create({
  baseURL: API_URL,  // مقدار صحیح
  timeout: 10000,
  withCredentials: true,
});
// اضافه کردن `Access Token` به همه درخواست‌ها
Api.interceptors.request.use((config) => {
  if (accessTokenMemory) {
    config.headers.Authorization = `Bearer ${accessTokenMemory}`;
  }
  return config;
});

// تابع خروج از حساب
const logout = () => {
  Cookie.remove("accessToken");
  Cookie.remove("refreshToken");
  window.location.href = "/login";
};

// مدیریت خطای 401 و دریافت توکن جدید
Api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      console.log("⏳ توکن منقضی شد، در حال دریافت توکن جدید...");
      try {
        const response = await Api.post("/auth/refresh");
        const newAccessToken = response.data.accessToken;
        
        // ذخیره در حافظه (Memory)
        setAccessToken(newAccessToken);

        // ارسال مجدد درخواست اصلی با توکن جدید
        error.config.headers.Authorization = `Bearer ${newAccessToken}`;
        return axios(error.config);
      } catch (err) {
        console.log("❌ رفرش توکن نامعتبر است، خروج از حساب...");
        logout();
        return Promise.reject(err);
      }
    }
    return Promise.reject(error);
  }
);

// ارسال فرم
export const submitForm = async (formData) => {
  try {
    const response = await Api.post("/submit-form", formData);
    return response.data;
  } catch (error) {
    throw new Error(error.response ? error.response.data.message : "خطا در ارسال اطلاعات");
  }
};

// ارسال شماره موبایل برای دریافت OTP
export const sendPhoneVerificationCode = async (phoneNumber) => {
  try {
    const response = await Api.post("/send-verification-code", { phone: phoneNumber });
    return response.data;
  } catch (error) {
    throw new Error("خطا در ارسال کد تایید. لطفا دوباره تلاش کنید.");
  }
};

// آپلود فایل (بررسی نوع و حجم فایل)
export const uploadElectronicBill = async (formData) => {
  const file = formData.get("file");

  if (!file || file.size > 5 * 1024 * 1024) { // حداکثر 5MB
    throw new Error("حجم فایل بیش از حد مجاز است.");
  }

  if (!["image/jpeg", "image/png", "application/pdf"].includes(file.type)) {
    throw new Error("فرمت فایل معتبر نیست.");
  }

  try {
    const response = await Api.post("/upload-bill", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  } catch (error) {
    throw new Error("خطا در آپلود فایل. لطفاً دوباره تلاش کنید.");
  }
};

// خروجی گرفتن از API
export default { Api, submitForm, sendPhoneVerificationCode, uploadElectronicBill };
