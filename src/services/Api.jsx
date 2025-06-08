import axios from "axios";
import { toast } from "react-toastify";

export const API_BASE_URL = "https://ecoolapi.e-cool.app/api";


const Api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
  // withCredentials: true,
});

Api.interceptors.request.use(
  (config) => {
    if (!navigator.onLine) {
      // toast.error("❌ اتصال به اینترنت برقرار نیست!");
      return Promise.reject(new Error("اتصال اینترنت قطع است."));
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 👉 هندل کردن خطاهای عمومی پاسخ
// Api.interceptors.response.use(
//   (res) => res,
//   (err) => {
//     const status = err.response?.status;
//     const message = err.response?.data?.message || err.message;

//     if (status === 401 || status === 403) {
//       localStorage.removeItem("accessToken");
//       window.location.href = "/login";
//     } else {
//       toast.error(message || "خطایی رخ داده است.");
//     }

//     return Promise.reject(err);
//   }
// );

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
      NeedsApproval,
    } = response.data;

    if (Token) {
      localStorage.removeItem("accessToken");
      localStorage.setItem("accessToken", Token);
      Api.defaults.headers.Authorization = `Bearer ${Token}`;
      localStorage.setItem("guest", "false");
    }

    localStorage.setItem(
      "userInfo",
      JSON.stringify({
        id: TechnicianId,
        fullName: resFullName || "",
        phone: phone,
        IsActive,
        NeedsApproval,
      })
    );

    setUser({
      id: TechnicianId,
      token: Token,
      fullName: resFullName || "",
      phone: phone,
      IsActive: IsActive,
      NeedsApproval: NeedsApproval,
    });

    if (data.Message) {
      toast("📢 " + data.Message);
    }

    return response.data; // برمی‌گردونه اطلاعات جدید کاربر و توکن
  } catch (error) {
    console.error("❌ پاسخ خطای سرور:", error.response?.data || error.message);

    throw new Error(
      error.response?.data?.Message || "❌ خطا در تایید کد یا ورود."
    );
  }
};
// export const loginOrRegisterTechLog = async ({ phone, otp }) => {
//   try {
//     const response = await Api.post(
//       `${API_BASE_URL}/Technician/login-or-register`,
//       {
//         PhoneNumber: phone,
//         Code: otp,
//         FullName: null,
//       }
//     );

//     return response.data;
//   }
// };

export const loginOrRegisterTechLog = async ({ phone, otp }) => {
  const response = await Api.post(
    `${API_BASE_URL}/Technician/login-or-register`,
    {
      PhoneNumber: phone,
      Code: otp,
    }
  );
  return response.data; // باید شامل: TechnicianId, Token, FullName, IsActive, NeedsApproval باشه
};

export const loginOrRegisterCusLog = async ({ phone, otp }) => {
  const response = await Api.post(
    `${API_BASE_URL}/Customer/login-or-register`,
    {
      PhoneNumber: phone,
      Code: otp,
    }
  );
  return response.data; // باید شامل: UserId, Token, FullName
};

export const loginCourier = async ({ Username, Password }) => {
  const response = await Api.post(`${API_BASE_URL}/Courier/login`, {
    PhoneNumber: Username,
    Password: Password,
  });
  console.log("1جواب سرور", response);
  return response;
};

export const registerTechLog = async (formData) => {
  const response = await Api.post(
    `${API_BASE_URL}/Technician/login-or-register`,
    formData
  );
  return response.data; // باید شامل: TechnicianId, Token, FullName
};

export const registerCusLog = async ({ phone, otp, name }) => {
  console.log("📤 ارسال داده به API:3", { phone, otp, name });

  const response = await Api.post(
    `${API_BASE_URL}/Customer/login-or-register`,
    {
      PhoneNumber: phone,
      Code: otp,
      FullName: name,
    }
  );
  console.log("📥 پاسخ از API:222", response.data);
  return response.data;
};

// Api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response?.status === 404) {
//       window.location.href = "/NotFound";
//     }
//     return Promise.reject(error);
//   }
// );

// ❗ پاسخ‌ها: مدیریت 401
// Api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response?.status === 401) {
//       const role = store.getState().auth?.user?.name;
//       let redirectPath = "/login";

//       switch (role) {
//         case "customer":
//           redirectPath = "/loginU";
//           break;
//         case "delivery":
//           redirectPath = "/loginD";
//           break;
//         case "technician":
//           redirectPath = "/login";
//           break;
//         default:
//           redirectPath = "/login";
//       }

//       // 🚀 انتقال به صفحه لاگین مناسب
//       window.location.href = redirectPath;

//       // optionally: logout user in redux
//       store.dispatch(logout());

//       return Promise.reject("شما دسترسی ندارید. به صفحه ورود هدایت شدید.");
//     }

//     return Promise.reject(error);
//   }
//);
export default Api;
