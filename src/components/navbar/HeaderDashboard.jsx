import React from "react";
// import { useContext } from "react";
// import { AuthContext } from "../context/AuthContext";

const Header = ({ toggleSidebar, onLogout }) => {
  return (
    <header className="bg-blue-600 text-white p-4 flex justify-between items-center shadow-md">
      {/* دکمه منو برای موبایل */}
      <button
        className="lg:hidden text-white bg-blue-500 px-3 py-2 rounded"
        onClick={toggleSidebar}
      >
        منو
      </button>

      <h1 className="text-lg font-bold">پنل کاربری</h1>

      {/* دکمه خروج */}
      <button
        onClick={onLogout}
        className="bg-red-500 px-3 py-2 rounded hover:bg-red-600 transition"
      >
        خروج
      </button>
    </header>
  );
};

export default Header;
