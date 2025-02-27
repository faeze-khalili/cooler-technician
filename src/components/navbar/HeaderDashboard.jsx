// import React from "react";

// const Header = ({ toggleSidebar, onLogout }) => {
//   return (
//     <header className="backdrop-blur-lg bg-gradient-to-r from-blue-950 to-blue-900 border-2 shadow-lg border-white/20 text-white flex justify-between items-center px-6 py-4 rounded-xl mx-4 mt-4">
      
//       {/* دکمه منو برای موبایل */}
//       <button
//         className="lg:hidden bg-white/20 hover:bg-white/30 transition px-3 py-2 rounded-md"
//         onClick={toggleSidebar}
//       >
//         ☰
//       </button>

//       {/* عنوان داشبورد */}
//       <h1 className="text-lg font-semibold tracking-wide">داشبورد</h1>

//       {/* دکمه خروج */}
//       <button
//         onClick={onLogout}
//         className="bg-red-500 hover:bg-red-600 transition px-4 py-2 rounded-md text-sm font-medium shadow-md"
//       >
//         خروج
//       </button>
//     </header>
//   );
// };

// export default Header;
import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext"; // 📌 حالا درست ایمپورت می‌شود
import { FiChevronDown, FiLogOut } from "react-icons/fi";

const Header = ({ toggleSidebar }) => {
  const { user, logout } = useAuth(); // دریافت اطلاعات کاربر و تابع خروج
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="backdrop-blur-lg bg-gradient-to-r from-blue-950 to-blue-900 border-2 shadow-lg border-white/20 text-white flex justify-between items-center px-6 py-4 rounded-xl mx-4 mt-4 relative">
      {/* دکمه منو برای موبایل */}
      <button
        className="lg:hidden bg-white/20 hover:bg-white/30 transition px-3 py-2 rounded-md"
        onClick={toggleSidebar}
      >
        ☰
      </button>

      {/* عنوان داشبورد + نام کاربری */}
      <h1 className="text-lg font-semibold tracking-wide">
        ناحیه کاربری {user ? `- ${user.name}` : ""}
      </h1>

      {/* دکمه خروج با دراپ‌داون */}
      <div className="relative">
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="flex items-center bg-white/20 hover:bg-white/30 transition px-4 py-2 rounded-md text-sm font-medium shadow-md"
        >
          {user?.name || "حساب کاربری"}
          <FiChevronDown className="ml-2" />
        </button>

        {/* دراپ‌داون خروج */}
        {dropdownOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg text-gray-700">
            <button
              onClick={logout}
              className="flex items-center w-full px-4 py-2 hover:bg-red-500 hover:text-white transition rounded-lg"
            >
              <FiLogOut className="ml-2" />
              خروج از حساب
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
