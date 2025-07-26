import React, { useEffect, useState, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import {
  FaUserAlt,
  FaClipboardList,
  FaSignOutAlt,
  FaHeadset,
} from "react-icons/fa";
import { AiOutlineUser } from "react-icons/ai";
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

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        (menuRef.current && !menuRef.current.contains(e.target)) ||
        e.key === "Escape"
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === "accessToken" && e.newValue === null) {
        navigate("/login-customer");
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [navigate]);

  const handleLogout = async () => {
    try {
      navigate("/login-customer");
      await dispatch(logout());
      await dispatch(getGuestToken());
    } catch (err) {
      console.error("❌ Logout error:", err);
    }
  };

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
  }, [isOpen]);

  return (
    <>
      {/* Header */}
      <header className="fixed top-0 w-full bg-gradient-to-r from-blue-950 to-blue-900 shadow z-50 text-right">
        <Container>
          <div className="h-16 flex items-center justify-between px-4">
            <Link to="/" aria-label="خانه">
              <img src={logo} alt="لوگو" className="h-10 lg:h-12" />
            </Link>

            <div className="hidden lg:flex items-center gap-4">
              {user ? (
                <div ref={menuRef} className="relative text-sm">
                  <button
                    onClick={toggleMenu}
                    aria-haspopup="true"
                    aria-expanded={isOpen}
                    className="flex items-center gap-2 px-5 py-2 rounded-md border border-secondary text-white bg-transparent hover:bg-blue-800 transition focus:outline-none focus:ring"
                  >
                    <AiOutlineUser size={18} />
                    حساب کاربری
                  </button>

                  <div
                    className={`absolute left-0 mt-2 w-52 bg-white text-blue-900 rounded-lg shadow-lg transition-all duration-200 origin-top-right ${
                      isOpen
                        ? "scale-100 opacity-100"
                        : "scale-95 opacity-0 pointer-events-none"
                    }`}
                    role="menu"
                  >
                    {[
                      {
                        to: "user-info-section",
                        icon: FaUserAlt,
                        label: "پروفایل",
                      },
                      {
                        to: "orders-section",
                        icon: FaClipboardList,
                        label: "سفارش‌ها",
                      },
                      {
                        to: "support-section",
                        icon: FaHeadset,
                        label: "پشتیبانی",
                      },
                    ].map((item) => (
                      <ScrollLink
                        key={item.to}
                        to={item.to}
                        smooth
                        duration={500}
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 cursor-pointer"
                        tabIndex={0}
                      >
                        <item.icon size={16} />
                        {item.label}
                      </ScrollLink>
                    ))}
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 flex items-center gap-2 hover:bg-gray-100"
                    >
                      <FaSignOutAlt size={16} />
                      خروج
                    </button>
                  </div>
                </div>
              ) : (
                <Link
                  to="/login-customer"
                  className="px-4 py-2 rounded-md font-bold text-white hover:bg-blue-800 transition"
                >
                  ورود
                </Link>
              )}
            </div>

            {/* Mobile Menu Trigger */}
            <button
              onClick={toggleMenu}
              className="lg:hidden text-white text-xl"
              aria-label="باز کردن منو موبایل"
            >
              <AiOutlineUser size={24} />
            </button>
          </div>
        </Container>
      </header>

      {/* Mobile Footer Navigation */}
      <footer className="lg:hidden fixed bottom-0 w-full bg-blue-900 z-50 text-white shadow-inner">
        <div className="flex justify-around items-center py-2 text-sm">
          {[
            { to: "user-info-section", icon: AiOutlineUser, label: "پروفایل" },
            { to: "orders-section", icon: FaClipboardList, label: "سفارش‌ها" },
            { to: "support-section", icon: FaHeadset, label: "پشتیبانی" },
          ].map((item) => (
            <ScrollLink
              key={item.to}
              to={item.to}
              smooth
              duration={500}
              className="flex flex-col items-center hover:text-secondary"
            >
              <item.icon size={22} />
              <span className="text-xs">{item.label}</span>
            </ScrollLink>
          ))}
          {user ? (
            <button
              onClick={handleLogout}
              className="flex flex-col items-center hover:text-secondary"
            >
              <FaSignOutAlt size={22} />
              <span className="text-xs">خروج</span>
            </button>
          ) : (
            <Link
              to="/login-customer"
              className="flex flex-col items-center hover:text-secondary"
            >
              <FaUserAlt size={22} />
              <span className="text-xs">ورود</span>
            </Link>
          )}
        </div>
      </footer>

      {/* Spacer */}
      <div className="h-16 lg:h-0" />
    </>
  );
};

export default HeaderUser;
