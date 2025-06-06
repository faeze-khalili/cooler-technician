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
      {/* Mobile Menu Button */}
      <button
        onClick={toggleSidebar}
        className="fixed top-4 right-4 z-50 p-2 bg-blue-900 text-white rounded-full shadow-lg md:hidden"
        aria-label="باز کردن منو"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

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
        {/* Header */}
        <HeaderDelivery closeSidebar={closeSidebar} />
        <main className="flex-1 max-w-7xl p-6 mt-4 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
