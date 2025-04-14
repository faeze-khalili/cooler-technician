import axios from "axios";

export const API_BASE_URL = "https://ecoolapi.ecool.myways.pro/api";

const Api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
  // withCredentials: true,
});

//بررسی اتصال اینترنت
Api.interceptors.request.use(
  (config) => {
    if (!navigator.onLine) {
      return Promise.reject(new Error("❌ اتصال اینترنت برقرار نیست."));
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// افزودن توکن در هدر درخواست‌ها (در صورت موجود بودن)
Api.interceptors.request.use(
  async (config) => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 📌 مدیریت خودکار توکن در درخواست‌ها
Api.interceptors.request.use(
  async (config) => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// let isRefreshing = false;
// let refreshSubscribers = [];

// const onTokenRefreshed = (newToken) => {
//   refreshSubscribers.forEach((callback) => callback(newToken));
//   refreshSubscribers = [];
// };

// const addRefreshSubscriber = (callback) => {
//   refreshSubscribers.push(callback);
// };

// 📌 هندل کردن خطاهای 401 (عدم احراز هویت) و دریافت توکن جدید
// Api.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     const originalRequest = error.config;

//     // اگر خطا 401 بود و قبلاً درخواست رفرش توکن ارسال نشده:
//     // if (error.response?.status === 401 && !originalRequest._retry) {
//     //   originalRequest._retry = true;
//     //   try {
//     //     const response = await axios.post(
//     //       `${API_BASE_URL}/Authentication/Authenticate`,
//     //       { UserName: "Guest", Password: "QtuCRIjq" },
//     //       { withCredentials: true }
//     //     );

//     //     localStorage.setItem("accessToken", response.data);
//     //     originalRequest.headers.Authorization = `Bearer ${response.data}`;
//     //     console.log("sssssssssssssssss");
//     //     console.log(`${response.data}`);
//     //     console.log("sssssssssssssssss");
//     //     return Api(originalRequest); // ارسال مجدد درخواست با توکن جدید
//     //   } catch (err) {
//     //     console.error("❌ خطای رفرش توکن:", err);
//     //     localStorage.removeItem("accessToken"); // حذف توکن نامعتبر
//     //     window.location.href = "/login"; // هدایت به صفحه ورود
//     //     return Promise.reject(err);
//     //   }
//     // }

//     // مدیریت سایر خطاهای سرور
//     if (error.response?.status === 403) {
//       console.warn("⛔ دسترسی غیرمجاز!");
//     } else if (error.response?.status === 500) {
//       console.error("💥 خطای داخلی سرور!");
//     }

//     return Promise.reject(error);
//   }
// );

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
    throw new Error("⏳ لطفاً منتظر بمانید. در حال ارسال کد...");
  }

  isOtpSending = true;
  try {
    const response = await Api.post(
      `${API_BASE_URL}/Customer/send-verification-code`,
      { PhoneNumber: phone },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      }
    );
    return response;
  } catch (error) {
    throw new Error(
      error.response?.data?.Message || "❌ خطا در ارسال کد تایید."
    );
  } finally {
    isOtpSending = false;
  }
};

let isOtpSendingTech = false;

export const sendOtpTech = async (phone) => {
  if (isOtpSendingTech) {
    throw new Error("⏳ لطفاً منتظر بمانید. در حال ارسال کد...");
  }

  isOtpSendingTech = true;
  try {
    const response = await Api.post(
      `${API_BASE_URL}/Technician/send-verification-code`,
      { PhoneNumber: phone },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      }
    );
    return response;
  } catch (error) {
    throw new Error(
      error.response?.data?.Message || "❌ خطا در ارسال کد تایید."
    );
  } finally {
    isOtpSendingTech = false;
  }
};

export const loginOrRegisterT = async ({
  PhoneNumber,
  Code,
  FullName,
  CityId,
  Latitude,
  Longitude,
  ServiceAreaIds,
}) => {
  try {
    const response = await Api.post(
      `${API_BASE_URL}/Technician/login-or-register`,
      {
        PhoneNumber,
        Code,
        FullName,
        CityId,
        Latitude,
        Longitude,
        ServiceAreaIds,
      }
    );

    console.log("✅ اطلاعات کاربر و اکسس توکن:", response.data);
    
    const {
      Message,
      TechnicianId,
      Token,
      FullName: resFullName,
      PhoneNumber: phone,
      IsActive,
      NeedsApproval
    } = response.data;
    
    if (Token) {
      localStorage.removeItem("accessToken");
      localStorage.setItem("accessToken", Token);
      Api.defaults.headers.Authorization = `Bearer ${Token}`;
      localStorage.setItem("guest", "false");
    }
    
    localStorage.setItem("userInfo", JSON.stringify({
      id: TechnicianId,
      fullName: resFullName || "",
      phone: phone,
      IsActive,
      NeedsApproval,
    }));
    
    setUser({
      id: TechnicianId,
      token: Token,
      fullName: resFullName || "",
      phone: phone,
      IsActive,
      NeedsApproval,
    });
    
    if (data.Message) {
      alert("📢 " + data.Message);
    }

    return response.data; // برمی‌گردونه اطلاعات جدید کاربر و توکن
  } catch (error) {
    console.error("❌ پاسخ خطای سرور:", error.response?.data || error.message);

    throw new Error(
      error.response?.data?.Message || "❌ خطا در تایید کد یا ورود."
    );
  }
};
export const loginOrRegisterTechLog = async ({ phone, otp }) => {
  try {
    console.log("📌 شماره ارسال‌شده:", phone, "کد:", otp);

    const response = await Api.post(
      `${API_BASE_URL}/Technician/login-or-register`,
      {
        PhoneNumber: phone,
        Code: otp,
        FullName: null,
      }
    );

    if (!response?.data?.Token) {
      console.error("⚠️ پاسخ نامعتبر:", response.data);
      throw new Error("توکن دریافت نشد، پاسخ ناقص است.");
    }

    return response.data;
  } catch (error) {
    const msg = error.response?.data?.Message || "❌ خطا در تایید کد یا ورود.";
    console.error("❌ پاسخ خطا:", error.response?.data || error.message);
    throw new Error(msg);
  }
};

export const loginOrRegisterCusLog = async ({ phone, otp }) => {
  try {
    console.log("📌 شماره ارسال‌شده:", phone, "کد:", otp);

    const response = await Api.post(
      `${API_BASE_URL}/Customer/login-or-register`,
      {
        PhoneNumber: phone,
        Code: otp,
        FullName: null,
      }
    );

    if (!response?.data?.Token) {
      console.error("⚠️ پاسخ نامعتبر:", response.data);
      throw new Error("توکن دریافت نشد، پاسخ ناقص است.");
    }

    return response.data;
  } catch (error) {
    const msg = error.response?.data?.Message || "❌ خطا در تایید کد یا ورود.";
    console.error("❌ پاسخ خطا:", error.response?.data || error.message);
    throw new Error(msg);
  }
};


// export const loginOrRegisterTechLog = async ({ phone, otp }) => {
//   try {
//     console.log("📌 شماره ارسال‌شده به سرور:", phone);
//     console.log("📌 کد ارسال شده:", otp);

//     const response = await Api.post(
//       `${API_BASE_URL}/Technician/login-or-register`,
//       {
//         PhoneNumber: phone,
//         Code: otp,
//         FullName: null,
//       }
//     );

//     console.log("✅ اطلاعات کاربر و اکسس توکن:", response.data);

//     const { Message, userId, Token } = response.data;
//     if (Token) {
//       localStorage.removeItem("accessToken");
//       localStorage.setItem("accessToken", Token);
//       Api.defaults.headers.Authorization = `Bearer ${Token}`;
//       localStorage.setItem("guest", "false");
//     }
//     localStorage.setItem("userInfo", JSON.stringify({
//       id: data.TechnicianId,
//       fullName: data.FullName || "",
//       phone: phone,
//       IsActive: data.IsActive,
//       NeedsApproval: data.NeedsApproval,
//     }));

//     setUser({
//       id: data.TechnicianId,
//       token: data.Token,
//       fullName: FullName || "",
//       phone: phone,
//       IsActive: data.IsActive,
//       NeedsApproval: data.NeedsApproval,
//     });

//     if (data.Message) {
//       alert("📢 " + data.Message);
//     }
  

//     return response.data; // برمی‌گردونه اطلاعات جدید کاربر و توکن
//   } catch (error) {
//     throw new Error(
//       error.response?.data?.Message || "❌ خطا در تایید کد یا ورود."
//     );
//   }
// };

export const loginOrRegister = async ({ phone, otp }) => {
  try {
    console.log("📌 شماره ارسال‌شده به سرور:", phone);
    console.log("📌 کد ارسال شده:", otp);

    const response = await Api.post(
      `${API_BASE_URL}/Technician/login-or-register`,
      {
        PhoneNumber: phone,
        Code: otp,
        FullName: null,
      }
    );

    console.log("✅ اطلاعات کاربر و اکسس توکن:", response.data);

    // استخراج اطلاعات از response
    const { Message, userId, Token } = response.data;

    // 📌 حذف توکن قبلی و جایگزینی با توکن جدید
    localStorage.removeItem("accessToken");
    localStorage.setItem("accessToken", Token);
    Api.defaults.headers.Authorization = `Bearer ${Token}`;
    

    return response.data; // برمی‌گردونه اطلاعات جدید کاربر و توکن
  } catch (error) {
    throw new Error(
      error.response?.data?.Message || "❌ خطا در تایید کد یا ورود."
    );
  }
};

export const loginOrRegisterR = async ({ phone, otp, name }) => {
  try {
    console.log("📌 شماره ارسال‌شده به سرور:", phone);
    console.log("📌 کد ارسال شده:", otp);

    const response = await Api.post(
      `${API_BASE_URL}/Customer/login-or-register`,
      {
        PhoneNumber: phone,
        Code: otp,
        FullName: name,
      }
    );

    console.log("✅ اطلاعات کاربر و اکسس توکن:", response.data);

    // استخراج اطلاعات از response
    const { Message, UserId, Token } = response.data;

    // 📌 حذف توکن قبلی و جایگزینی با توکن جدید
    localStorage.setItem("accessToken", Token);
    Api.defaults.headers.Authorization = `Bearer ${Token}`;

    return response.data; // برمی‌گردونه اطلاعات جدید کاربر و توکن
  } catch (error) {
    throw new Error(
      error.response?.data?.Message || "❌ خطا در تایید کد یا ورود."
    );
  }
};

// // در services/Api.jsx
// export const verifyOtp = async (phone, otp, name) => {
//   try {
//     const response = await Api.post("/Customer/login-or-register", {
//       PhoneNumber: phone,
//       Code: otp,
//       FullName: name,
//     });
//     return response.data;
//   } catch (error) {
//     throw new Error(error.response?.data?.Message || "❌ خطا در تایید کد.");
//   }
// };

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
