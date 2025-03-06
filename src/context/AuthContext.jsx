

// import React, { createContext, useState, useEffect, useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import Api, { API_BASE_URL } from "../services/Api"; 

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   // ✅ دریافت توکن مهمان در صورت نیاز
//   const getGuestToken = async () => {
//     const token = localStorage.getItem("accessToken");

//     if (!token) {
//       try {
//         console.log("🔄 ارسال درخواست دریافت توکن مهمان...");
//         const response = await Api.post(`${API_BASE_URL}/Authentication/Authenticate`, {
//           UserName: "Guest",
//           Password: "QtuCRIjq",
//         });

//         if (response.data && response.data.accessToken) {
//           localStorage.setItem("accessToken", response.data.accessToken);
//           console.log("✅ توکن مهمان ذخیره شد:", response.data.accessToken);
//         } else {
//           console.warn("❌ دریافت توکن مهمان ناموفق! پاسخ سرور:", response.data);
//         }
//       } catch (error) {
//         console.error("❌ خطا در دریافت توکن مهمان:", error.response ? error.response.data : error.message);
//       }
//     } else {
//       console.log("🔹 توکن از قبل موجود است:", token);
//     }
//   };

//   useEffect(() => {
//     const checkAuth = async () => {
//       setLoading(true);
//       const token = localStorage.getItem("accessToken");

//       if (!token) {
//         console.log("🔍 توکنی پیدا نشد، دریافت توکن مهمان...");
//         await getGuestToken();
//       }

//       await checkLoginStatus();
//       setLoading(false);
//     };

//     checkAuth();
//   }, []);

// //پاک بشه
//    useEffect(() => {
//     if (process.env.NODE_ENV === "development") {
//       // 👇 مقدار فیک برای تست بدون بک‌اند
//       console.log("📢 حالت تست: تنظیم `user` فیک برای توسعه");
//       setUser({ id: 1, name: "ویانا", phone: "09123456789" });
//       setLoading(false);
//     } else {
//       checkLoginStatus();
//     }
//   }, []);

// //تا اینجا


//   // 📌 بررسی وضعیت ورود کاربر
//   const checkLoginStatus = async () => {
//     try {
//       const response = await Api.get("/auth/me");
//       setUser(response.data.user);
//     } catch (error) {
//       console.warn("⚠️ کاربر لاگین نیست یا توکن نامعتبر است.");
//       setUser(null);
//       await refreshAccessToken(); // 🚀 توکن جدید بگیر، اگه نامعتبر بود کاربر باید لاگین کنه
//     }
//   };

//   // 📌 ورود کاربر با OTP
//   const login = async (phone, otp) => {
//     //حذف
// if (process.env.NODE_ENV === "development") {
//   console.log("📢 حالت تست: ورود فیک انجام شد!");
//   setUser({ id: 1, name: "کاربر تستی", phone });
//   navigate("/dashboard");
//   return;
// }
// //تا اینجا

//     try {
//       const response = await Api.post("/otpVerify", { phone, otp });
//       console.log("✅ ورود موفق، اطلاعات کاربر:", response.data.user);

//       setUser(response.data.user);
//       localStorage.setItem("accessToken", response.data.accessToken);
//       Api.defaults.headers.Authorization = `Bearer ${response.data.accessToken}`; 
//       navigate("/dashboard");
//     } catch (error) {
//       console.error("❌ خطا در ورود:", error.response?.data?.message || error.message);
//       throw new Error("ورود ناموفق بود.");
//     }
//   };

//   // 📌 تمدید Access Token
//   const refreshAccessToken = async () => {
//     try {
//       const response = await Api.post("/auth/refresh");
    
//       console.log("🔄 دریافت توکن جدید:", response.data.accessToken);
//       localStorage.setItem("accessToken", response.data.accessToken);
//       Api.defaults.headers.Authorization = `Bearer ${response.data.accessToken}`;

//       await checkLoginStatus();
//       return response.data.accessToken;
//     } catch (error) {
//       console.warn("🚨 خطای رفرش توکن، استفاده از توکن مهمان...");
//       await getGuestToken();
//       return null;
//     }
//   };

//   // 📌 خروج از حساب کاربری
//   const logout = async () => {
//     console.log("🚨 `logout` اجرا شد!");

//     try {
//       await Api.post("/auth/logout");
//     } catch (error) {
//       console.warn("❗ خروج از حساب موفق نبود:", error.message);
//     }
//     setUser(null);
//     localStorage.removeItem("accessToken");
//     Api.defaults.headers.Authorization = null;
//     navigate("/login");
//   };

//   return (
//     <AuthContext.Provider value={{ user, login, logout, refreshAccessToken, loading }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => useContext(AuthContext);
import React, { createContext, useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import Api, { API_BASE_URL } from "../services/Api"; 

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // تابع ورود کاربر با OTP
  const login = async (phone, otp) => {
    if (process.env.NODE_ENV === "development") {
      console.log("📢 حالت تست: ورود فیک انجام شد!");
      setUser({ id: 1, name: "کاربر تستی", phone });
      navigate("/dashboard");
      return;
    }
    
    try {
      const response = await Api.post("/otpVerify", { phone, otp });
      console.log("✅ ورود موفق، اطلاعات کاربر:", response.data.user);
      setUser(response.data.user);
      localStorage.setItem("accessToken", response.data.accessToken);
      Api.defaults.headers.Authorization = `Bearer ${response.data.accessToken}`; 
      navigate("/dashboard");
    } catch (error) {
      console.error("❌ خطا در ورود:", error.response?.data?.message || error.message);
      throw new Error("ورود ناموفق بود.");
    }
  };

  // دریافت توکن مهمان (Guest Token)
  const getGuestToken = async () => {
    let token = localStorage.getItem("accessToken");
    if (!token || token === "undefined" || token.length < 20) {
      console.log("🔄 درخواست توکن مهمان (قبلی نامعتبر بود)...");
      try {
        const response = await Api.post(`${API_BASE_URL}/Authentication/Authenticate`, {
          UserName: "Guest",
          Password: "QtuCRIjq",
        });
        console.log("✅ توکن مهمان دریافت شد:", response.data);
        localStorage.setItem("accessToken", response.data);
        Api.defaults.headers.Authorization = `Bearer ${response.data}`;
      } catch (error) {
        console.error("❌ خطا در دریافت توکن مهمان:", error.response?.data || error.message);
      }
    } else {
      console.log("🔹 توکن از قبل معتبر است:", token);
    }
  };

  // برای تست بدون بک‌اند (حالت توسعه)
  useEffect(() => {
    if (process.env.NODE_ENV === "development") {
      console.log("📢 حالت تست: تنظیم کاربر فیک برای توسعه");
      setUser({ 
        id: 1, 
        name: "کاربر تستی", 
        phone: "09123456789", 
        email: "testuser@example.com" 
      });
      setLoading(false);
      return;
    }
    getGuestToken().then(() => setLoading(false));
  }, []);

  // خروج از حساب کاربری (می‌توانید این تابع را گسترش دهید)
  const logout = async () => {
    console.log("🚨 `logout` اجرا شد!");
    setUser(null);
    localStorage.removeItem("accessToken");
    Api.defaults.headers.Authorization = null;
    navigate("/login");
  };

  

  return (
    <AuthContext.Provider value={{ user, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
