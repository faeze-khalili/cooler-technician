import React from "react";
import DashboardLayout from "./DashboardLayout"; // مسیر درست خودت
import { Outlet } from "react-router-dom";

const DeliveryDashboard = () => {
  return (
    <DashboardLayout>
      <Outlet />
    </DashboardLayout>
  );
};

export default DeliveryDashboard;
