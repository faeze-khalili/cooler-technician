import "./index.css"; 
import "./App.css";
import { useEffect, lazy, Suspense } from "react";
import { Route, Routes, Navigate } from "react-router-dom"; // ✅ اصلاح `import`
import Providers from "./Providers.jsx"; 
import ProtectedRoute from "./components/protectedRoute/ProtectedRoute"; 
import PageLoader from "./components/spinner/PageLoader";
import GlobalLoader from "./components/spinner/GlobalLoader";
import AOS from "aos";
import "aos/dist/aos.css";

// ✅ Lazy Loading برای صفحات سنگین
const Home = lazy(() => import("./pages/home/Home"));
const RepairForm = lazy(() => import("./pages/repairForm/RepairForm"));
const Login = lazy(() => import("./components/auth/Login"));
const Register = lazy(() => import("./components/auth/Register"));
const OTPVerify = lazy(() => import("./components/auth/OTPVerify"));
const PaymentSuccess = lazy(() => import("./components/payment/PaymentSuccess"));
const DashboardRoutes = lazy(() => import("./DashboardRoutes"));
const Rules = lazy(() => import("./pages/rules/Rules"));
const PaymentGuide = lazy(() => import("./pages/payment/PaymentGuide.jsx"));
const Projects = lazy(() => import("./pages/projects/Projects.jsx"));

function App() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true }); 
  }, []);
  

  return (
    <Providers>
      <GlobalLoader /> {/* ✅ `GlobalLoader` همچنان اینجا هست */}
      <Suspense fallback={<div className="text-center text-lg py-10">⏳ لـودینـگ...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/repair" element={<RepairForm />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/payment-success" element={<PaymentSuccess />} />
          <Route path="/rules" element={<Rules />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/paymentguide" element={<PaymentGuide />} />
          <Route path="/verify-otp" element={<OTPVerify />} />

          <Route path="/dashboard/*" element={<ProtectedRoute />}>
            <Route path="*" element={<DashboardRoutes />} />
          </Route>

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Suspense>
      <GlobalLoader />
    </Providers>
  );
}

export default App;
