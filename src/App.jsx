import React, { useEffect, lazy, Suspense, SuspenseList } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getGuestToken } from "./redux/auth/authThunks.js";
import { ToastContainer } from "react-toastify";
import { Route, Routes, useNavigate } from "react-router-dom";
import { App as CapacitorApp } from '@capacitor/app';
import Providers from "./Providers.jsx";
import ProtectedRoute from "./components/protectedRoute/ProtectedRoute";
import PageLoader from "./components/spinner/PageLoader";
import GlobalLoader from "./components/spinner/GlobalLoader";
import ScrollToTop from "./services/ScrollToTop.jsx";
import ErrorBoundary from "./components/errors/ErrorBoundary.jsx";
import NProgressLoader from "./services/NProgressLoader.jsx";
import { setupAxiosInterceptors } from "./services/setupAxiosInterceptors.jsx";
import PublicRouteLogin from "./components/protectedRoute/PublicRouteLogin.jsx";
import PublicRouteLoginU from "./components/protectedRoute/PublicRouteLoginU.jsx";
import PublicRouteLoginD from "./components/protectedRoute/PublicRouteLoginD.jsx";
import NetworkStatus from "./services/NetworkStatus.jsx";
import PaymentVerify from "./components/payment/PaymentVerify.jsx";
import PaymentVerifyBankMelli from "./components/payment/PaymentVerifyBankMelli.jsx";
import PaymentFailed from "./components/payment/PaymentFailed.jsx";
import "react-toastify/dist/ReactToastify.css";
import "./index.css";
import "./App.css";
import { jwtDecode } from "jwt-decode";
import InvoiceWrapper from "./components/customer/InvoiceWrapper.jsx";
import AppLayout from "./components/layouts/AppLayout.jsx";
// Lazy-loaded pages
const Home = lazy(() => import("./pages/home/Home"));
const ContactUs = lazy(() => import("./pages/contact/ContactUs.jsx"));
const AboutUs = lazy(() => import("./pages/about/AboutUs.jsx"));
const FAQSection = lazy(() => import("./pages/FAQ/FAQSection.jsx"));
const News = lazy(() => import("./pages/articles/NewsPage.jsx"));
const TechnologyIntro = lazy(() =>
  import("./pages/technology/TechnologyIntro.jsx")
);
const RepairForm = lazy(() => import("./pages/repairForm/RepairForm"));
const Login = lazy(() => import("./components/auth/Login"));
const LoginU = lazy(() => import("./components/authUser/LoginU"));
const LoginD = lazy(() => import("./components/authDelivery/CourierLogin"));
const Register = lazy(() => import("./components/auth/Register"));
const OTPVerify = lazy(() => import("./components/auth/OTPVerify"));
const PaymentSuccess = lazy(() =>
  import("./components/payment/PaymentSuccess")
);
const DashboardRoutes = lazy(() => import("./DashboardRoutes"));
const PaymentGuide = lazy(() => import("./pages/payment/PaymentGuide.jsx"));
const Projects = lazy(() => import("./pages/projects/Projects.jsx"));
const NotFound = lazy(() => import("./pages/notFound/NotFound.jsx"));
const ForbiddenPage = lazy(() => import("./pages/notFound/ForbiddenPage.jsx"));
const ServerErrorPage = lazy(() =>
  import("./pages/notFound/ServerErrorPage.jsx")
);
const TechLandingPage = lazy(() =>
  import("./pages/techLandingPage/TechLandingPage")
);
const DeliveryLandingPage = lazy(() =>
  import("./pages/deliveryLandingPage/DeliveryLandingPage")
);
const UserDashboard = lazy(() => import("./pages/userDashboard/UserDashboard"));
const TermsAndConditions = lazy(() =>
  import("./pages/rules/TermsAndConditions.jsx")
);
const DeliveryDashboard = lazy(() =>
  import("./components/delivery/DeliveryDashboard.jsx")
);
const OrdersDelivery = lazy(() =>
  import("./components/delivery/TodayOrders.jsx")
);
const PastOrders = lazy(() => import("./components/delivery/PastOrders.jsx"));
const FutureOrders = lazy(() =>
  import("./components/delivery/FutureOrders.jsx")
);
const ProfileDelivery = lazy(() =>
  import("./components/delivery/ProfileDelivery.jsx")
);
const QrCode = lazy(() =>
  import("./components/qrcodeScanner/BatchQrScanner.jsx")
);
const Instruction = lazy(() =>
  import("./pages/instruction/Instruction.jsx")
);
const Optimize = lazy(() => import("./components/delivery/Optimize.jsx"));
const DashboardHome = lazy(() =>
  import("./components/delivery/DashboardHome.jsx")
);
const PrivacyPolicy = lazy(() => import("./pages/rules/PrivacyPolicy.jsx"));

