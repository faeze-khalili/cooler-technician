
import React, { createContext, useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import Api, { API_BASE_URL } from "../services/Api";
import { loginOrRegister } from "../services/Api";


export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // تابع ورود کاربر با OTP
  const login = async (phone, otp, name = "") => {
    // if (process.env.NODE_ENV === "development") {
    //   console.log("📢 حالت تست: ورود فیک انجام شد!");
    //   setUser({ id: 1, name: "کاربر تستی", phone });
    //   navigate("/dashboard");
    //   return;
    // }
    
    try {
      console.log("📌 مرحله دوم شماره ارسال‌شده به سرور:", phone);
      console.log("📌  مرحله دومه", otp);
      const data = await loginOrRegister({ phone, otp, name });
      console.log("✅ ورود موفق، اطلاعات کاربر:", response.data.user);
      setUser(data.user);
      localStorage.setItem("accessToken", data.accessToken);
      Api.defaults.headers.Authorization = `Bearer ${data.accessToken}`; 
      navigate("/dashboard");
    } catch (error) {
      console.error("❌ خطا در ورود:", error.response?.data?.message || error.message);
      throw new Error("ورود ناموفق بود.");
    }
  };

  useEffect(() => {
    // می‌توان یک توکن مهمان دریافت کرد یا وضعیت ورود کاربر را بررسی نمود.
    setLoading(false);
  }, []);  

  // دریافت توکن مهمان (Guest Token)
  const getGuestToken = async () => {
    let token = localStorage.getItem("accessToken");
    if (!token || token === "undefined" || token.length < 20) {
      console.log("🔄 درخواست توکن مهمان (قبلی نامعتبر بود)...");
      try {
        const response = await Api.post(`${API_BASE_URL}/Authentication/Authenticate`, {
          UserName: "AdminAPI",
          Password: "123456",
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

  useEffect(() => {
    getGuestToken();
  } , []);

   

  // // برای تست بدون بک‌اند (حالت توسعه)
  // useEffect(() => {
  //   if (process.env.NODE_ENV === "development") {
  //     console.log("📢 حالت تست: تنظیم کاربر فیک برای توسعه");
  //     setUser({ 
  //       id: 1, 
  //       name: "کاربر تستی", 
  //       phone: "09123456789", 
  //       email: "testuser@example.com" 
  //     });
  //     setLoading(false);
  //     return;
  //   }
  //   getGuestToken().then(() => setLoading(false));
  // }, []);

  // خروج از حساب کاربری (می‌توانید این تابع را گسترش دهید)
  const logout = async () => {
    console.log("🚨 `logout` اجرا شد!");
    setUser(null);
    localStorage.removeItem("accessToken");
    Api.defaults.headers.Authorization = null;
    navigate("/login");
  };

  

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
