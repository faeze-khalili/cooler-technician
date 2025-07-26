import React, { useState, useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { logout } from "../../redux/auth/authSlice";
import { HiOutlineMenuAlt1 } from "react-icons/hi";
import { FiChevronDown } from "react-icons/fi";
import {
  FaUserAlt,
  FaClipboardList,
  FaHeadset,
  FaSignOutAlt,
} from "react-icons/fa";
import logo from "../../assets/img/farsi.png";
import AOS from "aos";
import "aos/dist/aos.css";
import { useDispatch } from "react-redux";
import { getGuestToken } from "../../redux/auth/authThunks";



const Header = ({ toggleSidebar }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const  user  = useSelector((state) => state.profile.data);
  const dispatch = useDispatch();
  const menuRef = useRef(null);
  const navigate = useNavigate();

  // Load AOS animations
  useEffect(() => {
    AOS.init({
      duration: 400,
      easing: "ease-in-out",
      once: true,
    });
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Listen for logout from other tabs
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === "accessToken" && e.newValue === null) {
        navigate("/login-technician");
      }
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, [navigate]);

  
  const handleLogout = async () => {
    try {
      navigate("/login-technician");
      await dispatch(logout());
      await dispatch(getGuestToken());
    } catch (error) {
      console.error("❌ خطا در خروج:", error);
    }
  };
  
  
  

  return (
    <header className="backdrop-blur-lg bg-gradient-to-r from-blue-950 to-blue-900 border-2 shadow-lg border-white/20 text-white flex justify-between items-center px-6 py-4 rounded-xl mx-4 mt-4 relative transition-all z-50">
      {/* دکمه سایدبار برای موبایل */}
      <button
        className="lg:hidden bg-blue-800 hover:bg-blue-700 transition px-3 py-2 rounded-md shadow-md"
        onClick={toggleSidebar}
      >
        <HiOutlineMenuAlt1 className="text-white text-xl" />
      </button>

      <a href="/" className="hidden lg:flex items-center gap-2">
        <img src={logo} alt="لوگو" className="h-10" />
      </a>

      {/* دکمه پروفایل */}
      <div className="relative" ref={menuRef}>
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="flex items-center bg-white/20 hover:bg-white/30 transition px-4 py-2 rounded-md text-sm font-medium shadow-md gap-1"
        >
          حساب کاربری {user?.FullName && `(${user.FullName})`}
          <FiChevronDown
            className={`ml-1 transition-transform ${
              dropdownOpen ? "rotate-180" : "rotate-0"
            }`}
          />
        </button>

        {/* دراپ‌داون منو */}
        {dropdownOpen && (
          <div
            className="absolute left-0 mt-2 bg-white text-blue-900 rounded-lg shadow-lg w-48"
            data-aos="fade-down"
          >
            <Link
              to="/dashboard/profile"
              className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100"
              onClick={() => setDropdownOpen(false)}
            >
              <FaUserAlt />
              پروفایل
            </Link>
            <Link
              to="/dashboard/orders"
              className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100"
              onClick={() => setDropdownOpen(false)}
            >
              <FaClipboardList />
              سفارش‌ها
            </Link>
            <Link
              to="/dashboard/support"
              className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100"
              onClick={() => setDropdownOpen(false)}
            >
              <FaHeadset />
              پشتیبانی
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 w-full text-left"
            >
              <FaSignOutAlt />
              خروج
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
