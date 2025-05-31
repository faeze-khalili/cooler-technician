import React, { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  FaUserAlt,
  FaClipboardList,
  FaSignOutAlt,
  FaHeadset,
} from "react-icons/fa";
import { AiOutlineUser, AiFillHome } from "react-icons/ai";
import { logout } from "../../redux/auth/authSlice";
import logo from "../../assets/img/farsi.png";
import Container from "../container/Container";

const HeaderDelivery = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  const toggleMenu = () => setIsOpen(!isOpen);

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

  const handleLogout = async () => {
    try {
      await dispatch(logout());
      navigate("/loginD");
    } catch (error) {
      console.error("❌ خطا در خروج:", error);
    }
  };

  return (
    <>
      {/* هدر بالا */}
      <header className="fixed top-0 w-full h-14 lg:h-16 z-50 bg-gradient-to-r from-blue-950 to-blue-900 text-white shadow-md">
        <Container>
          <div className="flex justify-between items-center h-full px-4">
            <a href="/" className="flex items-center gap-2">
              <img src={logo} alt="Logo" className="h-10" />
            </a>
            <div className="relative" ref={menuRef}>
              {user ? (
                <>
                  <button
                    onClick={toggleMenu}
                    className="flex items-center gap-2 px-4 py-1 rounded-md border-2 border-white hover:bg-white hover:text-blue-900 transition-all"
                  >
                    <AiOutlineUser size={20} />
                    <span className="hidden sm:block">{user.name || user.phone}</span>
                  </button>
                  {isOpen && (
                    <div className="absolute left-0 mt-2 bg-white text-blue-900 rounded-lg shadow-lg w-48 overflow-hidden z-50">
                      <div
                        onClick={() => {
                          setIsOpen(false);
                          navigate("/delivery-dashboard/profileDelivery");
                        }}
                        className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 cursor-pointer"
                      >
                        <FaUserAlt />
                        پروفایل
                      </div>
                      <div
                        onClick={() => {
                          setIsOpen(false);
                          navigate("/delivery-dashboard/ordersDelivery");
                        }}
                        className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 cursor-pointer"
                      >
                        <FaClipboardList />
                        سفارش‌ها
                      </div>
                      <div
                        onClick={() => {
                          setIsOpen(false);
                          navigate("/delivery-dashboard/support");
                        }}
                        className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 cursor-pointer"
                      >
                        <FaHeadset />
                        پشتیبانی
                      </div>
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 w-full text-left"
                      >
                        <FaSignOutAlt />
                        خروج
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <a
                  href="/loginD"
                  className="text-sm font-bold p-2 rounded-md hover:bg-blue-800"
                >
                  ورود
                </a>
              )}
            </div>
          </div>
        </Container>
      </header>

      {/* منوی پایین موبایل */}
      <footer className="bg-blue-900 fixed bottom-0 w-full z-40 text-white lg:hidden shadow-[0_-2px_6px_rgba(0,0,0,0.2)]">
        <div className="flex justify-around items-center p-2 text-sm">
          <div
            onClick={() => navigate("/")}
            className="flex flex-col items-center cursor-pointer hover:text-secondary"
          >
            <AiFillHome size={20} />
            خانه
          </div>
          <div
            onClick={() => navigate("/delivery-dashboard/profileDelivery")}
            className="flex flex-col items-center cursor-pointer hover:text-secondary"
          >
            <AiOutlineUser size={20} />
            پروفایل
          </div>
          <div
            onClick={() => navigate("/delivery-dashboard/ordersDelivery")}
            className="flex flex-col items-center cursor-pointer hover:text-secondary"
          >
            <FaClipboardList size={20} />
            سفارش‌ها
          </div>
          <div
            onClick={() => navigate("/delivery-dashboard/support")}
            className="flex flex-col items-center cursor-pointer hover:text-secondary"
          >
            <FaHeadset size={20} />
            پشتیبانی
          </div>
          {user ? (
            <div
              onClick={handleLogout}
              className="flex flex-col items-center cursor-pointer hover:text-secondary"
            >
              <FaSignOutAlt size={20} />
              خروج
            </div>
          ) : (
            <a
              href="/loginD"
              className="flex flex-col items-center cursor-pointer hover:text-secondary"
            >
              <FaUserAlt size={20} />
              ورود
            </a>
          )}
        </div>
      </footer>

      {/* فاصله از بالا و پایین برای اجتناب از overlap */}
      <div className="pt-16 lg:pt-20"></div>
      <div className="pb-16 lg:pb-0"></div>
    </>
  );
};

export default HeaderDelivery;