function App() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const token = useSelector((state) => state.auth.token);
  const getCookie = (name) => {
    const match = document.cookie.match(
      new RegExp("(^| )" + name + "=([^;]+)")
    );
    return match ? match[2] : null;
  };

  // console.log("Redux token:", token);
  // console.log("Local token:", localStorage.getItem("accessToken"));

  useEffect(() => {
    const ensureGuest = async () => {
      const token = getCookie("accessToken");
      const name = localStorage.getItem("name");
      const guest = localStorage.getItem("guest");

      const valid = token && isTokenValid(token);

      if (!valid || !name || !guest) {
        // 🧹 پاک کردن داده‌های قبلی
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

useEffect(() => {
  let listener;

  const setupListener = async () => {
    listener = await CapacitorApp.addListener("backButton", ({ canGoBack }) => {
      if (canGoBack) {
        window.history.back();
      } else {
        CapacitorApp.exitApp();
      }
    });
  };

  setupListener();

  return () => {
    listener && listener.remove(); 
  };
}, []);


  return (
    <>
      <Providers>
        <ScrollToTop />
        <GlobalLoader />
        <NProgressLoader />
        <NetworkStatus />
        <AppLayout>
        {/* //    <ErrorBoundary> */}
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/repair" element={<RepairForm />} />
            <Route path="/verify-otp" element={<OTPVerify />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/faq" element={<FAQSection />} />
            <Route path="/news" element={<News />} />
            <Route path="/technology" element={<TechnologyIntro />} />
            <Route path="/instruction" element={<Instruction />} />
            <Route
              path="/payment/verify/zarinpal"
              element={<PaymentVerify />}
            />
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

            <Route
              path="/login-technician"
              element={
                <PublicRouteLogin>
                  <Login />
                </PublicRouteLogin>
              }
            />
            {/* <Route
              path="/register"
              element={
                <PublicRouteLogin>
                  <Register />
                </PublicRouteLogin>
              }
            /> */}
            <Route
              path="/login-customer"
              element={
                <PublicRouteLoginU>
                  <LoginU />
                </PublicRouteLoginU>
              }
            />
            <Route
              path="/login-courier"
              element={
                <PublicRouteLoginD>
                  <LoginD />
                </PublicRouteLoginD>
              }
            />

            {/* Protected Routes */}
            <Route element={<ProtectedRoute />}>
              <Route path="/dashboard/*" element={<DashboardRoutes />} />
            </Route>

            <Route element={<ProtectedRoute />}>
              <Route path="/user-dashboard/*" element={<UserDashboard />} />
            </Route>

            {/* <Route element={<ProtectedRoute />}>
              <Route
                path="/delivery-dashboard/*"
                element={<DeliveryDashboard />}
              />
              <Route path="/ordersDelivery" element={<Orders />} />
              <Route path="/profileDelivery" element={<ProfileDelivery />} />
              <Route path="/qr-code" element={<QrCode />} />
            </Route> */}
            <Route element={<ProtectedRoute />}>
              <Route path="/delivery-dashboard" element={<DeliveryDashboard />}>
                <Route index element={<DashboardHome />} />
                <Route path="ordersDelivery" element={<OrdersDelivery />} />
                <Route path="profileDelivery" element={<ProfileDelivery />} />
                <Route path="qr-code" element={<QrCode />} />
                <Route path="past" element={<PastOrders />} />
                <Route path="future" element={<FutureOrders />} />
                <Route path="optimize" element={<Optimize />} />
              </Route>
            </Route>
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
          autoClose={4000}
          draggable={false}
          pauseOnHover={true}
          closeButton={true}
        />
        </AppLayout>
      </Providers>
    </>
  );
}

export default App;
