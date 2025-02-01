import axios from "axios";
import Cookie from "js-cookie";

// ایجاد نمونه axios برای API
export const Api = axios.create({
  baseURL: "http://localhost:8000", // آدرس سرور بک‌اند
  timeout: 10000, // حداکثر زمان انتظار برای درخواست‌ها
  withCredentials: true, // ارسال کوکی‌ها در درخواست‌ها
});

// اینترسپتور برای اضافه کردن Access Token به همه درخواست‌ها
Api.interceptors.request.use(
  (config) => {
    const accessToken = Cookie.get("accessToken");
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// اینترسپتور برای مدیریت خطای 401 و تمدید Access Token
Api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      console.log("⏳ توکن منقضی شد، در حال دریافت توکن جدید...");
      try {
        const refreshToken = Cookie.get("refreshToken");

        if (!refreshToken) {
          console.log("⚠️ ریفرش توکن یافت نشد، خروج از حساب...");
          logout();
          return Promise.reject(error);
        }

        // ارسال درخواست برای دریافت توکن جدید
        const response = await axios.post("http://localhost:8000/auth/refresh", {
          refreshToken,
        });

        const newAccessToken = response.data.accessToken;
        Cookie.set("accessToken", newAccessToken, { expires: 1 });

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

// تابع برای ارسال فرم
export const submitForm = async (formData) => {
  try {
    const response = await Api.post("/submit-form", formData);
    return response.data;
  } catch (error) {
    throw new Error(error.response ? error.response.data.message : "خطا در ارسال اطلاعات");
  }
};

// تابع برای ارسال کد تایید به سرور (اصلاح شده)
export const sendPhoneVerificationCode = async (phoneNumber) => {
  try {
    const response = await Api.post("/send-verification-code", {
      phone: phoneNumber, // ارسال شماره تلفن کاربر به سرور
    });
    return response.data;
  } catch (error) {
    throw new Error("خطا در ارسال کد تایید. لطفا دوباره تلاش کنید.");
  }
};

// تابع برای آپلود فایل (صورتحساب الکترونیکی)
export const uploadElectronicBill = async (formData) => {
  try {
    const response = await Api.post("/upload-bill", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    throw new Error("خطا در آپلود فایل. لطفاً دوباره تلاش کنید.");
  }
};

// خروجی گرفتن از API
export default { Api, submitForm, sendPhoneVerificationCode, uploadElectronicBill };
