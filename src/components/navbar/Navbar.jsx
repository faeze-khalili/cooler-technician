// src/components/navbar/Navbar.jsx
import React, { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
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
import {
  FaRecycle,
  FaBolt,
  FaBuilding,
  FaComments,
  FaEnvelopeOpenText,
  FaNewspaper,
} from "react-icons/fa";

import Container from "../container/Container";
import logo from "../../assets/img/farsi.png";
import arjlogo from "../../assets/img/arjlogo.png";
import { logout } from "../../redux/auth/authSlice";
import { getGuestToken } from "../../redux/auth/authThunks";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const menuRef = useRef(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  // Scroll effect
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Click outside close mobile menu
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Logout if token removed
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
      {/* ===== Desktop Header ===== */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 h-20 ${
          isScrolled
            ? "bg-blue-900 bg-gradient-to-r from-blue-950 to-blue-900 shadow-md py-3"
            : "py-4"
        }`}
      >
        <Container>
          <div className="relative flex items-center justify-between px-4">
            {/* Logo Right */}
            <NavLink to="/" className="hover:opacity-80 transition-opacity">
              <img
                src={logo}
                alt="logo"
                className="h-10 md:h-12 object-contain"
              />
            </NavLink>

            {/* Desktop Menu Center */}
            <div className="hidden lg:flex  items-center">
              <nav className="flex w-full gap-x-4 lg:gap-x-8 text-xs">
                {[
                  {
                    to: "/projects",
                    label: "طرح تعویض",
                    icon: <FaRecycle className="text-base md:text-lg" />,
                  },
                  {
                    to: "/technology",
                    label: "فناوری جدید الکتروموتور",
                    icon: <FaBolt className="text-base md:text-lg" />,
                  },
                  {
                    to: "/about",
                    label: "درباره ارج",
                    icon: <FaBuilding className="text-base md:text-lg" />,
                  },
                  {
                    to: "/faq",
                    label: "سوالات متداول",
                    icon: <FaComments className="text-base md:text-lg" />,
                  },
                  {
                    to: "/news",
                    label: "اخبار و مقالات",
                    icon: <FaNewspaper className="text-base md:text-lg" />,
                  },
                  {
                    to: "/contact",
                    label: "تماس با ما",
                    icon: (
                      <FaEnvelopeOpenText className="text-base md:text-lg" />
                    ),
                  },
                ].map(({ to, label, icon }) => (
                  <NavLink
                    key={to}
                    to={to}
                    className="flex items-center gap-2 text-xs text-white hover:text-blue-100 relative group transition"
                  >
                    {icon}
                    {label}
                    <span className="absolute bottom-[-4px] right-0 w-0 h-0.5 bg-secondary transition-all group-hover:w-full"></span>
                  </NavLink>
                ))}
              </nav>
            </div>

            {/* Logo Left (arj) */}
            <div className="flex justify-end">
              <NavLink to="/" className="hover:opacity-80 transition-opacity">
                <img
                  src={arjlogo}
                  alt="arj"
                  className="h-10 md:h-12 object-contain"
                />
              </NavLink>
            </div>

            {/* Mobile Menu Icon */}
            <div className="lg:hidden absolute left-1/2 transform -translate-x-1/2 z-50">
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="text-white text-2xl"
              >
                {menuOpen ? <FaTimes /> : <FaBars />}
              </button>
            </div>
          </div>
        </Container>
      </header>

      {/* ===== Mobile Menu ===== */}
      <nav
        ref={menuRef}
        className={`fixed top-0 right-0 w-2/3 h-screen bg-blue-950 bg-opacity-95 shadow-lg transform transition-transform duration-300 z-40 md:hidden flex flex-col items-center pt-20 space-y-6 ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <NavLink to="/" className="hover:opacity-80 transition-opacity">
          <img
            src={logo}
            alt="Logo"
            className="h-10 object-contain"
            loading="lazy"
          />
        </NavLink>

        {[
          { to: "/projects", label: "طرح تعویض ایکول" },
          { to: "/technology", label: "فناوری جدید الکتروموتور" },
          { to: "/about", label: "درباره ارج" },
          { to: "/faq", label: "سوالات متداول" },
          { to: "/news", label: "اخبار و مقالات" },
          { to: "/contact", label: "تماس با ما" },
        ].map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            onClick={() => setMenuOpen(false)}
            className="text-lg text-white hover:text-secondary"
          >
            {label}
          </NavLink>
        ))}
          <div className="flex justify-end">
        <NavLink to="/" className="hover:opacity-80 transition-opacity">
          <img
            src={arjlogo}
            alt="arj"
            className="h-10 md:h-12 object-contain"
          />
        </NavLink>
      </div>
      </nav>
    

      {/* Header spacing */}
      <div className="h-[80px] md:h-[100px]" />
    </>
  );
};

export default Navbar;
