
import React, { createContext, useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import Api from "../services/Api"; 

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

//پاک بشه
   useEffect(() => {
    if (process.env.NODE_ENV === "development") {
      // 👇 مقدار فیک برای تست بدون بک‌اند
      console.log("📢 حالت تست: تنظیم `user` فیک برای توسعه");
      setUser({ id: 1, name: "ویانا", phone: "09123456789" });
      setLoading(false);
    } else {
      checkLoginStatus();
    }
  }, []);

//تا اینجا
  useEffect(() => {
    const abortController = new AbortController();
    checkLoginStatus(abortController.signal);
    return () => abortController.abort();
  }, []);

  // 📌 بررسی وضعیت ورود کاربر
  const checkLoginStatus = async (signal) => {

//حدف بشه
if (process.env.NODE_ENV === "development") {
  return;
}
//تا اینجا

    try {
      const response = await Api.get("/auth/me", { signal });
      setUser(response.data.user);
    } catch (error) {
      console.warn("⚠️ کاربر لاگین نیست یا توکن نامعتبر است.");
      setUser(null);
      await refreshAccessToken(); // 🚀 توکن جدید بگیر، اگه نامعتبر بود کاربر باید لاگین کنه
    }
    setLoading(false);
  };

  // 📌 ورود کاربر با OTP
  const login = async (phone, otp) => {
//حذف
if (process.env.NODE_ENV === "development") {
  console.log("📢 حالت تست: ورود فیک انجام شد!");
  setUser({ id: 1, name: "کاربر تستی", phone });
  navigate("/dashboard");
  return;
}
//تا اینجا



    try {
      const response = await Api.post("/otpVerify", { phone, otp });
      console.log("✅ ورود موفق، اطلاعات کاربر:", response.data.user);

      setUser(response.data.user);
      Api.defaults.headers.Authorization = `Bearer ${response.data.accessToken}`; // 👈 آپدیت axios
      navigate("/dashboard");
    } catch (error) {
      console.error("❌ خطا در ورود:", error.response?.data?.message || error.message);
      throw new Error("ورود ناموفق بود.");
    }
  };

  // 📌 تمدید Access Token
  const refreshAccessToken = async () => {
    try {
      const response = await Api.post("/auth/refresh");
    
      console.log("🔄 دریافت توکن جدید:", response.data.accessToken);

     
      Api.defaults.headers.Authorization = `Bearer ${response.data.accessToken}`; // 👈 آپدیت axios

      await checkLoginStatus(); // 🚀 بعد از دریافت توکن، اطلاعات کاربر را بررسی کن
      return response.data.accessToken;
    } catch (error) {
      console.warn("🚨 خطای رفرش توکن، کاربر به صفحه ورود هدایت می‌شود.");
      logout();
      return null;
    }
  };

  // 📌 خروج از حساب کاربری
  const logout = async () => {
    console.log("🚨 `logout` اجرا شد!");

    try {
      await Api.post("/auth/logout");
    } catch (error) {
      console.warn("❗ خروج از حساب موفق نبود:", error.message);
    }
    setUser(null);
    Api.defaults.headers.Authorization = null; // 👈 پاک کردن توکن از axios
    navigate("/login");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, refreshAccessToken, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

