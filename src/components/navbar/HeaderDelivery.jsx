import React from "react";
import { useSelector } from "react-redux";
import { FiUser } from "react-icons/fi";
import { MdOutlineDeliveryDining } from "react-icons/md";
import CourierIcon from "./CourierIcon";

const Header = ({ toggleSidebar }) => {
  const nameFromRedux = useSelector((state) => state.auth?.user?.fullName);
  let nameFromLocal = null;

  try {
    const local = localStorage.getItem("FullName");
    nameFromLocal = local;
  } catch (e) {
    nameFromLocal = null;
  }

  const courierName =  nameFromLocal || nameFromRedux || "پیک ناشناس";
  console.log("local",nameFromLocal);
  console.log("redux",nameFromRedux);
  console.log("name", courierName);

  return (
    <header className="w-full">
      <div className="max-w-7xl mx-auto mt-4 px-4">
        <div className="flex justify-between items-center px-5 py-3 rounded-2xl shadow-md bg-gradient-to-br from-blue-900 to-blue-950 text-white border border-white/10 backdrop-blur-md">
          {/* عنوان پنل + Burger Button */}
          <div className="flex items-center gap-3">
            {/* Mobile Burger Button */}
            <button
              onClick={toggleSidebar}
              className="md:hidden p-2 rounded-lg bg-white/20 text-white hover:bg-white/30 transition"
              aria-label="باز کردن منو"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

<CourierIcon className="w-5 h-5 sm:w-6 sm:h-6 text-white/90 drop-shadow-sm" />
            <div className="flex flex-col leading-tight">
              <h1 className="text-sm sm:text-base font-semibold tracking-tight">
                پنل مدیریت پیک
              </h1>
              <p className="text-xs text-white/60 hidden sm:block">
                داشبورد اختصاصی تحویل سفارش‌ها
              </p>
            </div>
          </div>

          {/* پروفایل پیک */}
          <div className="flex items-center gap-2 px-3 py-1.5 bg-white/10 border border-white/20 rounded-lg shadow-sm backdrop-blur-md hover:bg-white/20 transition">
            <FiUser className="text-white/80 text-base" />
            <span className="text-xs sm:text-sm font-light truncate max-w-[120px]">
              {courierName}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
