import React, { useEffect, lazy, Suspense, SuspenseList } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getGuestToken } from "./redux/auth/authThunks.js";
import { ToastContainer } from "react-toastify";
import { Route, Routes, useNavigate } from "react-router-dom";

import Providers from "./Providers.jsx";
import ProtectedRoute from "./components/protectedRoute/ProtectedRoute";
import PageLoader from "./components/spinner/PageLoader";
import GlobalLoader from "./components/spinner/GlobalLoader";
import ScrollToTop from "./services/ScrollToTop.jsx";
import ErrorBoundary from "./components/errors/ErrorBoundary.jsx";
import NProgressLoader from "./services/NProgressLoader.jsx";
import { setupAxiosInterceptors } from "./services/setupAxiosInterceptors.jsx";

import "react-toastify/dist/ReactToastify.css";
import "./index.css";
import "./App.css";

// Lazy-loaded pages
const Home = lazy(() => import("./pages/home/Home"));
const RepairForm = lazy(() => import("./pages/repairForm/RepairForm"));
const Login = lazy(() => import("./components/auth/Login"));
const LoginU = lazy(() => import("./components/authUser/LoginU"));
const LoginD = lazy(() => import("./components/authDelivery/CourierLogin"));
const Register = lazy(() => import("./components/auth/Register"));
const OTPVerify = lazy(() => import("./components/auth/OTPVerify"));
const PaymentSuccess = lazy(() => import("./components/payment/PaymentSuccess"));
const DashboardRoutes = lazy(() => import("./DashboardRoutes"));
const PaymentGuide = lazy(() => import("./pages/payment/PaymentGuide.jsx"));
const Projects = lazy(() => import("./pages/projects/Projects.jsx"));
const NotFound = lazy(() => import("./pages/notFound/NotFound.jsx"));
const ForbiddenPage = lazy(() => import("./pages/notFound/ForbiddenPage.jsx"));
const ServerErrorPage = lazy(() => import("./pages/notFound/ServerErrorPage.jsx"));
const TechLandingPage = lazy(() => import("./pages/techLandingPage/TechLandingPage"));
const DeliveryLandingPage = lazy(() => import("./pages/deliveryLandingPage/DeliveryLandingPage"));
const UserDashboard = lazy(() => import("./pages/userDashboard/UserDashboard"));
const TermsAndConditions = lazy(() => import("./pages/rules/TermsAndConditions.jsx"));
const DeliveryDashboard = lazy(() => import("./pages/deliveryDashboard/DeliveryDashboard.jsx"));

const PrivacyPolicy = lazy(() => import("./pages/rules/PrivacyPolicy.jsx"));


function App() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!isAuthenticated) {
      dispatch(getGuestToken());
    }
  }, [dispatch, isAuthenticated]);

  useEffect(() => {
    setupAxiosInterceptors(navigate);
  }, [navigate]);

  return (
    <>
      <Providers>
        <ScrollToTop />
        <GlobalLoader />
        <NProgressLoader />

        {/* <ErrorBoundary> */}
            <Suspense fallback={<PageLoader />}>
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/repair" element={<RepairForm />} />
                <Route path="/login" element={<Login />} />
                <Route path="/loginU" element={<LoginU />} />
                <Route path="/loginD" element={<LoginD />} />
                <Route path="/register" element={<Register />} />
                <Route path="/verify-otp" element={<OTPVerify />} />
                <Route path="/payment-success" element={<PaymentSuccess />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/paymentguide" element={<PaymentGuide />} />
                <Route path="/technician" element={<TechLandingPage />} />
                <Route path="/delivery" element={<DeliveryLandingPage />} />
                <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />

                {/* Protected Routes */}
                <Route
                  path="/dashboard/*"
                  element={
                    <ProtectedRoute allowedRoles={["technician"]}>
                      <DashboardRoutes />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/user-dashboard/*"
                  element={
                 <ProtectedRoute allowedRoles={["customer"]}>
                      <UserDashboard />
                </ProtectedRoute>
                  }
                />
                <Route
                  path="/delivery-dashboard/*"
                  element={
                     <ProtectedRoute allowedRoles={["delivery"]}>
                      <DeliveryDashboard />
                       </ProtectedRoute> 
                  }
                />

                {/* Error Handling */}
                <Route path="/server-error" element={<ServerErrorPage />} />
                <Route path="/forbidden" element={<ForbiddenPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
        {/* </ErrorBoundary> */}

        {/* Toast */}
        <ToastContainer
          position="top-center"
          autoClose={5000}
          draggable={false}
          pauseOnHover={true}
          closeButton={true}
        />
      </Providers>
    </>
  );
}

export default App;
