

// import React from "react";
// import { NavLink } from "react-router-dom";

// const Sidebar = ({ isOpen, toggleSidebar }) => {
//   return (
//     <div
//       className={`fixed top-0 right-0 h-full w-64 bg-blue-600 text-white shadow-lg z-50 transition-transform ${
//         isOpen ? "translate-x-0" : "translate-x-full"
//       } lg:translate-x-0 lg:static`}
//     >
//       <div className="p-4 text-xl font-bold">منوی کاربری</div>
//       <nav className="mt-4">
//         <ul className="space-y-4">
//           <li>
//             <NavLink
//               to="/dashboard"
//               className={({ isActive }) =>
//                 isActive
//                   ? "block px-4 py-2 bg-blue-500 rounded"
//                   : "block px-4 py-2 hover:bg-blue-500 rounded"
//               }
//               onClick={toggleSidebar} // بستن سایدبار بعد از کلیک
//             >
//               داشبورد
//             </NavLink>
//           </li>
//           <li>
//             <NavLink
//               to="/dashboard/profile"
//               className={({ isActive }) =>
//                 isActive
//                   ? "block px-4 py-2 bg-blue-500 rounded"
//                   : "block px-4 py-2 hover:bg-blue-500 rounded"
//               }
//               onClick={toggleSidebar}
//             >
//               پروفایل
//             </NavLink>
//           </li>
//           <li>
//             <NavLink
//               to="/dashboard/orders"
//               className={({ isActive }) =>
//                 isActive
//                   ? "block px-4 py-2 bg-blue-500 rounded"
//                   : "block px-4 py-2 hover:bg-blue-500 rounded"
//               }
//               onClick={toggleSidebar}
//             >
//               سفارش‌ها
//             </NavLink>
//           </li>
//           <li>
//             <NavLink
//             to="/dashboard/completed-orders"
//               className={({ isActive }) =>
//                 isActive
//                   ? "block px-4 py-2 bg-blue-500 rounded"
//                   : "block px-4 py-2 hover:bg-blue-500 rounded"
//               }
//               onClick={toggleSidebar}
//             >
//               سفارشات تکمیل شده
//             </NavLink>
//           </li>
//           <li>
//             <NavLink
//               to="/dashboard/settings"
//               className={({ isActive }) =>
//                 isActive
//                   ? "block px-4 py-2 bg-blue-500 rounded"
//                   : "block px-4 py-2 hover:bg-blue-500 rounded"
//               }
//               onClick={toggleSidebar}
//             >
//               تنظیمات
//             </NavLink>
//           </li>
//         </ul>
//       </nav>
//     </div>
//   );
// };

// export default Sidebar;
// import React, { useState } from "react";
// import Drawer from "devextreme-react/drawer";
// import { NavLink } from "react-router-dom";
// import { FaHome, FaUser, FaBox, FaCheckCircle, FaCog, FaBars, FaTimes } from "react-icons/fa";

// const Sidebar = () => {
//   const [isOpen, setIsOpen] = useState(false); // کنترل باز و بسته بودن سایدبار

//   const toggleSidebar = () => {
//     setIsOpen(!isOpen); // تغییر وضعیت باز و بسته بودن سایدبار
//   };

//   const menuItems = [
//     { id: 1, text: "داشبورد", icon: <FaHome />, path: "/dashboard" },
//     { id: 2, text: "پروفایل", icon: <FaUser />, path: "/dashboard/profile" },
//     { id: 3, text: "سفارش‌ها", icon: <FaBox />, path: "/dashboard/orders" },
//     { id: 4, text: "سفارشات تکمیل شده", icon: <FaCheckCircle />, path: "/dashboard/completed-orders" },
//     { id: 5, text: "تنظیمات", icon: <FaCog />, path: "/dashboard/settings" },
//   ];

//   return (
//     <div>
//       {/* دکمه همبرگری */}
//       <div className="lg:hidden fixed top-5 right-5 z-50">
//         <button
//           onClick={toggleSidebar}
//           className="text-white p-3 bg-blue-600 rounded-full shadow-lg hover:bg-blue-700"
//         >
//           {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
//         </button>
//       </div>

