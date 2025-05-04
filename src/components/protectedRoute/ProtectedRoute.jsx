import React, { useEffect } from "react";
import { Navigate, useLocation } from "react-router-dom";
import ClipLoader from "react-spinners/ClipLoader";
import { toast } from "react-toastify";
import useAuth from "../../hooks/useAuth";

const getDashboardPath = (role) => {
  switch (role) {
    case "customer":
      return "/user-dashboard";
    case "delivery":
      return "/delivery-dashboard";
    case "technician":
      return "/dashboard";
    default:
      return "/forbidden";
  }
};

const getLoginPath = (role) => {
  switch (role) {
    case "customer":
      return "/loginU";
    case "delivery":
      return "/loginD";
    case "technician":
    default:
      return "/login";
  }
};

const ProtectedRoute = ({ allowedRoles = [], children }) => {
  const { isAuthenticated, role, loading } = useAuth();
  const location = useLocation();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      toast.warn("🔐 لطفاً وارد شوید.");
    } else if (!loading && role && allowedRoles.length && !allowedRoles.includes(role)) {
      toast.error("⛔️ شما مجاز به ورود به این بخش نیستید.");
    }
  }, [loading, isAuthenticated, role, allowedRoles]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <ClipLoader size={50} color="#3B82F6" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to={getLoginPath(role)} replace state={{ from: location }} />;
  }

  if (allowedRoles.length && !allowedRoles.includes(role)) {
    return <Navigate to="/forbidden" replace />;
  }

  return children;
};

export default ProtectedRoute;
