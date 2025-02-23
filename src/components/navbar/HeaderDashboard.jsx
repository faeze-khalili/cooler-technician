import React from "react";

const Header = ({ toggleSidebar, onLogout }) => {
  return (
    <header className="backdrop-blur-lg bg-gradient-to-r from-blue-950 to-blue-900 border-2 shadow-lg border-white/20 text-white flex justify-between items-center px-6 py-4 rounded-xl mx-4 mt-4">
      
      {/* دکمه منو برای موبایل */}
      <button
        className="lg:hidden bg-white/20 hover:bg-white/30 transition px-3 py-2 rounded-md"
        onClick={toggleSidebar}
      >
        ☰
      </button>

      {/* عنوان داشبورد */}
      <h1 className="text-lg font-semibold tracking-wide">داشبورد</h1>

      {/* دکمه خروج */}
      <button
        onClick={onLogout}
        className="bg-red-500 hover:bg-red-600 transition px-4 py-2 rounded-md text-sm font-medium shadow-md"
      >
        خروج
      </button>
    </header>
  );
};

export default Header;
