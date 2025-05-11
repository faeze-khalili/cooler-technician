// utils/authUtils.js
import { jwtDecode } from "jwt-decode";

export const getTokenAuthInfo = () => {
  const token = localStorage.getItem("accessToken");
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
