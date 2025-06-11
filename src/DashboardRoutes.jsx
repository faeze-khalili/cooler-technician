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
const Settings = lazy(() => import("./pages/dashboard/Settings"));
const ServiceAreas = lazy(() => import("./pages/dashboard/ServiceAreaSelector"));

const TechnicianStats = lazy(() => import("./pages/dashboard/TechnicianStats"));

import Order1 from "./pages/dashboard/Orders1"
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
            <Route path="settings" element={<Settings />} />
            <Route path="serviceAreas" element={<ServiceAreas />} />
            <Route path="stats" element={<TechnicianStats />} />
            <Route path="Order1" element={<Order1 />} />
            <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
      </Suspense>
  );
};

export default DashboardRoutes;
