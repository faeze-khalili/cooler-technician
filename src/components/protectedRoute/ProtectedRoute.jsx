
// import { Navigate, Outlet, useLocation } from "react-router-dom";
// import { useSelector } from "react-redux";
// import { toast } from "react-toastify";


// const guestToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1laWRlbnRpZmllciI6IjU5ZDU3MWZiLWM2ZDQtNDc5OS1hYzQ3LTI3NjIxZGQ0YTZiZiIsIlhhZlNlY3VyaXR5QXV0aFBhc3NlZCI6IlhhZlNlY3VyaXR5QXV0aFBhc3NlZCIsImh0dHA6Ly9zY2hlbWFzLnhtbHNvYXAub3JnL3dzLzIwMDUvMDUvaWRlbnRpdHkvY2xhaW1zL25hbWUiOiJBZG1pbiIsIlhhZlNlY3VyaXR5IjoiWGFmU2VjdXJpdHkiLCJYYWZMb2dvblBhcmFtcyI6InExWUtMVTR0OGt2TVRWV3lVa3BNeWMzTVU5SlJDa2dzTGk3UEwwb0JDaW5WQWdBPSIsImV4cCI6MTc0NjYyNjgzNH0.j4LwjsExs9FvixHLtb_D9Busy0ftTN7tEuO3G8tM1ec";
// let warned = false;
// const ProtectedRoute = () => {
//   const location = useLocation();
//   const token = useSelector((state) => state.auth.token);
  

//   if (!token || token === guestToken) {
//     if (!warned) {
//       warned = true;
//       toast.warning("دسترسی غیرمجاز! لطفاً ابتدا وارد شوید.");
//     }
//     return <Navigate to="/forbidden" state={{ from: location }} replace />;
//   }

//   return <Outlet />;
// };

// export default ProtectedRoute;

import React, { useRef, useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import { getTokenAuthInfo } from "../../utils/authUtils";

const ProtectedRoute = ({ children }) => {
  const location = useLocation();
  const reduxName = useSelector((state) => state.auth.name);
  const { token, name: localName } = getTokenAuthInfo();

  const [shouldRedirect, setShouldRedirect] = useState(false);
  const warnedRef = useRef(false);

  useEffect(() => {
    const isAuthenticated =
      token && reduxName == "guest" && localName == "guest";

    if (isAuthenticated && !warnedRef.current) {
      toast.warning("دسترسی غیرمجاز! لطفاً ابتدا وارد شوید.");
      warnedRef.current = true;
      setShouldRedirect(true);
    }
  }, [token, reduxName, localName]);

  if (shouldRedirect) {
    return <Navigate to="/forbidden" state={{ from: location }} replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;

