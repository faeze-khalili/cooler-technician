import React, { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { FaUserAlt, FaClipboardList, FaSignOutAlt, FaHeadset } from "react-icons/fa";
import { AiOutlineUser, AiFillHome } from "react-icons/ai";
import { Link as ScrollLink } from "react-scroll";
import logo from "../../assets/img/farsi.png";
import Container from "../container/Container";
import { logout } from "../../redux/auth/authSlice";
import { getGuestToken } from "../../redux/auth/authThunks";


const HeaderUser = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  const toggleMenu = () => setIsOpen((prev) => !prev);

  // بستن منو وقتی بیرون کلیک شد
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // مدیریت خروج در تب‌های مختلف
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
      navigate("/loginU");
      await dispatch(logout());
      await dispatch(getGuestToken());
    } catch (error) {
      console.error("❌ خطا در خروج:", error);
    }
  };

  return (
    <>
      <header className="shadow-center px-1 py-2 bg-gradient-to-r from-blue-950 to-blue-900 fixed top-0 w-full h-14 lg:h-16 z-50 text-white">
        <Container>
          <div className="flex justify-between items-center">
            <a href="/" className="flex items-center gap-2">
              <img src={logo} alt="Logo" className="h-10 lg:h-10" />
            </a>

            <div className="lg:flex items-center gap-4">
              {user ? (
                <div className="relative" ref={menuRef}>
                  <button
                    onClick={toggleMenu}
                    className="flex items-center gap-2 text-lg px-6 py-2 rounded-md border-2 border-secondary hover:bg-primary-blue hover:border-0"
                  >
                    <AiOutlineUser size={20} />
                    حساب کاربری 
                    {/* {user.name && `(${user.name})`} */}
                  </button>

                  {isOpen && (
                    <div className="absolute left-0 mt-2 bg-white text-blue-900 rounded-lg shadow-lg w-48 z-50">
                      <ScrollLink
                        to="user-info-section"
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
                        onClick={handleLogout}
                        type="button"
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

      {/* Footer navigation for mobile */}
      <footer className="bg-blue-900 fixed bottom-0 w-full z-50 text-white lg:hidden shadow-[0_-2px_6px_rgba(0,0,0,0.2)]">
        <div className="flex justify-around items-center p-2">
          <ScrollLink to="home" smooth duration={500} className="flex flex-col items-center cursor-pointer hover:text-secondary">
            <AiFillHome size={20} />
            <span>خانه</span>
          </ScrollLink>
          <ScrollLink to="user-info-section" smooth duration={500} className="flex flex-col items-center cursor-pointer hover:text-secondary">
            <AiOutlineUser size={20} />
            <span>پروفایل</span>
          </ScrollLink>
          <ScrollLink to="orders-section" smooth duration={500} className="flex flex-col items-center cursor-pointer hover:text-secondary">
            <FaClipboardList size={20} />
            <span>سفارش‌ها</span>
          </ScrollLink>
          <ScrollLink to="support-section" smooth duration={500} className="flex flex-col items-center cursor-pointer hover:text-secondary">
            <FaHeadset size={20} />
            <span>پشتیبانی</span>
          </ScrollLink>
          {user ? (
            <div onClick={handleLogout} className="flex flex-col items-center cursor-pointer hover:text-secondary">
              <FaSignOutAlt size={20} />
              <span>خروج</span>
            </div>
          ) : (
            <a href="/loginU" className="flex flex-col items-center cursor-pointer hover:text-secondary">
              <FaUserAlt size={20} />
              <span>ورود</span>
            </a>
          )}
        </div>
      </footer>

      {/* فاصله اضافی برای جلوگیری از همپوشانی */}
      <div className="pt-16 lg:pt-18"></div>
      <div className="pb-16 lg:pb-0"></div>
    </>
  );
};

export default HeaderUser;
