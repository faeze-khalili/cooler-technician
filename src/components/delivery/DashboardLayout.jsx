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
    <div className="flex h-screen bg-blue-50" dir="rtl">
      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} closeSidebar={closeSidebar} />

      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black opacity-40 z-40 md:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col max-w-7xl transition-all duration-300">
        <HeaderDelivery toggleSidebar={toggleSidebar} />
        <main className="flex-1 max-w-7xl p-6 mt-4 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
