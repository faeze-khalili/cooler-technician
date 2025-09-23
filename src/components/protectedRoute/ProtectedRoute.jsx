

// import React, { useRef, useEffect, useState } from "react";
// import { Navigate, Outlet, useLocation } from "react-router-dom";
// import { toast } from "react-toastify";
// import { useSelector } from "react-redux";
// import { getTokenAuthInfo } from "../../utils/authUtils";

// const ProtectedRoute = ({ children }) => {
//   const location = useLocation();
//   const reduxName = useSelector((state) => state.auth.name);
//   const { token, name: localName } = getTokenAuthInfo();

//   const [shouldRedirect, setShouldRedirect] = useState(false);
//   const warnedRef = useRef(false);

//   useEffect(() => {
//     const isAuthenticated =
//       token && reduxName == "guest" && localName == "guest";

//     if (isAuthenticated && !warnedRef.current) {
//       toast.warning("دسترسی غیرمجاز! لطفاً ابتدا وارد شوید.");
//       warnedRef.current = true;
//       setShouldRedirect(true);
//     }
//   }, [token, reduxName, localName]);

//   if (shouldRedirect) {
//     return <Navigate to="/login" state={{ from: location }} replace />;
//   }

//   return <Outlet />;
// };

// export default ProtectedRoute;

import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { getTokenAuthInfo } from "../../utils/authUtils";

const ProtectedRoute = () => {
  const location = useLocation();
  const { token } = getTokenAuthInfo();
  console.log("protectToken", token)

  const isValid = token && (() => {
    try {
      const decoded = jwtDecode(token);
      return decoded.exp * 1000 > Date.now();
    } catch {
      return false;
    }
  })();

  if (!isValid) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
