import React, { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../redux/auth/authSlice";
import { NavLink, useNavigate } from "react-router-dom";

import {
  FaBars,
  FaTimes,
  FaExchangeAlt,
  FaMicrochip,
  FaInfoCircle,
  FaQuestionCircle,
  FaPhoneAlt,
  FaUser,
} from "react-icons/fa";

import Container from "../container/Container";
import logo from "../../assets/img/farsi.svg";
import { getGuestToken } from "../../redux/auth/authThunks";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const menuRef = useRef(null);
  const dropdownRef = useRef(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === "accessToken" && e.newValue === null) {
        navigate("/loginU");
      }
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, [navigate]);

  const handleLogout = async () => {
    try {
      navigate("/login");
      await dispatch(logout());
      await dispatch(getGuestToken());
    } catch (error) {
      console.error("❌ خطا در خروج:", error);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all h-20 duration-300 ${
          isScrolled
            ? "py-1 bg-blue-900 bg-gradient-to-r from-blue-950 to-blue-900 shadow-md rounded-none"
            : "py-4 rounded-lg"
        }`}
      >
        <Container>
          <div className="relative w-full px-4 py-2">
            <div className="flex justify-between items-center w-full max-w-7xl mx-auto">
              {/* لوگو */}
              <NavLink to="/" className="hover:opacity-80 transition-opacity">
                <img
                  src={logo}
                  alt="Logo"
                  className="h-10 w-auto md:h-12 lg:h-12 object-contain"
                  loading="lazy"
                />
              </NavLink>

              {/* دکمه موبایل فقط در موبایل */}
              <div className="md:hidden">
                <button
                  className="text-white text-2xl"
                  onClick={() => setMenuOpen(!menuOpen)}
                >
                  {menuOpen ? <FaTimes /> : <FaBars />}
                </button>
              </div>

              {/* بخش منوی کامل دسکتاپ */}
              <div className="hidden md:flex items-center gap-x-6">
                {/* منوی دسکتاپ */}
                <nav className="flex gap-x-4 lg:gap-x-8">
                  {[
                    {
                      to: "/projects",
                      label: "طرح تعویض ایکول",
                      icon: <FaExchangeAlt />,
                    },
                    {
                      to: "/technology",
                      label: "موتورهای BLDC",
                      icon: <FaMicrochip />,
                    },
                    {
                      to: "/about",
                      label: "درباره ارج",
                      icon: <FaInfoCircle />,
                    },
                    {
                      to: "/faq",
                      label: "سوالات متداول",
                      icon: <FaQuestionCircle />,
                    },
                    {
                      to: "/contact",
                      label: "تماس با ما",
                      icon: <FaPhoneAlt />,
                    },
                  ].map(({ to, label, icon }) => (
                    <NavLink
                      key={to}
                      to={to}
                      className="relative flex items-center gap-2 text-white hover:text-blue-100 transition group"
                    >
                      {icon}
                      {label}
                      <span className="absolute right-0 bottom-[-4px] w-0 h-0.5 bg-secondary transition-all duration-300 group-hover:w-full"></span>
                    </NavLink>
                  ))}
                </nav>

                {/* پروفایل در دسکتاپ */}
                <div>
                  {/* {user ? (
                    <div ref={dropdownRef} className="relative">
                      <button
                        onClick={() => setDropdownOpen(!dropdownOpen)}
                        className="flex items-center gap-2 px-4 py-2 border-2 border-secondary rounded-lg text-white hover:border-blue-400 transition"
                      >
                        <FaUser className="text-lg" />
                        <span>پیگیری سفارش ({user?.name})</span>
                      </button>
                      {dropdownOpen && (
                        <div className="absolute right-0 mt-2 w-48 bg-white shadow-md rounded-md overflow-hidden">
                          <NavLink
                            to="/user-dashboard"
                            className="block text-right px-4 py-2 text-gray-700 hover:bg-gray-200"
                            onClick={() => setDropdownOpen(false)}
                          >
                            داشبورد
                          </NavLink>
                          <button
                            onClick={handleLogout}
                            className="block w-full text-right px-4 py-2 text-red-600 hover:bg-gray-200"
                          >
                            خروج از حساب
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <NavLink
                      to="/loginU"
                      className="flex items-center gap-2 px-4 py-2 border-2 border-secondary rounded-lg text-white hover:border-secondary hover:shadow-secondary transition"
                    >
                      <FaUser className="text-lg" />
                      <span>پیگیری سفارش</span>
                    </NavLink>
                  )} */}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </header>

      {/* منوی موبایل */}
      <nav
        ref={menuRef}
        className={`fixed top-0 right-0 w-2/3 h-screen bg-blue-950 bg-opacity-95 shadow-lg transform transition-transform duration-300 ease-in-out z-50 ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        } md:hidden flex flex-col items-center pt-20 space-y-6`}
      >
        <NavLink
          to="/projects"
          className="text-lg text-white hover:text-secondary"
          onClick={() => setMenuOpen(false)}
        >
          طرح تعویض ایکول
        </NavLink>
        <NavLink
          to="/technology"
          className="text-lg text-white hover:text-secondary"
          onClick={() => setMenuOpen(false)}
        >
          موتورهای BLDC
        </NavLink>
        <NavLink
          to="/about"
          className="text-lg text-white hover:text-secondary"
          onClick={() => setMenuOpen(false)}
        >
          درباره ارج
        </NavLink>
        <NavLink
          to="/faq"
          className="text-lg text-white hover:text-secondary"
          onClick={() => setMenuOpen(false)}
        >
          سوالات متداول
        </NavLink>
        <NavLink
          to="/contact"
          className="text-lg text-white hover:text-secondary"
          onClick={() => setMenuOpen(false)}
        >
          تماس با ما
        </NavLink>

        {/* دکمه ورود یا پروفایل */}
        <div className="mt-6">
          {/* {user ? (...) : (...) } */}
        </div>
      </nav>

      {/* فاصله زیر هدر */}
      <div className="h-[80px] md:h-[100px]"></div>
    </>
  );
};

export default Navbar;
