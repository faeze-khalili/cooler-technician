// src/components/BottomNavigation.jsx - Snapp Style Floating
import React, { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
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

  useEffect(() => {
    const el = navRef.current;
    if (!el) return;

    const setNavHeight = () => {
      const height = el.getBoundingClientRect().height;
      document.documentElement.style.setProperty('--bottom-nav-height', `${height}px`);
    };

    setNavHeight();
    const resizeObserver = new ResizeObserver(setNavHeight);
    resizeObserver.observe(el);

    return () => resizeObserver.disconnect();
  }, []);

  const navItems = [
    { path: "/", label: "داشبورد", icon: MdDashboard },
    { path: "/orders", label: "سفارشات", icon: MdAssignment },
    { path: "/history", label: "تاریخچه", icon: MdHistory },
    { path: "/zones", label: "مناطق", icon: MdLocationOn },
    { path: "/profile", label: "پروفایل", icon: MdPerson },
  ];

  return (
    <div
      ref={navRef}
      className="fixed bottom-0 left-0 right-0 z-50"
      style={{
        paddingBottom: "max(env(safe-area-inset-bottom, 0px))",
      }}
    >
      {/* Navigation Container - شناور */}
      <div className="bg-white shadow-lg shadow-black/8 border border-gray-100/50 backdrop-blur-sm mb-1">
        <div className="flex justify-around items-center px-2 py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `
    group relative flex flex-col items-center justify-center
    w-14 h-12 rounded-xl transition-all duration-300 ease-out
    active:scale-90
    ${isActive ? "scale-105" : "hover:scale-105"}
  `}
              >
                {/* Background برای آیتم فعال */}
                <div
                  className={`
                    absolute inset-0 rounded-xl transition-all duration-300
                    ${
                      isActive
                        ? "bg-blue-500 shadow-lg shadow-blue-500/30"
                        : "bg-transparent group-hover:bg-gray-50"
                    }
                  `}
                />

                <div className="relative z-10 flex flex-col items-center">
                  {/* آیکون */}
                  <Icon
                    className={`
                      w-5 h-5 transition-all duration-300
                      ${
                        isActive
                          ? "text-white"
                          : "text-gray-400 group-hover:text-gray-600"
                      }
                    `}
                  />

                  {/* لیبل */}
                  <span
                    className={`
                      text-[10px] font-medium mt-0.5
                      ${
                        isActive
                          ? "text-white"
                          : "text-gray-500 group-hover:text-gray-700"
                      }
                    `}
                  >
                    {item.label}
                  </span>
                </div>

                {/* Ripple effect */}
                <div className="absolute inset-0 rounded-xl overflow-hidden">
                  <div className="absolute inset-0 bg-white/20 scale-0 opacity-0 transition-all duration-200 group-active:scale-100 group-active:opacity-100" />
                </div>
              </NavLink>
            );
          })}
        </div>
      </div>
    </div>
  );
}