import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleSidebar } from "./uiSlice";
import {
  BiQrScan,
  BiPackage,
  BiTimeFive,
  BiMap,
  BiLogOut,
  BiHistory,
} from "react-icons/bi";
import { FaBars, FaTimes } from "react-icons/fa";
import clsx from "clsx";

const menuItems = [
  { id: 1, text: "اسکن QR", icon: BiQrScan, path: "/delivery-dashboard/qr-code" },
  { id: 2, text: "سفارشات امروز", icon: BiPackage, path: "/delivery-dashboard/ordersDelivery" },
  { id: 3, text: "سفارشات قبلی", icon: BiHistory, path: "/delivery-dashboard/past" },
  { id: 4, text: "سفارشات آینده", icon: BiTimeFive, path: "/delivery-dashboard/future" },
  { id: 5, text: "بهینه‌سازی مسیر", icon: BiMap, path: "/delivery-dashboard/optimize" },
  { id: 6, text: "تحویل سفارش", icon: BiPackage, path: "/delivery-dashboard/deliver" },
  { id: 7, text: "پروفایل", icon: BiPackage, path: "/delivery-dashboard/profileDelivery" },
  { id: 8, text: "خروج", icon: BiLogOut, path: "/logout" },
];

const Sidebar = () => {
  const open = useSelector((state) => state.ui.sidebarOpen);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const handleToggle = () => dispatch(toggleSidebar());

  const handleItemClick = (path) => {
    navigate(path);
    if (window.innerWidth < 1024) dispatch(toggleSidebar());
  };

  return (
    <>
      {/* دکمه موبایل */}
      <button
        onClick={handleToggle}
        className="fixed top-4 right-4 z-50 p-2 bg-blue-900 text-white rounded-full shadow-lg lg:hidden"
      >
        {open ? <FaTimes size={20} /> : <FaBars size={20} />}
      </button>

      {/* سایدبار */}
      <aside
        dir="rtl"
        className={clsx(
          "fixed top-0 right-0 h-full bg-gradient-to-b from-blue-900 to-indigo-700 text-white z-40 transition-all duration-300 ease-in-out shadow-xl",
          open ? "w-64" : "w-20",
          "lg:static lg:shadow-none lg:block"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-blue-700">
          <h1 className={clsx("text-lg font-bold", !open && "hidden lg:block")}>
            پنل پیک
          </h1>
          <div className="lg:hidden">
            <FaTimes size={20} className="cursor-pointer" onClick={handleToggle} />
          </div>
        </div>

        {/* منو */}
        <nav className="flex flex-col mt-4">
          {menuItems.map(({ id, text, icon: Icon, path }) => {
            const isActive = location.pathname === path;

            return (
              <div
                key={id}
                onClick={() => handleItemClick(path)}
                className={clsx(
                  "relative group flex items-center cursor-pointer px-4 py-3 mx-2 my-1 rounded-lg transition-all duration-200",
                  isActive
                    ? "bg-white text-blue-900 font-bold shadow-inner"
                    : "hover:bg-white/10 hover:shadow"
                )}
              >
                <Icon size={24} />
                {open ? (
                  <span className="mr-3 text-sm">{text}</span>
                ) : (
                  <span className="absolute right-14 bg-white text-blue-900 px-2 py-1 text-xs rounded shadow-lg opacity-0 group-hover:opacity-100 transition duration-200 whitespace-nowrap">
                    {text}
                  </span>
                )}
              </div>
            );
          })}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
