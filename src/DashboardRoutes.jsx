import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { ReadinessProvider } from "./context/ReadinessContext";
import Layout from "./components/layouts/Layout";

// ✅ Lazy Loading برای صفحات داشبورد
const Dashboard = lazy(() => import("./pages/dashboard/DashboardHome"));
const Notifications = lazy(() => import("./components/notifications/Notifications"));
const DashboardSummary = lazy(() => import("./pages/dashboard/DashboardSummary"));
const Profile = lazy(() => import("./pages/dashboard/Profile"));
const Orders = lazy(() => import("./pages/dashboard/Orders"));
const CompletedOrders = lazy(() => import("./pages/dashboard/CompletedOrders"));
const Settings = lazy(() => import("./pages/dashboard/Settings"));
const Support = lazy(() => import("./pages/dashboard/Support"));
const TechnicianStats = lazy(() => import("./pages/dashboard/TechnicianStats"));

const DashboardRoutes = () => {
  return (
    <ReadinessProvider>
      <Suspense fallback={<div className="loading">⏳ در حال بارگذاری...</div>}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="dashboardSummary" element={<DashboardSummary />} />
            <Route path="profile" element={<Profile />} />
            <Route path="orders" element={<Orders />} />
            <Route path="completed-orders" element={<CompletedOrders />} />
            <Route path="settings" element={<Settings />} />
            <Route path="support" element={<Support />} />
            <Route path="stats" element={<TechnicianStats />} />
            <Route path="*" element={<Navigate to="/dashboard" />} />
          </Route>
        </Routes>
      </Suspense>
    </ReadinessProvider>
  );
};

export default DashboardRoutes;
