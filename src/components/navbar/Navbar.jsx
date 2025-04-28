// import React, { useContext, useState, useEffect, useRef } from "react";
// import { AuthContext } from "../../context/AuthContext";
// import { NavLink } from "react-router-dom";
// import {
//   FaUser,
//   FaBars,
//   FaTimes,
//   FaHome,
//   FaProjectDiagram,
//   FaInfoCircle,
//   FaPhoneAlt,
//   FaCalculator,
//   FaBook,
//   FaUserPlus,
//   FaTools,
// } from "react-icons/fa"; // 📌 آیکن‌ها اضافه شدند

// import Container from "../container/Container";
// import logo from "../../assets/img/farsi.svg";

// const Navbar = () => {
//   const [isScrolled, setIsScrolled] = useState(false);
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [dropdownOpen, setDropdownOpen] = useState(false); // 📌 کنترل منوی کشویی
//   const { user, logoutU } = useContext(AuthContext);
//   const menuRef = useRef(null);
//   const dropdownRef = useRef(null);

//   useEffect(() => {
//     const handleScroll = () => setIsScrolled(window.scrollY > 50);
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   // ✅ بستن منو با کلیک بیرون
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (menuRef.current && !menuRef.current.contains(event.target)) {
//         setMenuOpen(false);
//       }
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setDropdownOpen(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   return (
//     <>
//       <header
//         className={`fixed top-0 left-0 w-full z-50 transition-all h-20 duration-300 ${
//           isScrolled
//             ? "py-1 bg-blue-900 bg-gradient-to-r from-blue-950 to-blue-900 shadow-md rounded-none"
//             : "py-4 rounded-lg"
//         }`}
//       >
//         <Container>
//           <div className="relative container mx-auto flex justify-between items-center px-4 py-2">
//             {/* لوگو */}
//             <div className="hidden md:block">
//               <NavLink to="/" className="hover:opacity-80 transition-opacity">
//                 <img
//                   src={logo}
//                   alt="Logo"
//                   className="h-12 w-auto sm:h-14 md:h-16 lg:h-19 object-contain"
//                   loading="lazy"
//                   width="196"
//                   height="66"
//                 />
//               </NavLink>
//             </div>

//             {/* دکمه همبرگری برای موبایل */}
//             <button
//               className="md:hidden text-white text-2xl"
//               onClick={() => setMenuOpen(!menuOpen)}
//             >
//               {menuOpen ? <FaTimes /> : <FaBars />}
//             </button>

//             {/* منوی موبایل */}
//             <nav
//               ref={menuRef}
//               className={`fixed top-0 right-0 w-2/3 h-screen bg-blue-950 bg-opacity-95 shadow-lg transform transition-transform duration-300 ease-in-out z-50 ${
//                 menuOpen ? "translate-x-0" : "translate-x-full"
//               } md:hidden flex flex-col items-center pt-20 space-y-6`}
//             >
//               <NavLink
//                 to="/"
//                 className="text-lg text-white hover:text-secondary"
//                 onClick={() => setMenuOpen(false)}
//               >
//                 صفحه اصلی
//               </NavLink>
//               <NavLink
//                 to="/projects"
//                 className="text-lg text-white hover:text-secondary"
//                 onClick={() => setMenuOpen(false)}
//               >
//                 معرفی پروژه
//               </NavLink>
//               <NavLink
//                 to="/paymentguide"
//                 className="text-lg text-white hover:text-secondary"
//                 onClick={() => setMenuOpen(false)}
//               >
//                 محاسبه آنلاین
//               </NavLink>
//               <NavLink
//                 to="/rules"
//                 className="text-lg text-white hover:text-secondary"
//                 onClick={() => setMenuOpen(false)}
//               >
//                 قوانین
//               </NavLink>
//               <NavLink
//                 to="/technician"
//                 className="text-lg text-white hover:text-secondary"
//                 onClick={() => setMenuOpen(false)}
//               >
//                 پنل تکنسین{" "}
//               </NavLink>

//               {/* ✅ دکمه ورود/ناحیه کاربری در موبایل */}
//               <div className="mt-6">
//                 {user ? (
//                   <div ref={dropdownRef} className="relative">
//                     <button
//                       onClick={() => setDropdownOpen(!dropdownOpen)}
//                       className="flex items-center gap-2 px-4 py-2 border-2 border-secondary rounded-lg text-white hover:border-blue-400 transition"
//                     >
//                       <FaUser className="text-lg" />
//                       <span>پیگیری سفارش({user.name})</span>
//                     </button>
//                     {dropdownOpen && (
//                       <div className="absolute right-0 mt-2 w-48 bg-white shadow-md rounded-md overflow-hidden">
//                         <NavLink
//                           to="/user-dashboard"
//                           className="block px-4 py-2 text-right text-gray-700 hover:bg-gray-200"
//                         >
//                           داشبورد
//                         </NavLink>
//                         <button
//                           onClick={logoutU}
//                           className="block w-full text-right px-4 py-2 text-red-600 hover:bg-gray-200"
//                         >
//                           خروج از حساب
//                         </button>
//                       </div>
//                     )}
//                   </div>
//                 ) : (
//                   <NavLink
//                     to="/user-dashboard"
//                     className="flex items-center gap-2 px-4 py-2 border border-separate rounded-lg text-white hover:border-secondary hover:shadow-secondary transition"
//                     onClick={() => setMenuOpen(false)}
//                   >
//                     <FaUser className="text-lg" />
//                     <span>پیگیری سفارش</span>
//                   </NavLink>
//                 )}
//               </div>
//             </nav>

//             {/* منوی دسکتاپ */}
//             <nav className="hidden md:flex gap-x-8">
//               {[
//                 { to: "/", label: "صفحه اصلی", icon: <FaHome /> },
//                 {
//                   to: "/projects",
//                   label: "معرفی پروژه",
//                   icon: <FaProjectDiagram />,
//                 },
//                 {
//                   to: "/paymentguide",
//                   label: "محاسبه آنلاین",
//                   icon: <FaCalculator />,
//                 },
//                 { to: "/rules", label: "قوانین", icon: <FaBook /> },
//                 {
//                   to: "/technician",
//                   label: "پنل تکنسین",
//                   icon: <FaTools />,
//                 },
//               ].map(({ to, label, icon }) => (
//                 <NavLink
//                   key={to}
//                   to={to}
//                   className="relative flex items-center gap-2 text-white hover:text-blue-100 transition group"
//                 >
//                   {icon} {/* 📌 آیکن اضافه شد */}
//                   {label}
//                   {/* 📌 خط انیمیشنی زیر لینک */}
//                   <span className="absolute right-0 bottom-[-4px] w-0 h-0.5 bg-secondary transition-all duration-300 group-hover:w-full"></span>
//                 </NavLink>
//               ))}
//             </nav>

//             {/* ✅ ناحیه کاربری در دسکتاپ */}
//             <nav>
//               {user ? (
//                 <div ref={dropdownRef} className="relative">
//                   <button
//                     onClick={() => setDropdownOpen(!dropdownOpen)}
//                     className="flex items-center gap-2 px-4 py-2 border-2 border-secondary rounded-lg text-white hover:border-blue-400 transition"
//                   >
//                     <FaUser className="text-lg" />
//                     <span>پیگیری سفارش ({user.name})</span>
//                   </button>
//                   {dropdownOpen && (
//                     <div className="absolute right-0 mt-2 w-48 bg-white shadow-md rounded-md overflow-hidden">
//                       <NavLink
//                         to="/user-dashboard"
//                         className="block text-right px-4 py-2 text-gray-700 hover:bg-gray-200"
//                       >
//                         داشبورد
//                       </NavLink>
//                       <button
//                         onClick={logoutU}
//                         className="block w-full text-right px-4 py-2 text-red-600 hover:bg-gray-200"
//                       >
//                         خروج از حساب
//                       </button>
//                     </div>
//                   )}
//                 </div>
//               ) : (
//                 <NavLink
//                   to="/user-dashboard"
//                   className="flex items-center gap-2 px-4 py-2 border-2 border-secondary rounded-lg text-white hover:border-secondary hover:shadow-secondary transition"
//                 >
//                   <FaUser className="text-lg" />
//                   <span>پیگیری سفارش</span>
//                 </NavLink>
//               )}
//             </nav>
//           </div>
//         </Container>
//       </header>
//       <div className="h-[80px] md:h-[100px]"></div>
//     </>
//   );
// };

// export default Navbar;
import React, { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../redux/auth/authSlice";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaUser,
  FaBars,
  FaTimes,
  FaHome,
  FaProjectDiagram,
  FaInfoCircle,
  FaPhoneAlt,
  FaCalculator,
  FaBook,
  FaTools,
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

  // ✅ سینک لاگ‌اوت از تب دیگه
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
      dispatch(logout());  // بدون پارامتر
      await dispatch(getGuestToken()); // گرفتن توکن مهمان
      navigate("/loginU"); // هدایت به لاگین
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
          <div className="relative container mx-auto flex justify-between items-center px-4 py-2">

            {/* لوگو */}
            <div className="hidden md:block">
              <NavLink to="/" className="hover:opacity-80 transition-opacity">
                <img
                  src={logo}
                  alt="Logo"
                  className="h-12 w-auto sm:h-14 md:h-16 lg:h-19 object-contain"
                  loading="lazy"
                />
              </NavLink>
            </div>

            {/* دکمه موبایل */}
            <button
              className="md:hidden text-white text-2xl"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>

            {/* منوی موبایل */}
            <nav
              ref={menuRef}
              className={`fixed top-0 right-0 w-2/3 h-screen bg-blue-950 bg-opacity-95 shadow-lg transform transition-transform duration-300 ease-in-out z-50 ${
                menuOpen ? "translate-x-0" : "translate-x-full"
              } md:hidden flex flex-col items-center pt-20 space-y-6`}
            >
              <NavLink
                to="/"
                className="text-lg text-white hover:text-secondary"
                onClick={() => setMenuOpen(false)}
              >
                صفحه اصلی
              </NavLink>
              <NavLink
                to="/projects"
                className="text-lg text-white hover:text-secondary"
                onClick={() => setMenuOpen(false)}
              >
                معرفی پروژه
              </NavLink>
              <NavLink
                to="/paymentguide"
                className="text-lg text-white hover:text-secondary"
                onClick={() => setMenuOpen(false)}
              >
                محاسبه آنلاین
              </NavLink>
              <NavLink
                to="/Delivery"
                className="text-lg text-white hover:text-secondary"
                onClick={() => setMenuOpen(false)}
              >
                پنل ارسال
              </NavLink>
              <NavLink
                to="/technician"
                className="text-lg text-white hover:text-secondary"
                onClick={() => setMenuOpen(false)}
              >
                پنل تکنسین
              </NavLink>

              {/* دکمه ورود یا پروفایل */}
              <div className="mt-6">
                {user ? (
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
                          className="block px-4 py-2 text-right text-gray-700 hover:bg-gray-200"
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
                    to="/user-dashboard"
                    className="flex items-center gap-2 px-4 py-2 border border-secondary rounded-lg text-white hover:border-secondary hover:shadow-secondary transition"
                    onClick={() => setMenuOpen(false)}
                  >
                    <FaUser className="text-lg" />
                    <span>پیگیری سفارش</span>
                  </NavLink>
                )}
              </div>
            </nav>

            {/* منوی دسکتاپ */}
            <nav className="hidden md:flex gap-x-8">
              {[ 
                { to: "/", label: "صفحه اصلی", icon: <FaHome /> },
                { to: "/projects", label: "معرفی پروژه", icon: <FaProjectDiagram /> },
                { to: "/paymentguide", label: "محاسبه آنلاین", icon: <FaCalculator /> },
                { to: "/Delivery", label: "ارسال", icon: <FaBook /> },
                { to: "/technician", label: "پنل تکنسین", icon: <FaTools /> },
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
              {user ? (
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
                  to="/user-dashboard"
                  className="flex items-center gap-2 px-4 py-2 border-2 border-secondary rounded-lg text-white hover:border-secondary hover:shadow-secondary transition"
                >
                  <FaUser className="text-lg" />
                  <span>پیگیری سفارش</span>
                </NavLink>
              )}
            </div>
          </div>
        </Container>
      </header>

      {/* فاصله زیر هدر */}
      <div className="h-[80px] md:h-[100px]"></div>
    </>
  );
};

export default Navbar;
