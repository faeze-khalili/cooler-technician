import React, { useState, useEffect, useRef } from "react";
import { useAuth } from "../../context/AuthContext";
import {
  FaUserAlt,
  FaClipboardList,
  FaSignOutAlt,
  FaHeadset,
} from "react-icons/fa";
import { AiOutlineUser, AiFillHome } from "react-icons/ai";
import { Link as ScrollLink } from "react-scroll";
import logo from "../../assets/img/farsi.svg";
import Container from "../container/Container";

const Header = () => {
  const { user, logoutU } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  const toggleMenu = () => setIsOpen(!isOpen);

  // بستن منو با کلیک خارج از آن
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>
      {/* هدر دسکتاپ */}
      <header className="shadow-center py-2 bg-gradient-to-r from-blue-950 to-blue-900 fixed top-0 w-full h-14 lg:h-16 z-50 text-white">
        <Container>
          <div className="flex justify-between items-center">
            {/* لوگو */}
            <a href="/" className="flex items-center gap-2">
              <img src={logo} alt="Logo" className="h-10 lg:h-10" />
            </a>

            {/* منوی دسکتاپ */}
            <div className="hidden lg:flex items-center gap-4">
              {user ? (
                <div className="relative" ref={menuRef}>
                  <button
                    onClick={toggleMenu}
                    className="flex items-center gap-2 text-lg px-6 py-2 rounded-md border-2 border-secondary hover:bg-primary-blue hover:border-0"
                  >
                    <AiOutlineUser size={20} />
                    {user.name}
                  </button>
                  {isOpen && (
                    <div className="absolute right-0 mt-2 bg-white text-blue-900 rounded-lg shadow-lg w-48">
                      <ScrollLink
                        to="profile-section"
                        smooth={true}
                        duration={500}
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 cursor-pointer"
                      >
                        <FaUserAlt />
                        پروفایل
                      </ScrollLink>

                      <ScrollLink
                        to="orders-section"
                        smooth={true}
                        duration={500}
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 cursor-pointer"
                      >
                        <FaClipboardList />
                        سفارش‌ها
                      </ScrollLink>

                      <ScrollLink
                        to="support-section"
                        smooth={true}
                        duration={500}
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 cursor-pointer"
                      >
                        <FaHeadset />
                        پشتیبانی
                      </ScrollLink>

                      <button
                        onClick={() => {
                          logoutU();
                          setIsOpen(false);
                        }}
                        className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 w-full text-left"
                      >
                        <FaSignOutAlt />
                        خروج
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <a
                  href="/loginU"
                  className="text-sm font-bold p-2 rounded-md hover:bg-blue-800"
                >
                  ورود
                </a>
              )}
            </div>
          </div>
        </Container>
      </header>

      {/* هدر موبایل */}
      <footer className="bg-blue-900 fixed bottom-0 w-full z-50 text-white lg:hidden">
        <div className="flex justify-around items-center p-2">
          <ScrollLink
            to="home"
            smooth={true}
            duration={500}
            className="flex flex-col items-center cursor-pointer"
          >
            <AiFillHome size={20} />
            <span>خانه</span>
          </ScrollLink>

          <ScrollLink
            to="profile-section"
            smooth={true}
            duration={500}
            className="flex flex-col items-center cursor-pointer"
          >
            <AiOutlineUser size={20} />
            <span>پروفایل</span>
          </ScrollLink>

          <ScrollLink
            to="orders-section"
            smooth={true}
            duration={500}
            className="flex flex-col items-center cursor-pointer"
          >
            <FaClipboardList size={20} />
            <span>سفارش‌ها</span>
          </ScrollLink>

          <ScrollLink
            to="support-section"
            smooth={true}
            duration={500}
            className="flex flex-col items-center cursor-pointer"
          >
            <FaHeadset size={20} />
            <span>پشتیبانی</span>
          </ScrollLink>

          {user ? (
            <button onClick={logoutU} className="flex flex-col items-center">
              <FaSignOutAlt size={20} />
              <span>خروج</span>
            </button>
          ) : (
            <a href="/loginU" className="flex flex-col items-center">
              <FaUserAlt size={20} />
              <span>ورود</span>
            </a>
          )}
        </div>
      </footer>

      {/* فاصله برای جلوگیری از رفتن محتوا زیر هدر */}
      <div className="pt-20 lg:pt-24"></div>
      <div className="pb-16 lg:pb-0"></div>
    </>
  );
};

export default Header;
