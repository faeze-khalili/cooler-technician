import { Navigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { jwtDecode } from "jwt-decode";
import { toast } from "react-toastify";
import { useEffect, useState } from "react";
import ClipLoader from "react-spinners/ClipLoader"; // اینجا درست ایمپورت کردیم

const getUserRole = () => {
  try {
    const token = localStorage.getItem("accessToken");
    const storedRole = localStorage.getItem("role");

    if (!token) return null;

    const decoded = jwtDecode(token);
    const isExpired = decoded.exp * 1000 < Date.now();
    if (isExpired) {
      localStorage.clear();
      return null;
    }

    return storedRole || decoded.XafSecurity || "unknown";
  } catch (err) {
    console.warn("🔐 Error reading role from token:", err.message);
    return null;
  }
};

const ProtectedRoute = ({ allowedRoles = [], children }) => {
  const { isAuthenticated } = useSelector((state) => state.auth);
  const location = useLocation();
  const [ready, setReady] = useState(false);
  const [role, setRole] = useState(null);

  useEffect(() => {
    const r = getUserRole();
    setRole(r);
    setReady(true);
  }, []);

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

  if (!ready) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <ClipLoader size={50} color="#3B82F6" />
      </div>
    );
  }

  if (!isAuthenticated || !role) {
    const redirectTo = getLoginPath(role);
    toast.warn("لطفاً ابتدا وارد شوید.");
    return <Navigate to={redirectTo} replace state={{ from: location }} />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(role)) {
    toast.error("شما مجاز به ورود به این بخش نیستید.");
    return <Navigate to="/forbidden" replace />;
  }

  return children;
};

export default ProtectedRoute;
