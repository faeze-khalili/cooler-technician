import React from "react";
import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/layouts/Layout";

// ✅ Lazy Loading برای صفحات داشبورد
const Dashboard = lazy(() => import("./pages/dashboard/DashboardHome"));

const DashboardSummary = lazy(() => import("./pages/dashboard/DashboardSummary")); 
const Profile = lazy(() => import("./pages/dashboard/Profile"));
const Orders = lazy(() => import("./pages/dashboard/Orders"));
const AssignmentFetcher = lazy(() => import("./pages/dashboard/AssignmentFetcher"));
const PastOrders = lazy(() => import("./pages/dashboard/PastOrders"));
const FutureOrders = lazy(() => import("./pages/dashboard/FutureOrders"));
const CompletedOrders = lazy(() => import("./pages/dashboard/CompletedOrders"));
const Settings = lazy(() => import("./pages/dashboard/Settings"));
const ServiceAreas = lazy(() => import("./pages/dashboard/ServiceAreaSelector"));
const OrdersWithInstallation = React.lazy(() =>
  import("./pages/dashboard/OrdersWithInstallation")
);
const Support = lazy(() => import("./pages/dashboard/Support"));
const TechnicianStats = lazy(() => import("./pages/dashboard/TechnicianStats"));

const DashboardRoutes = () => {
  const NotFound = () => <div>صفحه یافت نشد ❌</div>;

  return (
      <Suspense fallback={<div className="loading">⏳ در حال بارگذاری...</div>}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="dashboardSummary" element={<DashboardSummary />} />
            <Route path="profile" element={<Profile />} />
            <Route path="orders" element={<Orders />} />
            <Route path="assignmentFetcher" element={<AssignmentFetcher />} />
            <Route path="past-orders" element={<PastOrders />} />
            <Route path="future-orders" element={<FutureOrders />} />
            <Route path="OrdersWithInstallation" element={<OrdersWithInstallation />} />
            <Route path="completed-orders" element={<CompletedOrders />} />
            <Route path="settings" element={<Settings />} />
            <Route path="serviceAreas" element={<ServiceAreas />} />
            <Route path="support" element={<Support />} />
            <Route path="stats" element={<TechnicianStats />} />
            <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
      </Suspense>
  );
};

export default DashboardRoutes;
