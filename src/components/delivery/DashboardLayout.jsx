import React, { useState } from "react";
import Sidebar from "./SidebarDelivery";
import HeaderDashboard from "../navbar/HeaderDelivery";
import { Outlet } from "react-router-dom";

const DashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);
  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <div className="flex h-screen bg-blue-50" dir="rtl">
      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full bg-gradient-to-r from-blue-950 to-blue-900 shadow-lg z-30 transition-transform duration-300 ${
          isSidebarOpen ? "translate-x-0" : "translate-x-full"
        } md:translate-x-0 md:w-64`}
      >
        <Sidebar
          isOpen={isSidebarOpen}
          toggleSidebar={toggleSidebar}
          closeSidebar={closeSidebar}
        />
      </div>

      {/* Overlay for Mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black opacity-40 z-20 md:hidden"
          onClick={toggleSidebar}
        ></div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col transition-all duration-300 md:pr-64">
        <HeaderDashboard toggleSidebar={toggleSidebar} />
        <main className="flex-1 p-4 md:p-6 mt-4 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
