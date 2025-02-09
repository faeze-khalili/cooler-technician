import React, { useContext, useState, useEffect, useRef } from "react";
import { AuthContext } from "../../context/AuthContext";
import { NavLink } from "react-router-dom";
import { FaUser, FaBars, FaTimes } from "react-icons/fa";
import Container from "../container/Container";
import logo from "../../assets/img/logosefid.png";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useContext(AuthContext);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ✅ اضافه کردن EventListener برای بستن منو با کلیک بیرون از آن
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all h-20 duration-300 ${
          isScrolled ? "py-1 bg-blue-900 bg-gradient-to-r from-blue-950 to-blue-900 shadow-md rounded-none" : "py-4 rounded-lg"
        }`}
      >
        <Container>
          <div className="relative container mx-auto flex justify-between items-center px-4 py-2">
            
            {/* لوگو */}
                  <div className="hidden md:block text-2xl font-bold">
                    <NavLink to="/" className="hover:opacity-80 transition-opacity">
                    <img
                      src={logo}
                      alt="Logo"
                      className="h-12 w-auto sm:h-14 md:h-16 lg:h-19 object-contain"
                    />
                    </NavLink>
                  </div>

                  {/* دکمه همبرگری در موبایل */}
            <button
              className="md:hidden text-white text-2xl"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>

            {/* ✅ منوی موبایل (قابلیت بسته‌شدن با کلیک بیرون) */}
            <nav
              ref={menuRef}
              className={`fixed top-0 right-0 w-2/3 h-screen bg-blue-950 bg-opacity-95 shadow-lg transform transition-transform duration-300 ease-in-out z-50 ${
                menuOpen ? "translate-x-0" : "translate-x-full"
              } md:hidden flex flex-col items-center pt-20 space-y-6`}
            >
              <NavLink to="/" className="text-lg text-white hover:text-secondary" onClick={() => setMenuOpen(false)}>
                صفحه اصلی
              </NavLink>
              <NavLink to="/projects" className="text-lg text-white hover:text-secondary" onClick={() => setMenuOpen(false)}>
                پروژه‌ها
              </NavLink>
              <NavLink to="/about" className="text-lg text-white hover:text-secondary" onClick={() => setMenuOpen(false)}>
                درباره ما
              </NavLink>
              <NavLink to="/contact" className="text-lg text-white hover:text-secondary" onClick={() => setMenuOpen(false)}>
                تماس
              </NavLink>

              {/* دکمه ورود/داشبورد در موبایل */}
              <div className="mt-6">
                {user ? (
                  <NavLink
                    to="/dashboard"
                    className="flex items-center gap-2 px-4 py-2 bg-green-500 rounded-lg text-white hover:bg-green-600 transition"
                    onClick={() => setMenuOpen(false)}
                  >
                    <FaUser className="text-lg" />
                    <span>ورود به داشبورد ({user.name})</span>
                  </NavLink>
                ) : (
                  <NavLink
                    to="/login"
                    className="flex items-center gap-2 px-4 py-2 border border-separate rounded-lg text-white hover:border-secondary hover:shadow-secondary transition"
                    onClick={() => setMenuOpen(false)}
                  >
                    <FaUser className="text-lg" />
                    <span>ورود / ثبت نام</span>
                  </NavLink>
                )}
              </div>

              {/* دکمه خروج در موبایل */}
              {user && (
                <button
                  onClick={() => {
                    logout();
                    setMenuOpen(false);
                  }}
                  className="bg-red-500 px-4 py-2 rounded hover:bg-red-700 text-white mt-4"
                >
                  خروج
                </button>
              )}
            </nav>

            {/* منوی دسکتاپ */}
            <nav className="hidden md:flex gap-x-6">
              <NavLink to="/" className={({ isActive }) => `text-white hover:text-secondary ${isActive ? "font-bold text-secondary" : ""}`}>
                صفحه اصلی
              </NavLink>
              <NavLink to="/projects" className={({ isActive }) => `text-white hover:text-secondary ${isActive ? "font-bold text-secondary" : ""}`}>
                پروژه‌ها
              </NavLink>
              <NavLink to="/about" className={({ isActive }) => `text-white hover:text-secondary ${isActive ? "font-bold text-secondary" : ""}`}>
                درباره ما
              </NavLink>
              <NavLink to="/contact" className={({ isActive }) => `text-white hover:text-secondary ${isActive ? "font-bold text-secondary" : ""}`}>
                تماس
              </NavLink>
            </nav>

            {/* دکمه ورود/داشبورد در دسکتاپ */}
            <nav>
              {user ? (
                <NavLink
                  to="/dashboard"
                  className="flex items-center gap-2 px-4 py-2 bg-blue-700 rounded-lg text-white hover:bg-green-800 transition"
                >
                  <FaUser className="text-lg" />
                  <span>ورود به داشبورد ({user.name})</span>
                </NavLink>
              ) : (
                <NavLink
                  to="/login"
                  className="flex items-center gap-2 px-4 py-2 border border-secondary rounded-lg text-white hover:border-secondary hover:shadow-secondary transition"
                >
                  <FaUser className="text-lg" />
                  <span>ورود / ثبت نام</span>
                </NavLink>
              )}
            </nav>

            {/* دکمه خروج در دسکتاپ */}
            {user && (
              <button
                onClick={logout}
                className="hidden md:block bg-red-500 px-4 py-2 rounded hover:bg-red-700 text-white ml-4"
              >
                خروج
              </button>
            )}
          </div>
        </Container>
      </header>
      
      {/* فضای پرکننده برای جلوگیری از هم‌پوشانی محتوای صفحه */}
      <div className="h-[80px] md:h-[100px]"></div>
    </>
  );
};

export default Navbar;

