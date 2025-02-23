import React, { useState } from "react";
import Sidebar from "../sidebar/Sidebar";
import HeaderDashboard from "../navbar/HeaderDashboard";
import { Outlet } from "react-router-dom";
import DashboardHome from "../../pages/dashboard/DashboardHome";
import Profile from "../../pages/dashboard/Profile";

const Layout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // مدیریت باز/بسته بودن سایدبار

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleLogout = () => {
    // حذف توکن و انتقال به صفحه ورود
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div className="flex h-screen bg-blue-50">
      {/* سایدبار */}
      <div
        className={`fixed top-0 right-0 h-full  bg-gradient-to-r from-blue-950 to-blue-900 shadow-lg z-30 transition-transform duration-300 ${
          isSidebarOpen ? "translate-x-0" : "translate-x-full"
        } md:translate-x-0 md:w-64`}
      >
        <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      </div>

      {/* Overlay برای موبایل */}
      {isSidebarOpen && (
        <div
          className="fixed top-0 inset-0 bg-gradient-to-r from-blue-950 to-blue-900 opacity-50 z-20 md:hidden"
          onClick={toggleSidebar}
        ></div>
      )}

      {/* بخش اصلی */}
      <div
        className={`flex-1 flex flex-col transition-all duration-300 md:pr-64`}
      >
        {/* هدر */}
        <HeaderDashboard toggleSidebar={toggleSidebar} onLogout={handleLogout} />

        {/* محتوای اصلی */}
        <main className="flex-1 p-6 mt-4 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
