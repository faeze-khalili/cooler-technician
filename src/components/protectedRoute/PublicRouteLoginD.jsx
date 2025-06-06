import React, { useRef, useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import { getTokenAuthInfo } from "../../utils/authUtils";

const PublicRouteLogin = ({ children }) => {
  const location = useLocation();
  const reduxName = useSelector((state) => state.auth.name);
  const { token, name: localName } = getTokenAuthInfo();

  const [shouldRedirect, setShouldRedirect] = useState(false);
  const warnedRef = useRef(false);

  useEffect(() => {
    const isAuthenticated =
      token && reduxName === "courier" && localName !== "guest";

    if (isAuthenticated && !warnedRef.current) {
      toast.success("ورود به پنل کاربری");
      warnedRef.current = true;
      setShouldRedirect(true);
    }
  }, [token, reduxName, localName]);

  if (shouldRedirect) {
    return <Navigate to="/delivery-dashboard" state={{ from: location }} replace />;
  }

  return children;
};

export default PublicRouteLogin;
