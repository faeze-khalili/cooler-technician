// // src/context/AuthContext.js
// import React, { createContext, useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const navigate = useNavigate();

//   // بررسی وضعیت ورود
//   useEffect(() => {
//     const checkLoginStatus = async () => {
//       try {
//         const response = await axios.get("/api/auth/status", { withCredentials: true });
//         setUser(response.data.user);
//       } catch {
//         setUser(null);
//       }
//     };
//     checkLoginStatus();
//   }, []);

//   const login = (userData) => {
//     setUser(userData);
//   };

//   const logout = async () => {
//     await axios.post("/api/auth/logout", {}, { withCredentials: true });
//     setUser(null);
//     navigate("/login");
//   };

//   return (
//     <AuthContext.Provider value={{ user, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };
import React, { createContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Cookie from "js-cookie"; // مدیریت کوکی‌ها

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // بررسی وضعیت ورود هنگام لود شدن اپلیکیشن
  useEffect(() => {
    const checkLoginStatus = async () => {
      const accessToken = Cookie.get("accessToken");

      if (!accessToken) {
        setUser(null);
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get("http://localhost:8000/auth/me", {
          headers: { Authorization: `Bearer ${accessToken}` },
        });
        setUser(response.data.user);
      } catch (err) {
        if (err.response?.status === 401) {
          await refreshAccessToken();
        } else {
          setUser(null);
        }
      }

      setLoading(false);
    };

    checkLoginStatus();
  }, []);

  // تابع دریافت و ذخیره توکن بعد از ورود
  const login = async (phone, otp) => {
    try {
      const response = await axios.post("http://localhost:8000/otpVerify", { phone, otp });

      const { accessToken, refreshToken, user } = response.data;

      Cookie.set("accessToken", accessToken, { expires: 1 }); // اعتبار ۱ روزه
      Cookie.set("refreshToken", refreshToken, { expires: 7 }); // اعتبار ۷ روزه

      setUser(user);
      navigate("/dashboard");
    } catch (err) {
      throw new Error("ورود ناموفق بود.");
    }
  };

  // تابع برای تمدید Access Token
  const refreshAccessToken = async () => {
    try {
      const refreshToken = Cookie.get("refreshToken");

      if (!refreshToken) {
        logout();
        return;
      }

      const response = await axios.post("http://localhost:8000/auth/refresh", {
        refreshToken,
      });

      Cookie.set("accessToken", response.data.accessToken, { expires: 1 });

      return response.data.accessToken;
    } catch (err) {
      logout();
    }
  };

  // تابع خروج از حساب
  const logout = async () => {
    await axios.post("http://localhost:8000/auth/logout", {}, { withCredentials: true });
    Cookie.remove("accessToken");
    Cookie.remove("refreshToken");
    setUser(null);
    navigate("/login");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, refreshAccessToken, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
