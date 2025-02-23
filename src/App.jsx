// import "./App.css";
// import { useEffect, lazy, Suspense } from "react";
// import {
//   BrowserRouter as Router,
//   Route,
//   Routes,
//   Navigate,
// } from "react-router-dom";
// import { AuthProvider } from "./context/AuthContext";
// import { LoadingProvider, useLoading } from "./context/LoadingContext";
// import PageLoader from "./components/spinner/PageLoader";
// import GlobalLoader from "./components/spinner/GlobalLoader";
// import Home from "./pages/home/Home";
// import RepairForm from "./pages/repairForm/RepairForm";
// import Login from "./components/auth/Login";
// import Register from "./components/auth/Register";
// import OTPVerify from "./components/auth/OTPVerify";
// import PaymentSuccess from "./components/payment/PaymentSuccess";
// import Dashboard from "./pages/dashboard/DashboardHome";
// // import ProtectedRoute from './components/protectedRoute/ProtectedRoute';
// import { CityProvider } from "./context/CityContext";
// import { LocationProvider } from "./context/LocationContext";
// import Profile from "./pages/dashboard/Profile";
// import Settings from "./pages/dashboard/Settings";
// import Orders from "./pages/dashboard/Orders";
// import Support from "./pages/dashboard/Support";
// import Notifications from "./components/notifications/Notifications";
// import DashboardSummary from "./pages/dashboard/DashboardSummary";
// import TechnicianStats from "./pages/dashboard/TechnicianStats";
// import Layout from "./components/layouts/Layout";
// import { ReadinessProvider } from "./context/ReadinessContext";
// import CompletedOrders from "./pages/dashboard/CompletedOrders";
// import { FormProvider } from "./context/FormContext";
// import { RepairProvider } from "./context/RepairContext";
// import { DashboardProvider } from "./context/DashboardContext";
// import Rules from "./pages/rules/Rules";
// import PaymentGuide from "./pages/payment/PaymentGuide";
// import { OrdersProvider } from "./context/OrdersContext";
// import AOS from "aos";
// import "aos/dist/aos.css";
import "./App.css";
import { useEffect, lazy, Suspense } from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { LoadingProvider } from "./context/LoadingContext";
import PageLoader from "./components/spinner/PageLoader";
import GlobalLoader from "./components/spinner/GlobalLoader";
import { CityProvider } from "./context/CityContext";
import { LocationProvider } from "./context/LocationContext";
import { ReadinessProvider } from "./context/ReadinessContext";
import { FormProvider } from "./context/FormContext";
import { RepairProvider } from "./context/RepairContext";
import { DashboardProvider } from "./context/DashboardContext";
import { OrdersProvider } from "./context/OrdersContext";
import AOS from "aos";
import "aos/dist/aos.css";

// ✅ Lazy Loading برای صفحات سنگین
const Home = lazy(() => import("./pages/home/Home"));
const RepairForm = lazy(() => import("./pages/repairForm/RepairForm"));
const Login = lazy(() => import("./components/auth/Login"));
const Register = lazy(() => import("./components/auth/Register"));
const OTPVerify = lazy(() => import("./components/auth/OTPVerify"));
const PaymentSuccess = lazy(() => import("./components/repairSteps/PaymentSucces"));
const DashboardRoutes = lazy(() => import("./DashboardRoutes"));
const Rules = lazy(() => import("./pages/rules/Rules"));
const PaymentGuide = lazy(() => import("./pages/payment/PaymentGuide"));


function App() {
  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <>
      <AuthProvider>
        <LoadingProvider>
          <DashboardProvider>
            <OrdersProvider>
                  <FormProvider>
                    <RepairProvider>
                      <PageLoader />
                      <GlobalLoader />
                      {/* <Routes>
                        <Route path="" element={<Home />} />
                        <Route path="/repair" element={<RepairForm />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route
                          path="/payment-success"
                          element={<PaymentSuccess />}
                        />
                        <Route path="/rules" element={<Rules />} />
                        <Route
                          path="/paymentguide"
                          element={<PaymentGuide />}
                        />
                        <Route path="/verify-otp" element={<OTPVerify />} />
                        <Route
                          path="/dashboard/*"
                          element={
                            // <ProtectedRoute>
                            <DashboardRoutes />
                            // </ProtectedRoute>
                          }
                        />
                      </Routes> */}
                       <Suspense fallback={<div className="loading">⏳ در حال بارگذاری...</div>}>
                      <Routes>
                        <Route path="" element={<Home />} />
                        <Route path="/repair" element={<RepairForm />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/payment-success" element={<PaymentSuccess />} />
                        <Route path="/rules" element={<Rules />} />
                        <Route path="/paymentguide" element={<PaymentGuide />} />
                        <Route path="/verify-otp" element={<OTPVerify />} />
                        <Route path="/dashboard/*" element={<DashboardRoutes />} />
                      </Routes>
                    </Suspense>
                    </RepairProvider>
                  </FormProvider>
            </OrdersProvider>
          </DashboardProvider>
        </LoadingProvider>
      </AuthProvider>
    </>
  );
}

// const DashboardRoutes = () => {
//   return (
//     <ReadinessProvider>
//       <Routes>
//         <Route path="/" element={<Layout />}>
//           <Route index element={<Dashboard />} />
//           <Route path="notifications" element={<Notifications />} />
//           <Route path="dashboardSummary" element={<DashboardRoutes />} />
//           <Route path="profile" element={<Profile />} />
//           <Route path="orders" element={<Orders />} />
//           <Route path="completed-orders" element={<CompletedOrders />} />
//           <Route path="settings" element={<Settings />} />
//           <Route path="support" element={<Support />} />
//           <Route path="stats" element={<TechnicianStats />} />
//           <Route path="*" element={<Navigate to="/dashboard" />} />
//         </Route>
//       </Routes>
//     </ReadinessProvider>
//   );
// };

export default App;
