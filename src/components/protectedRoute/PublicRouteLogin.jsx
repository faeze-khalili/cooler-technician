import React from "react";
import { Navigate } from "react-router-dom";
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

const PublicRouteLogin = ({ children }) => {
  const { token, name } = getTokenAuthInfo();
  const isAuthenticated = token && isTokenValid(token) && name !== "guest";

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default PublicRouteLogin;
