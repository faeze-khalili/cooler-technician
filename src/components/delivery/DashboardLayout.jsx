import React, { useState } from "react";
import Sidebar from "./SidebarDelivery";
import { Outlet } from "react-router-dom";
import HeaderDelivery from "../navbar/HeaderDelivery";
import "devextreme/dist/css/dx.light.css";

const DashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);
  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <div className="flex h-screen overflow-hidden bg-blue-50" dir="rtl">
      {/* Sidebar wrapper */}
      <div className="fixed inset-y-0 right-0 z-50 md:static md:translate-x-0 transition-transform duration-300 ease-in-out">
        <Sidebar isOpen={isSidebarOpen} closeSidebar={closeSidebar} />
      </div>

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-40 md:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <HeaderDelivery toggleSidebar={toggleSidebar} />
        <main className="flex-1 overflow-y-auto p-2 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
