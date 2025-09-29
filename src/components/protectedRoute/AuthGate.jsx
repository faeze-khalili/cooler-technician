import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { SplashScreen } from "../splashScreen/SplashScreen";
import { getTokenAuthInfo } from "../../utils/authUtils";
import { jwtDecode } from "jwt-decode";

const isTokenValid = (token) => {
  try {
    const decoded = jwtDecode(token);
    return decoded.exp * 1000 > Date.now();
  } catch {
    return false;
  }
};

const AuthGate = ({ children }) => {
  const navigate = useNavigate();
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    const { token, name } = getTokenAuthInfo();
    const valid = token && isTokenValid(token) && name !== "guest";

    if (valid) {
      navigate("/", { replace: true });
    }
    // ❗ اگه معتبر نباشه، به login بفرست
    else {
      navigate("/login", { replace: true });
    }

    // 🚀 بعد از تصمیم‌گیری، AuthGate باز بشه
    setCheckingAuth(false);
  }, [navigate]);

  if (checkingAuth) {
    return <SplashScreen />; // لودینگ اولیه
  }

  return children;
};

export default AuthGate;