//       {/* سایدبار */}
//       <Drawer
//         opened={isOpen}
//         position="right"
//         closeOnOutsideClick={true} // بسته شدن با کلیک بیرون
//         onHiding={() => setIsOpen(false)}
//         revealMode="expand" // حالت نمایش و مخفی شدن
//         minSize={0} // مقدار صفر برای مخفی کردن کامل در حالت بسته
//         maxSize={300} // مقدار حداکثری در حالت باز
//         className="bg-blue-600 text-white h-full fixed shadow-lg"
//       >
//         <div className="p-4 text-xl font-bold border-b border-blue-400">
//           منوی کاربری
//         </div>
//         <div className="flex flex-col space-y-2 px-4 py-2">
//           {menuItems.map((item) => (
//             <NavLink
//               key={item.id}
//               to={item.path}
//               className={({ isActive }) =>
//                 `flex items-center py-3 px-4 hover:bg-blue-500 rounded cursor-pointer ${
//                   isActive ? "bg-blue-700 font-bold" : ""
//                 }`
//               }
//               onClick={() => {
//                 if (window.innerWidth < 1024) setIsOpen(false); // بسته شدن سایدبار در موبایل
//               }}
//             >
//               <div className="text-xl">{item.icon}</div>
//               <span className="ml-2">{item.text}</span>
//             </NavLink>
//           ))}
//         </div>
//       </Drawer>
//     </div>
//   );
// };

// export default Sidebar;

import React, { useState, useEffect } from "react";
import { FaHome, FaUser, FaBox, FaCheckCircle, FaCog } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import Drawer from "devextreme-react/drawer";
import "devextreme/dist/css/dx.light.css";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false); // State for drawer toggle
  const [isMobile, setIsMobile] = useState(false);

  // Toggle Sidebar for Mobile
  const toggleSidebar = () => setIsOpen(!isOpen);

  // Check if screen size is mobile
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024); // Detect screen size
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div>
      {/* Sidebar */}
      <Drawer
        opened={isOpen}
        position="right"
        closeOnOutsideClick={true}
        onHiding={() => setIsOpen(false)}
        revealMode="slide"
        height="100%" // Ensure sidebar height is full screen
        className="lg:w-64 w-full bg-blue-600 text-white"
      >
        <div className="p-4 text-xl font-bold">منوی کاربری</div>
        <nav className="flex flex-col items-stretch space-y-10">
          <li>
            <NavLink
              to="/dashboard"
              className="flex items-center px-4 py-2 hover:bg-blue-700"
              onClick={() => setIsOpen(false)}
            >
              <FaHome className="mx-4 text-white" size={20} /> {/* added space between icon and text */}
              <span className="text-white">داشبورد</span> {/* Text color white */}
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/dashboard/profile"
              className="flex items-center px-4 py-2 hover:bg-blue-700"
              onClick={() => setIsOpen(false)}
            >
              <FaUser className="mx-4 text-white" size={20} />
              <span className="text-white">پروفایل</span>
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/orders"
              className="flex items-center px-4 py-2 hover:bg-blue-700"
              onClick={() => setIsOpen(false)}
            >
              <FaBox className="mx-4 text-white" size={20} />
              <span className="text-white">سفارش‌ها</span>
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/completed-orders"
              className="flex items-center px-4 py-2 hover:bg-blue-700"
              onClick={() => setIsOpen(false)}
            >
              <FaCheckCircle className="mx-4 text-white" size={20} />
              <span className="text-white">سفارشات تکمیل شده</span>
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/settings"
              className="flex items-center px-4 py-2 hover:bg-blue-700"
              onClick={() => setIsOpen(false)}
            >
              <FaCog className="mx-4 text-white" size={20} />
              <span className="text-white">تنظیمات</span>
            </NavLink>
          </li>
        </nav>
      </Drawer>

      {/* Mobile Hamburger Button */}
      {/* <div className="lg:hidden fixed top-5 left-5 z-50">
        <button
          onClick={toggleSidebar}
          className="text-white p-3 bg-blue-600 rounded-full shadow-lg hover:bg-blue-700"
        >
          {isOpen ? (
            <FaTimes size={24} />
          ) : (
            <FaBars size={24} />
          )}
        </button>
      </div> */}
    </div>
  );
};

export default Sidebar;


