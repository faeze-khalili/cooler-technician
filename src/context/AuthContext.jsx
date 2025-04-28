import React, { createContext, useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import Api, { API_BASE_URL, loginOrRegisterTechLog, loginOrRegisterCusLog } from "../services/Api";
import { jwtDecode } from "jwt-decode";

export const AuthContext = createContext();




export const initUserFromToken = () => {
  const token = localStorage.getItem("accessToken");
  if (!token) return null;

  try {
    const decoded = jwtDecode(token);
    const fullName = decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"];
    const userId = decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"];
    const role = decoded["XafSecurity"];
    return {
      UserId: userId,
      fullName,
      token,
      role,
    };
  } catch (e) {
    console.warn("توکن معتبر نیست:", e.message);
    return null;
  }
};


export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  


  // const fetchProfile = async (token) => {
  //   try {
  //     Api.defaults.headers.Authorization = `Bearer ${token}`;
  //     const response = await Api.get(
  //       `${API_BASE_URL}/Technician/profile`
  //     );
  //     console.log("✅ پاسخ پروفایل:", response.data);
  //     setUser({ ...response.data, token });
  //   } catch (err) {
  //     console.error("❌ خطا در گرفتن پروفایل:", err.message);
  //     // localStorage.removeItem("accessToken");
  //     // setUser(null);
  //     // navigate("/login");
  //     throw new Error("خطا در دریافت پروفایل. لطفاً دوباره تلاش کنید.");
  //   }
  // };

  useEffect(() => {
    const initializeAuth = async () => {
      const token = localStorage.getItem("accessToken");
      const isGuest = localStorage.getItem("guest") === "true";
  
      if (token && token.length > 20 && token !== "undefined") {
        Api.defaults.headers.Authorization = `Bearer ${token}`;
  
        if (!isGuest) {
          const cachedUser = localStorage.getItem("userInfo");
          if (!user && cachedUser) {
            const parsed = JSON.parse(cachedUser);
            setUser({ ...parsed, token });
            console.log("🧠 اطلاعات یوزر از کش ست شد (در کانتکست):", parsed);
          }
  
          try {
            console.log("✅ تلاش برای fetchProfile...");
            // await fetchProfile(token);
          } catch (err) {
            console.warn("⚠️ خطا در fetchProfile ولی اطلاعات کش‌شده داریم.");
          }
        } else {
          console.log("🟡 توکن مهمان هست، fetchProfile نمی‌زنیم");
        }
      } else {
        console.log("🆕 توکن وجود نداره یا نامعتبره. درخواست توکن مهمان...");
        await getGuestToken();
      }
  
      setLoading(false);
    };
  
    initializeAuth();
  }, []);
  
  
  

  useEffect(() => {
    const handleOffline = () => {
      alert("📴 اتصال اینترنت شما قطع شده است. لطفاً بررسی کنید.");
    };

    window.addEventListener("offline", handleOffline);
    return () => window.removeEventListener("offline", handleOffline);
  }, []);

  const login = async (phone, otp) => {
    try {
      const data = await loginOrRegisterTechLog({ phone, otp });
      console.log("📲 داده دریافتی:", data);
  
      const {
        TechnicianId,
        Token,
        FullName = "",
        IsActive = false,
        NeedsApproval = false,
      } = data;
  
      if (!TechnicianId || !Token) {
        console.error("❗ اطلاعات ناقص:", data);
        throw new Error("اطلاعات کاربر ناقص است.");
      }
  
      const userPayload = {
        id: TechnicianId,
        token: Token,
        fullName: FullName,
        phone,
        IsActive,
        NeedsApproval,
      };
  
      localStorage.setItem("accessToken", Token);
      localStorage.setItem("guest", "false");
      localStorage.setItem("userInfo", JSON.stringify(userPayload));
  
      setUser(userPayload);
  
      if (data.Message) {
        alert("📢 " + data.Message);
      }
  
      console.log("✅ لاگین موفق:", userPayload);
      navigate("/dashboard");
  
    } catch (error) {
      console.error("❌ خطا در ورود:", error.message);
      alert("🚫 خطایی در ورود پیش آمده. لطفا مجددا تلاش کنید.");
    }
  };
  const loginU = async (phone, otp) => {
    try {
      const data = await loginOrRegisterCusLog({ phone, otp });
      console.log("📲 داده دریافتی:", data);
  
      const {
        UserId,
        Token,
        Message,
        FullName = "",
        // IsActive = false,
        // NeedsApproval = false,
      } = data;
  
      if (!Token) {
        console.error("❗ اطلاعات ناقص:", data);
        throw new Error("اطلاعات کاربر ناقص است.");
      }
  
      const userPayload = {
        UserId: UserId,
        token: Token,
        fullName: FullName,
        phone,
        
      };
  
      localStorage.setItem("accessToken", Token);
      localStorage.setItem("guest", "false");
      localStorage.setItem("userInfo", JSON.stringify(userPayload));
  
      setUser(userPayload);
  
      if (data.Message) {
        alert("📢 " + data.Message);
      }
  
      console.log("✅ لاگین موفق:", userPayload);
      navigate("/user-dashboard");
  
    } catch (error) {
      console.error("❌ خطا در ورود:", error.message);
      alert("🚫 خطایی در ورود پیش آمده. لطفا مجددا تلاش کنید.");
    }
  };
  
  
  // دریافت توکن مهمان (Guest Token)
  const getGuestToken = async () => {
    let token = localStorage.getItem("accessToken");
    if (!token || token === "undefined" || token.length < 20) {
      console.log("🔄 درخواست توکن مهمان (قبلی نامعتبر بود)...");
      try {
        const response = await Api.post(
          `${API_BASE_URL}/Authentication/Authenticate`,
          {
            UserName: "admin",
            Password: "",
          }
        );
        console.log("✅ توکن مهمان دریافت شد:", response.data);
        localStorage.setItem("accessToken", response.data);
        localStorage.setItem("guest", "true");

        Api.defaults.headers.Authorization = `Bearer ${response.data}`;
      } catch (error) {
        console.error(
          "❌ خطا در دریافت توکن مهمان:",
          error.response?.data || error.message
        );
      }
    } else {
      console.log("🔹 توکن از قبل معتبر است:", token);
    }
  };
  const logout = async () => {
    console.log("🚨 logout اجرا شد!");
    setUser(null);
    localStorage.removeItem("accessToken");
    localStorage.setItem("guest", "true"); 
    localStorage.removeItem("userInfo")
    Api.defaults.headers.Authorization = null;

    await getGuestToken();

    navigate("/login");
  };

  const logoutU = async () => {
    console.log("🚨 logout اجرا شد!");
    setUser(null);
    localStorage.removeItem("accessToken");
    localStorage.setItem("guest", "true"); 
    localStorage.removeItem("userInfo")
    Api.defaults.headers.Authorization = null;

    await getGuestToken();

    navigate("/loginU");
  };

  return (
    <AuthContext.Provider value={{ user, setUser, login, logout, loading, loginU, logoutU }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
