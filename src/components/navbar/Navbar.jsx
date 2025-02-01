import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../../context/AuthContext";
import { NavLink } from "react-router-dom";
import { FaUser } from "react-icons/fa";
import Container from "../container/Container";
import logo from "../../assets/img/logo1.png";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { user, logout } = useContext(AuthContext);


  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    // Clean up listener on component unmount
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all h-28 duration-300 ${
        isScrolled
          ? "py-2"
          : "bg-white py-4"
      }`}
    >    
      <Container>
        <div className="relative container mx-auto flex justify-between items-center px-4 py-2 flex-row-reverse shadow-md rounded-lg border border-primary bg-white">
    {/* Decorative Square */}
    <div
        className={`absolute top-0 left-0 w-20 h-28 bg-primary-blue -translate-x-1/4 -translate-y-1/2 rotate-[-5deg] z-[-1] rounded-lg md:w-24 md:h-32 transition-all duration-300 ${
          isScrolled ? "w-12 h-12" : "w-16 h-16"
        }`}
      ></div>
          {/* لوگو */}
          <div className="text-2xl font-bold">
            <NavLink to="/" className="hover:opacity-80 transition-opacity">
              <img
                src={logo}
                alt="Logo"
                className="h-12 w-auto sm:h-14 md:h-16 lg:h-19 object-contain"
              />
            </NavLink>
          </div>
           {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-6">
          <a href="#services" className="text-white hover:text-gray-200">
            خدمات
          </a>
          <a href="#projects" className="text-white hover:text-gray-200">
            پروژه‌ها
          </a>
          <a href="#about" className="text-white hover:text-gray-200">
            درباره ما
          </a>
          <a href="#contact" className="text-white hover:text-gray-200">
            تماس
          </a>
        </nav>

        

          {/* دکمه ورود/ثبت نام */}
          <nav>
            {user ? (
              <div className="flex items-center gap-4">
                <span>سلام، {user.name}</span>
                <button
                  onClick={logout}
                  className="bg-red-500 px-3 py-1 rounded hover:bg-red-700"
                >
                  خروج
                </button>
              </div>
            ) : (
              <NavLink
                to="/dashboard"
                className="flex items-center gap-2 px-4 py-2 border border-secondary rounded-lg text-blue-900 hover:border-blue-900 hover:shadow-blue-900 transition duration-300 ease-in-out text-sm md:text-base md:px-6 md:py-3"
              >
                <FaUser className="text-base md:text-lg font-custom flex items-center hover:text-secondary" />
                <span>ورود/ثبت نام سرویس کاران</span>
              </NavLink>
            )}
          </nav>
        </div>
      </Container>
    </header>
    <div className="h-[80px] md:h-[100px]"></div>
</>
  );
};

export default Navbar;
