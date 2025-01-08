

import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = ({ isOpen, toggleSidebar }) => {
  return (
    <div
      className={`fixed top-0 right-0 h-full w-64 bg-blue-600 text-white shadow-lg z-50 transition-transform ${
        isOpen ? "translate-x-0" : "translate-x-full"
      } lg:translate-x-0 lg:static`}
    >
      <div className="p-4 text-xl font-bold">منوی کاربری</div>
      <nav className="mt-4">
        <ul className="space-y-4">
          <li>
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                isActive
                  ? "block px-4 py-2 bg-blue-500 rounded"
                  : "block px-4 py-2 hover:bg-blue-500 rounded"
              }
              onClick={toggleSidebar} // بستن سایدبار بعد از کلیک
            >
              داشبورد
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/dashboard/profile"
              className={({ isActive }) =>
                isActive
                  ? "block px-4 py-2 bg-blue-500 rounded"
                  : "block px-4 py-2 hover:bg-blue-500 rounded"
              }
              onClick={toggleSidebar}
            >
              پروفایل
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/dashboard/orders"
              className={({ isActive }) =>
                isActive
                  ? "block px-4 py-2 bg-blue-500 rounded"
                  : "block px-4 py-2 hover:bg-blue-500 rounded"
              }
              onClick={toggleSidebar}
            >
              سفارش‌ها
            </NavLink>
          </li>
          <li>
            <NavLink
            to="/dashboard/completed-orders"
              className={({ isActive }) =>
                isActive
                  ? "block px-4 py-2 bg-blue-500 rounded"
                  : "block px-4 py-2 hover:bg-blue-500 rounded"
              }
              onClick={toggleSidebar}
            >
              سفارشات تکمیل شده
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/dashboard/settings"
              className={({ isActive }) =>
                isActive
                  ? "block px-4 py-2 bg-blue-500 rounded"
                  : "block px-4 py-2 hover:bg-blue-500 rounded"
              }
              onClick={toggleSidebar}
            >
              تنظیمات
            </NavLink>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
