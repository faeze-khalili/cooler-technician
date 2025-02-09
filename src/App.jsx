import "./App.css";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Home from "./pages/home/Home";
import RepairForm from "./pages/repairForm/RepairForm";
import Login from "./components/auth/Login";
import Register from "./components/auth/Register";
import OTPVerification from "./components/auth/OTPVerification";
import PaymentSuccess from "./components/payment/PaymentSuccess"; 
import Dashboard from "./pages/dashboard/DashboardHome";
// import ProtectedRoute from './components/protectedRoute/ProtectedRoute';
import { CityProvider } from "./context/CityContext";
import { LocationProvider } from "./context/LocationContext";
import Profile from "./pages/dashboard/Profile";
import Settings from "./pages/dashboard/Settings";
import Orders from "./pages/dashboard/Orders";
import Support from "./pages/dashboard/Support";
import Layout from "./components/layouts/Layout";
import { ReadinessProvider } from "./context/ReadinessContext";
import CompletedOrders from "./pages/dashboard/CompletedOrders";
import { FormProvider } from "./context/FormContext";
import { RepairProvider } from "./context/RepairContext";
import Rules from "./pages/rules/Rules"
import PaymentGuide from "./pages/payment/PaymentGuide"
import AOS from "aos";
import "aos/dist/aos.css";

AOS.init();


function App() {
  return (
    <>
      <AuthProvider>
        <CityProvider>
          <LocationProvider>
            <FormProvider>
              <RepairProvider>
                <Routes>
                  <Route path="" element={<Home />} />
                  <Route path="/repair" element={<RepairForm />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/payment-success" element={<PaymentSuccess />} /> 
                  <Route path="/rules" element={<Rules />} /> 
                  <Route path="/paymentguide" element={<PaymentGuide />} /> 
                  <Route path="/verify-otp" element={<OTPVerification />} />
                  <Route
                    path="/dashboard/*"
                    element={
                      // <ProtectedRoute>
                      <DashboardRoutes />
                      // </ProtectedRoute>
                    }
                  />
                </Routes>
              </RepairProvider>
            </FormProvider>
          </LocationProvider>
        </CityProvider>
      </AuthProvider>
    </>
  );
}

const DashboardRoutes = () => {
  return (
    <ReadinessProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="profile" element={<Profile />} />
          <Route path="orders" element={<Orders />} />
          <Route path="completed-orders" element={<CompletedOrders />} />
          <Route path="settings" element={<Settings />} />
          <Route path="support" element={<Support />} />
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Route>
      </Routes>
    </ReadinessProvider>
  );
};

export default App;
