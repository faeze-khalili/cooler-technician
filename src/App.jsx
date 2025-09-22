import React, { useEffect, lazy, Suspense, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getGuestToken } from "./redux/auth/authThunks.js";
import { ToastContainer } from "react-toastify";
import { Route, Routes, useNavigate } from "react-router-dom";
import { App as CapacitorApp } from "@capacitor/app";
import Providers from "./Providers.jsx";
import ProtectedRoute from "./components/protectedRoute/ProtectedRoute";
import PageLoader from "./components/spinner/PageLoader";
import GlobalLoader from "./components/spinner/GlobalLoader";
import ScrollToTop from "./services/ScrollToTop.jsx";
import ErrorBoundary from "./components/errors/ErrorBoundary.jsx";
import NProgressLoader from "./services/NProgressLoader.jsx";
import { setupAxiosInterceptors } from "./services/setupAxiosInterceptors.jsx";
import NetworkStatus from "./services/NetworkStatus.jsx";
import { jwtDecode } from "jwt-decode";
import Layout from "./components/layouts/AppLayout.jsx";
import "react-toastify/dist/ReactToastify.css";
import "./index.css";
import "./App.css";

// 🟢 UI از فیگما
import { SplashScreen } from "./components/splashScreen/SplashScreen.jsx";
import LoginApp from "./components/auth/LoginApp.jsx";
import TechnicianDashboard from "./pages/dashboard/DashboardHome.jsx";
import NewOrderScreen from "./pages/dashboard/Orders.jsx";
import OrderHistory from "./pages/dashboard/PastOrders.jsx";
import WorkingZones from "./pages/dashboard/ServiceAreaSelector.jsx";
import TechnicianProfile from "./pages/dashboard/Profile.jsx";
import NotificationsCenter from "./pages/dashboard/Settings.jsx";

// 🟡 Lazy-loaded pages قدیمی
const PaymentVerify = lazy(() =>
  import("./components/payment/PaymentVerify.jsx")
);
const PaymentVerifyBankMelli = lazy(() =>
  import("./components/payment/PaymentVerifyBankMelli.jsx")
);
const PaymentFailed = lazy(() =>
  import("./components/payment/PaymentFailed.jsx")
);
const PaymentSuccess = lazy(() =>
  import("./components/payment/PaymentSuccess.jsx")
);
const Projects = lazy(() => import("./pages/projects/Projects.jsx"));
const PaymentGuide = lazy(() => import("./pages/payment/PaymentGuide.jsx"));
const TechLandingPage = lazy(() =>
  import("./pages/techLandingPage/TechLandingPage.jsx")
);
const DeliveryLandingPage = lazy(() =>
  import("./pages/deliveryLandingPage/DeliveryLandingPage.jsx")
);
const InvoiceWrapper = lazy(() =>
  import("./components/customer/InvoiceWrapper.jsx")
);
const DashboardRoutes = lazy(() => import("./DashboardRoutes"));
const TermsAndConditions = lazy(() =>
  import("./pages/rules/TermsAndConditions.jsx")
);
const PrivacyPolicy = lazy(() => import("./pages/rules/PrivacyPolicy.jsx"));
const NotFound = lazy(() => import("./pages/notFound/NotFound.jsx"));
const ForbiddenPage = lazy(() => import("./pages/notFound/ForbiddenPage.jsx"));
const ServerErrorPage = lazy(() =>
  import("./pages/notFound/ServerErrorPage.jsx")
);

function App() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const token = useSelector((state) => state.auth.token);


  // 🟢 کنترل اسپلش
  const [showSplash, setShowSplash] = useState(true);

  const getCookie = (name) => {
    const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
    return match ? match[2] : null;
  };

  useEffect(() => {
    const ensureGuest = async () => {
      const token = getCookie("accessToken");
      const name = localStorage.getItem("name");
      const guest = localStorage.getItem("guest");

      const valid = token && isTokenValid(token);
      if (!valid || !name || !guest) {
        // پاک کردن داده‌های قبلی
        document.cookie = "accessToken=; path=/; max-age=0";
        localStorage.removeItem("name");
        localStorage.removeItem("guest");
        localStorage.removeItem("FullName");
        localStorage.removeItem("userInfo");

        const action = await dispatch(getGuestToken());

        if (getGuestToken.fulfilled.match(action)) {
          console.log("✅ Guest data fetched and stored");
        } else {
          console.error("❌ Failed to fetch guest token");
        }
      } else {
        console.log("✔️ Valid token & guest data already exists");
      }
    };

    ensureGuest();
  }, [dispatch]);

  const isTokenValid = (token) => {
    try {
      const decoded = jwtDecode(token);
      return decoded.exp * 1000 > Date.now();
    } catch (err) {
      return false;
    }
  };

  useEffect(() => {
    setupAxiosInterceptors(navigate);
  }, [navigate]);

  // 🟢 Back Button Handling (Android)
  useEffect(() => {
    let listener;
    const setupListener = async () => {
      listener = await CapacitorApp.addListener(
        "backButton",
        ({ canGoBack }) => {
          if (canGoBack) {
            window.history.back();
          } else {
            CapacitorApp.exitApp();
          }
        }
      );
    };
    setupListener();
    return () => {
      listener && listener.remove();
    };
  }, []);

  // 🟢 بعد از ۲.۵ ثانیه از اسپلش به لاگین برو
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  // اگر اسپلش فعاله همون رو نشون بده
  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  return (
    <Providers>
      <ScrollToTop />
      <GlobalLoader />
      <NProgressLoader />
      <NetworkStatus />

      {/* <ErrorBoundary> */}
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* 🟢 وقتی اسپلش تموم شد → لاگین */}
          <Route path="/login" element={<LoginApp />} />

          {/* --- مسیرهای عمومی --- */}
          <Route path="/payment/verify/zarinpal" element={<PaymentVerify />} />
          <Route
            path="/payment/verify/bankmelli"
            element={<PaymentVerifyBankMelli />}
          />
          <Route path="/payment-success" element={<PaymentSuccess />} />
          <Route path="/payment-failed" element={<PaymentFailed />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/paymentguide" element={<PaymentGuide />} />
          <Route path="/technician" element={<TechLandingPage />} />
          <Route path="/delivery" element={<DeliveryLandingPage />} />
          <Route path="/invoice/:id" element={<InvoiceWrapper />} />
          <Route
            path="/terms-and-conditions"
            element={<TermsAndConditions />}
          />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Layout />}>
              <Route index element={<TechnicianDashboard />} />
              <Route path="dashboard" element={<TechnicianDashboard />} />
              <Route path="orders" element={<NewOrderScreen />} />
              <Route path="history" element={<OrderHistory />} />
              <Route path="zones" element={<WorkingZones />} />
              <Route path="profile" element={<TechnicianProfile />} />
              <Route path="notifications" element={<NotificationsCenter />} />

              <Route path="dashboard/*" element={<DashboardRoutes />} />
            </Route>
          </Route>

          {/* --- صفحات خطا --- */}
          <Route path="/server-error" element={<ServerErrorPage />} />
          <Route path="/forbidden" element={<ForbiddenPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      {/* </ErrorBoundary> */}

      <ToastContainer
        position="top-center"
        autoClose={4000}
        draggable={false}
        pauseOnHover={true}
        closeButton={true}
      />
    </Providers>
  );
}

export default App;
