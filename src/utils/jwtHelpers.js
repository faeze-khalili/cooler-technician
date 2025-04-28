import { jwtDecode } from "jwt-decode";

export const initUserFromToken = () => {
  const token = localStorage.getItem("accessToken");
  if (!token) return null;

  try {
    const decoded = jwtDecode(token);
    const name = decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"];
    const id = decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"];
    const role = decoded["XafSecurity"];
    return {
      id,
      fullName: name,
      token,
      role,
    };
  } catch (err) {
    console.warn("❌ Token decode error:", err.message);
    return null;
  }
};
