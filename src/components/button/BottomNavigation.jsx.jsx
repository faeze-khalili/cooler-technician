// src/components/BottomNavigation.jsx
import React, { useEffect, useRef } from "react";
import {
  MdDashboard,
  MdAssignment,
  MdHistory,
  MdLocationOn,
  MdPerson,
} from "react-icons/md";
import { useNavigate, useLocation } from "react-router-dom";

export function BottomNavigation() {
  const navigate = useNavigate();
  const location = useLocation();
  const navRef = useRef(null);

  // 🚀 ست کردن ارتفاع در CSS Variable
  useEffect(() => {
    const el = navRef.current;
    if (!el) return;

    const setVar = () => {
      document.documentElement.style.setProperty(
        "--bottom-nav-height",
        `${el.offsetHeight}px`
      );
    };

    setVar();
    const ro = new ResizeObserver(setVar);
    ro.observe(el);

    window.addEventListener("resize", setVar);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", setVar);
    };
  }, []);

  const navItems = [
    { id: "/dashboard", label: "داشبورد", icon: MdDashboard },
    { id: "/orders", label: "سفارشات", icon: MdAssignment },
    { id: "/history", label: "تاریخچه", icon: MdHistory },
    { id: "/zones", label: "مناطق", icon: MdLocationOn },
    { id: "/profile", label: "پروفایل", icon: MdPerson },
  ];

  return (
    <div
      ref={navRef}
      id="bottom-nav"
      className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-lg border-t border-gray-100/50 px-3 py-2 shadow-2xl z-50"
    >
      <div className="flex justify-around items-center max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.id;

          return (
            <button
              key={item.id}
              onClick={() => navigate(item.id)}
              className={`relative flex flex-col items-center space-y-1 py-1 px-4 rounded-2xl transition-all duration-300 ease-out transform active:scale-95 hover:scale-105 ${
                isActive ? "text-blue-600" : "text-gray-400 hover:text-gray-600"
              }`}
            >
              <div
                className={`absolute inset-0 rounded-2xl transition-all duration-300 ease-out ${
                  isActive
                    ? "bg-blue-50 scale-100 opacity-100"
                    : "bg-transparent scale-95 opacity-0"
                }`}
              />
              <div className="relative z-10">
                <Icon
                  className={`w-6 h-6 transition-all duration-300 ease-out ${
                    isActive
                      ? "text-blue-600 animate-bounce"
                      : "text-gray-400 group-hover:text-gray-600"
                  }`}
                />
                <div
                  className={`absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-blue-600 rounded-full transition-all duration-300 ease-out ${
                    isActive ? "scale-100 opacity-100" : "scale-0 opacity-0"
                  }`}
                />
              </div>
              <span
                className={`relative z-10 text-xs font-medium leading-tight transition-all duration-300 ease-out ${
                  isActive
                    ? "text-blue-600 opacity-100 translate-y-0"
                    : "text-gray-400 opacity-70 translate-y-0.5"
                }`}
              >
                {item.label}
              </span>
              <div className="absolute inset-0 rounded-2xl overflow-hidden">
                <div className="absolute inset-0 bg-blue-600/10 rounded-2xl scale-0 transition-transform duration-300 ease-out active:scale-100" />
              </div>
            </button>
          );
        })}
      </div>
      <div className="h-2 bg-transparent" />
    </div>
  );
}
