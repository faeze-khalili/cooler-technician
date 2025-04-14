import "./index.css";
import "./App.css";
import "./styles/devextreme-overrides.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"; 
import { useEffect, lazy, Suspense } from "react";
import { Route, Routes, Navigate } from "react-router-dom"; 
import Providers from "./Providers.jsx";
import ProtectedRoute from "./components/protectedRoute/ProtectedRoute";
import PageLoader from "./components/spinner/PageLoader";
import GlobalLoader from "./components/spinner/GlobalLoader";
import ScrollToTop from "./services/ScrollToTop.jsx";

const Home = lazy(() => import("./pages/home/Home"));
const RepairForm = lazy(() => import("./pages/repairForm/RepairForm"));
const Login = lazy(() => import("./components/auth/Login"));
const LoginU = lazy(() => import("./components/authUser/LoginU"));

const Register = lazy(() => import("./components/auth/Register"));
const OTPVerify = lazy(() => import("./components/auth/OTPVerify"));
const PaymentSuccess = lazy(() =>
  import("./components/payment/PaymentSuccess")
);
const DashboardRoutes = lazy(() => import("./DashboardRoutes"));
const Rules = lazy(() => import("./pages/rules/Rules"));
const PaymentGuide = lazy(() => import("./pages/payment/PaymentGuide.jsx"));
const Projects = lazy(() => import("./pages/projects/Projects.jsx"));
const NotFound = lazy(() => import("./pages/notFound/NotFound.jsx"));
const TechLandingPage = lazy(() =>
  import("./pages/techLandingPage/TechLandingPage")
);

const UserDashboard = lazy(() => import("./pages/userDashboard/UserDashboard"));

function App() {
  return (
    <>
      <Providers>
        <ScrollToTop />
        <GlobalLoader />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/repair" element={<RepairForm />} />
            <Route path="/login" element={<Login />} />
            <Route path="/loginU" element={<LoginU />} />
            <Route path="/register" element={<Register />} />
            <Route path="/payment-success" element={<PaymentSuccess />} />
            <Route path="/rules" element={<Rules />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/paymentguide" element={<PaymentGuide />} />
            <Route path="/verify-otp" element={<OTPVerify />} />
            <Route path="/user-dashboard" element={<UserDashboard />} />
            <Route path="/technician" element={<TechLandingPage />} />

            <Route
              path="/dashboard/*"
              element={
                // <ProtectedRoute>
                <DashboardRoutes />
                // </ProtectedRoute>
              }
            />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Providers>
      <ToastContainer position="top-center" />
    </>
  );
}

export default App;
