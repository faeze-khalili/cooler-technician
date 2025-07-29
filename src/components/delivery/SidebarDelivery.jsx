import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  BiQrScan,
  BiPackage,
  BiTimeFive,
  BiUser,
  BiLogOut,
  BiHistory,
  BiHome,
} from "react-icons/bi";
import { FaTimes } from "react-icons/fa";
import clsx from "clsx";
import { useDispatch } from "react-redux";
import { logout } from "../../redux/auth/authSlice";
import { getGuestToken } from "../../redux/auth/authThunks";

const menuItems = [
  { id: 0, text: "خانه", icon: BiHome, path: "/delivery-dashboard/" },
  {
    id: 1,
    text: "دریافت کالا",
    icon: BiQrScan,
    path: "/delivery-dashboard/qr-code",
  },
  {
    id: 2,
    text: "سفارشات امروز",
    icon: BiPackage,
    path: "/delivery-dashboard/ordersDelivery",
  },
  {
    id: 3,
    text: "سفارشات پیشین",
    icon: BiHistory,
    path: "/delivery-dashboard/past",
  },
  // { id: 4, text: "سفارشات آینده", icon: BiTimeFive, path: "/delivery-dashboard/future" },
  { id: 6, text: "خروج", icon: BiLogOut, path: "/logout" },
];

const Sidebar = ({ isOpen, closeSidebar }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const handleItemClick = async (path) => {
    if (path === "/logout") {
      try {
        navigate("/login-courier");
        localStorage.removeItem("courier_delivered_ids");
        localStorage.removeItem("courier_optimize_data");
        localStorage.removeItem("courier_optimize_timestamp");
        await dispatch(logout());
        await dispatch(getGuestToken());
        navigate("/login-courier");
      } catch (err) {
        console.error("❌ Logout error:", err);
      }
    } else {
      navigate(path);
    }

    if (window.innerWidth < 768) closeSidebar();
  };

  return (
    <aside
      className={clsx(
        "h-full w-20 bg-gradient-to-b from-blue-900 to-indigo-700 text-white flex flex-col items-center py-6 transition-transform duration-300 z-50 md:translate-x-0",
        {
          "fixed right-0 top-0 transform translate-x-0": isOpen,
          "fixed right-0 top-0 transform translate-x-full":
            !isOpen && window.innerWidth < 768,
          "hidden md:flex": window.innerWidth >= 768,
        }
      )}
      dir="rtl"
    >
      {/* Close Button - mobile only */}
      {isOpen && window.innerWidth < 768 && (
        <button
          onClick={closeSidebar}
          className="absolute top-4 left-4 text-white bg-white/20 hover:bg-white/40 p-2 rounded-full"
        >
          <FaTimes />
        </button>
      )}

      {/* Menu Items */}
      <nav className="flex flex-col pt-8 gap-4">
        {menuItems.map(({ id, text, icon: Icon, path }) => {
          const isActive = location.pathname === path;
          return (
            <button
              key={id}
              title={text}
              onClick={() => handleItemClick(path)}
              className={clsx(
                "w-16 h-16 flex flex-col items-center justify-center rounded-lg transition-all duration-200 text-xs",
                isActive
                  ? "bg-white text-blue-900 shadow-inner font-bold"
                  : "hover:bg-white/20"
              )}
            >
              <Icon size={22} />
              <span className="mt-1">{text}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
