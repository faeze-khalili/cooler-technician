// utils/authUtils.js
import { jwtDecode } from "jwt-decode";
const getCookie = (name) => {
  const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
  return match ? match[2] : null;
};

export const getTokenAuthInfo = () => {
  const token = getCookie("accessToken");

  const name = localStorage.getItem("name");

  try {
    const decoded = token ? jwtDecode(token) : null;
    return {
      token,
      name,
      isAuthenticated: !!token && name !== "guest",
      decoded,
    };
  } catch {
    return {
      token: null,
      name: null,
      isAuthenticated: false,
      decoded: null,
    };
  }
};
