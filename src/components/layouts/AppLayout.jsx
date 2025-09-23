import React, { useState, useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { IoNotifications } from "react-icons/io5";
import logoImage from "../../assets/img/ecool-Farsi.png";
import { BottomNavigation } from "../button/BottomNavigation.jsx";
import { useDispatch, useSelector } from "react-redux";
import { fetchTechnicianProfile } from "../../redux/slices/profileSlice";
import "../sidebar/sidebar.css";

export default function AppLayout() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const profile = useSelector((state) => state.profile.data);
  useEffect(() => {
    dispatch(fetchTechnicianProfile());
  }, [dispatch]);

  return (
    <div
      className="min-h-screen mx-auto bg-gradient-to-b from-gray-50 to-gray-100 flex flex-col relative scroll-hidden"
      dir="rtl"
      style={{ minHeight: "100vh", maxHeight: "100vh" }}
    >
      {/* Header with enhanced design */}
      <header className="bg-white/95 backdrop-blur-lg shadow-lg px-5 py-4 flex items-center justify-between border-b border-gray-100/50 relative z-10">
        {/* Logo and Title Section */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-1.5 shadow-md">
            <img
              src={logoImage}
              alt="nXPAX"
              className="w-full h-full object-contain filter brightness-0 invert"
            />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900 leading-tight">
              پنل نصاب‌ها
            </h1>
            <p className="text-xs text-gray-500 leading-none">
              سیستم مدیریت سفارشات
            </p>
          </div>
        </div>

        {/* Notification Button with enhanced design */}
        <button
          onClick={() => navigate("/notifications")}
          className="relative group p-3 text-gray-600 hover:text-blue-600 transition-all duration-300 ease-out rounded-2xl hover:bg-blue-50 active:bg-blue-100 transform hover:scale-105 active:scale-95"
        >
          <div className="relative">
            <IoNotifications className="w-6 h-6 transition-all duration-300 group-hover:animate-pulse" />

            {/* Notification Badge with animation */}
            <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-red-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium shadow-lg animate-bounce">
              3
            </span>

            {/* Ring indicator for new notifications */}
            <div className="absolute -inset-1 bg-red-500/20 rounded-full animate-ping opacity-75"></div>
          </div>
        </button>
      </header>

      {/* Main Content with enhanced styling */}
      <main className="flex-1 overflow-auto bg-gradient-to-b from-gray-50 to-gray-100 relative">
        {/* Content background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,_rgba(0,0,0,0.15)_1px,_transparent_0)] bg-[length:20px_20px]"></div>
        </div>

        {/* Content wrapper */}
        <div className="relative z-10 h-full">
          <Outlet />
        </div>
      </main>

      {/* Enhanced Bottom Navigation */}
      {/* Enhanced Bottom Navigation */}
<div className="safe-area shadow-inner">
  <BottomNavigation />
</div>


      {/* Bottom Safe Area with gradient */}
      <div className="h-8 bg-gradient-to-t from-white to-white/95 backdrop-blur-sm"></div>
    </div>
  );
}
