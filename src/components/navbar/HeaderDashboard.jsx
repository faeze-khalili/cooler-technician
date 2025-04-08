import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { FiChevronDown, FiLogOut } from "react-icons/fi";
import { HiOutlineMenuAlt1 } from "react-icons/hi";
import logo from "../../assets/img/farsi.svg";


const Header = ({ toggleSidebar }) => {
  const { user, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="backdrop-blur-lg bg-gradient-to-r from-blue-950 to-blue-900 border-2 shadow-lg border-white/20 text-white flex justify-between items-center px-6 py-4 rounded-xl mx-4 mt-4 relative transition-all">
      {/* ☰ دکمه منو برای موبایل */}
      <button
        className="lg:hidden bg-blue-800 hover:bg-blue-700 transition px-3 py-2 rounded-md shadow-md"
        onClick={toggleSidebar}
      >
        <HiOutlineMenuAlt1 className="text-white text-xl" />
      </button>

      {/* 💼 عنوان هدر */}
      {/* <h2 className="text-lg tracking-wide font-semibold text-gray-300">
        ناحیه کاربری {user ? `- ${user.name}` : ""}
      </h2> */}
      <a href="/" className="flex items-center gap-2">
        <img src={logo} alt="Logo" className="h-10" />
      </a>

      {/* 🔽 دکمه حساب کاربری */}
      <div className="relative">
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="flex items-center bg-white/20 hover:bg-white/30 transition px-4 py-2 rounded-md text-sm font-medium shadow-md gap-1"
        >
          {user?.name || "حساب کاربری"}
          <FiChevronDown
            className={`ml-1 transition-transform ${
              dropdownOpen ? "rotate-180" : "rotate-0"
            }`}
          />
        </button>

        {/* ✅ منوی دراپ‌داون */}
        {dropdownOpen && (
          <div
            className="absolute left-0 top-full mt-2 w-48 bg-white rounded-lg shadow-xl text-gray-700 z-50 overflow-hidden animate-fade-in-down"
            style={{ animationDuration: "0.3s" }}
          >
            <button
              onClick={logout}
              className="flex items-center w-full px-4 py-2 hover:bg-red-500 hover:text-white transition duration-300"
            >
              <FiLogOut className="ml-2 text-lg" />
              خروج از حساب
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
