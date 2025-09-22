import React, { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

const Dashboard = lazy(() => import("./pages/dashboard/DashboardHome"));
const OrderDetailsPage = lazy(() => import("./pages/dashboard/OrderDetailsPage"));

const DashboardRoutes = () => {
  const NotFound = () => <div>صفحه یافت نشد ❌</div>;

  return (
    <Suspense fallback={<div className="loading">⏳ در حال بارگذاری...</div>}>
      <Routes>
        <Route index element={<Dashboard />} />
        <Route path="orders/:orderId" element={<OrderDetailsPage />} />      
        <Route path="*" element={<NotFound />} />    
      </Routes>
    </Suspense>
  );
};

export default DashboardRoutes;
