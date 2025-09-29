import React, { useState, useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { IoLogOutOutline } from "react-icons/io5";
import logoImage from "../../assets/img/ecool-Farsi.png";
import { BottomNavigation } from "../button/BottomNavigation.jsx";
import { useDispatch, useSelector } from "react-redux";
import { fetchTechnicianProfile } from "../../redux/slices/profileSlice";
import { getGuestToken } from "../../redux/auth/authThunks";
import { logout } from "../../redux/auth/authSlice";
import "../sidebar/sidebar.css";

export default function AppLayout() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const profile = useSelector((state) => state.profile.data);
  useEffect(() => {
    dispatch(fetchTechnicianProfile());
  }, [dispatch]);

    const handleLogout = async () => {
    try {
      navigate("/login");
      await dispatch(logout());
      await dispatch(getGuestToken());
    } catch (error) {
      console.error("❌ خطا در خروج:", error);
    }
  };

  return (
      <div
      className="min-h-screen mx-auto bg-gradient-to-b from-gray-50 to-gray-100 flex flex-col relative scroll-hidden"
      dir="rtl"
      style={{ minHeight: "100vh", maxHeight: "100vh" }}
    >
      {/* Top Safe Area */}
      <div className="bg-blue-900 safe-area-top"></div>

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
پنل نصاب            </h1>
            <p className="text-xs text-gray-500 leading-none">
              سیستم مدیریت سفارشات
            </p>
          </div>
        </div>

        {/* Logout Button with enhanced design */}
        <button
          onClick={handleLogout}
          className="relative group p-3 text-red-800 hover:text-red-600 transition-all duration-300 ease-out rounded-2xl hover:bg-red-50 active:bg-red-100 transform hover:scale-105 active:scale-95"
        >
          <div className="relative">
            <IoLogOutOutline className="w-6 h-6 transition-all duration-300 group-hover:rotate-12" />
            
            {/* Hover effect ring */}
            <div className="absolute -inset-1 bg-red-500/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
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
      <div className="safe-area shadow-inner">
        <BottomNavigation />
      </div>

      {/* Bottom Safe Area with blue background */}

      {/* Custom styles for safe areas */}
      <style jsx>{`
        .safe-area-top {
          height: env(safe-area-inset-top);
          min-height: 0;
        }
        
        .safe-area-bottom {
          height: env(safe-area-inset-bottom);
          min-height: 0;
        }
        
        @supports (padding: max(0px)) {
          .safe-area-top {
            height: max(env(safe-area-inset-top), 0px);
          }
          
          .safe-area-bottom {
            height: max(env(safe-area-inset-bottom), 0px);
          }
        }
      `}</style>
    </div>
  );
}
