import React, { useState, useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import {
  FaBars,
  FaTimes,
  FaRecycle,
  FaBolt,
  FaBuilding,
  FaComments,
  FaNewspaper,
} from "react-icons/fa";
import MailIcon from "./MailIcon";
import ExchangeIcon from "./ExchangeIcon";
import logo from "../../assets/img/farsi.png";
import arjlogo from "../../assets/img/arjlogo.png";

const navLinks = [
  { to: "/projects", label: "طرح تعویض", icon: <ExchangeIcon /> },
  { to: "/technology", label: "فناوری جدید الکتروموتور", icon: <FaBolt /> },
  { to: "/about", label: "درباره ارج", icon: <FaBuilding /> },
  { to: "/faq", label: "سوالات متداول", icon: <FaComments /> },
  { to: "/news", label: "اخبار و مقالات", icon: <FaNewspaper /> },
  { to: "/contact", label: "تماس با ما", icon: <MailIcon /> },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 backdrop-blur-md ${
          isScrolled
            ? "bg-blue-900 bg-gradient-to-r from-blue-950 to-blue-900 shadow-md"
            : "bg-gradient-to-r from-blue-950/10 to-blue-900/10"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* Logo Right */}
          <NavLink to="/" aria-label="خانه">
            <img src={logo} alt="لوگوی ارج" className="h-10 object-contain" />
          </NavLink>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex space-x-2 items-center gap-4">
            {navLinks.map(({ to, label, icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `relative group flex items-center gap-2 text-sm font-medium transition ${
                    isActive
                      ? "text-secondary"
                      : "text-white hover:text-secondary"
                  }`
                }
              >
                {React.cloneElement(icon, {
                  className: "w-5 h-5 text-current",
                })}
                {label}
                <span className="absolute bottom-[-3px] right-0 w-0 h-0.5 bg-secondary transition-all duration-300 group-hover:w-full" />
              </NavLink>
            ))}
          </nav>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="باز کردن منوی موبایل"
            className={`lg:hidden text-white text-2xl transition-transform duration-300 transform ${
              menuOpen ? "rotate-90" : "rotate-0"
            }`}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>

          {/* Logo Left – External Link */}
          <a
            href="https://arjgroup.ir"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="سایت ارج"
            className="hidden md:block"
          >
            <img src={arjlogo} alt="سایت ارج" className="h-10 object-contain" />
          </a>

          {/* Mobile Menu Toggle */}
        </div>
      </header>

      {/* Mobile Menu */}
      <nav
        ref={menuRef}
        className={`fixed top-0 right-0 w-2/3 h-screen bg-blue-950 bg-opacity-95 backdrop-blur-md z-40 transition-all duration-500 transform ${
          menuOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
        } flex flex-col items-center pt-24 space-y-8 px-6`}
      >
        {navLinks.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            onClick={() => setMenuOpen(false)}
            className="text-white text-xl font-medium hover:text-secondary transition"
          >
            {label}
          </NavLink>
        ))}

        <div className="mt-auto pb-10">
          <a
            href="https://arjgroup.ir"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="لوگو ارج"
          >
            <img
              src={arjlogo}
              alt=" ارج لوگو"
              className="h-10 object-contain"
            />
          </a>
        </div>
      </nav>

      {/* Spacer */}
      <div className="h-[70px] md:h-[90px]" />
    </>
  );
};

export default Navbar;
