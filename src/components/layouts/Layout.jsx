import React, { useState, useEffect } from "react";
import Sidebar from "../sidebar/Sidebar";
import HeaderDashboard from "../navbar/HeaderDashboard";
import { Outlet } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchTechnicianProfile } from "../../redux/slices/profileSlice";

const Layout = () => {
  const dispatch = useDispatch();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const profile = useSelector((state) => state.profile.data);

  // برای نگه داشتن تایمر
  const [refreshIntervalId, setRefreshIntervalId] = useState(null);

  useEffect(() => {
    if (!profile) {
      dispatch(fetchTechnicianProfile());
    }

    // هر ۵ دقیقه پروفایل رو رفرش کن (300000 میلی‌ثانیه = 5 دقیقه)
    const intervalId = setInterval(() => {
      if (navigator.onLine) {
        dispatch(fetchTechnicianProfile());
        console.log("⏳ پروفایل به صورت خودکار رفرش شد");
      } else {
        console.log("⚡ کاربر آفلاینه، رفرش انجام نشد");
      }
    }, 300000); // هر ۵ دقیقه

    setRefreshIntervalId(intervalId);

    // Cleanup => وقتی Layout حذف شد یا کاربر لاگ‌اوت کرد
    return () => clearInterval(intervalId);
  }, [dispatch, profile]);

  const toggleSidebar = () => setIsSidebarOpen(prev => !prev);
  const closeSidebar = () => setIsSidebarOpen(false);

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    clearInterval(refreshIntervalId); // ✅ تایمر رو خاموش کن
    window.location.href = "/login";
  };

  return (
    <div className="flex h-screen bg-blue-50">
      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full bg-gradient-to-r from-blue-950 to-blue-900 shadow-lg z-30 transition-transform duration-300 ${
          isSidebarOpen ? "translate-x-0" : "translate-x-full"
        } md:translate-x-0 md:w-64`}
      >
        <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} closeSidebar={closeSidebar} />
      </div>

      {/* Overlay برای موبایل */}
      {isSidebarOpen && (
        <div
          className="fixed top-0 inset-0 bg-gradient-to-r from-blue-950 to-blue-900 opacity-50 z-20 md:hidden"
          onClick={toggleSidebar}
        ></div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col transition-all duration-300 md:pr-64">
        <HeaderDashboard toggleSidebar={toggleSidebar} onLogout={handleLogout} />
        <main className="flex-1 p-6 mt-4 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
