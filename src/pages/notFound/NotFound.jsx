// import { Link } from "react-router-dom";
// import { FaHome, FaExclamationTriangle } from "react-icons/fa";
// import bannerImage from "../../assets/img/4044.webp";
// import logo from "../../assets/img/farsi.svg";
// const NotFound = () => {
//   return (
//     <div className="flex flex-col min-h-screen bg-blue-900 text-white">
//       {/* 🔹 هدر */}
//       <header className="py-4 bg-blue-800 text-center text-lg font-semibold shadow-md mx-auto w-full flex justify-center items-center">
//         <Link to="/" className="hover:opacity-80 transition-opacity">
//           <img
//             src={logo}
//             alt="Logo"
//             className="h-12 w-auto sm:h-14 md:h-16 lg:h-19 object-contain"
//             loading="lazy"
//             width="196"
//             height="66"
//           />
//         </Link>{" "}
//       </header>

//       {/* 🔹 محتوای اصلی */}
//       <main className="flex flex-col items-center justify-center flex-grow text-center px-6 py-8">
//         {/* 📌 آیکن هشدار 404 */}

//         {/* 📌 تصویر 404 */}
//         <img
//           src={bannerImage}
//           width="400"
//           height="400"
//           alt="صفحه پیدا نشد"
//           className="w-full max-w-md mb-6"
//           loading="lazy"
//         />
//         <FaExclamationTriangle className="text-secondary text-4xl mb-4" />

//         {/* 📌 متن اصلی */}
//         <h1 className="text-2xl font-bold py-4">صفحه‌ای که دنبالشی پیدا نشد!</h1>
//         <p className="text-gray-300 mt-4 max-w-lg py-6">
//           ممکنه لینک اشتباه باشه یا این صفحه حذف شده باشه. لطفاً برگرد به صفحه
//           اصلی.
//         </p>
//         {/* 🔹 دکمه برگشت */}
//         <Link
//           to="/"
//           className="mt-4 px-6 py-3 bg-white text-blue-900 rounded-full shadow-lg flex items-center gap-2 transition duration-300 hover:bg-gray-200 hover:scale-105"
//         >
//           <FaHome className="text-blue-900 text-lg" />
//           برگشت به صفحه اصلی
//         </Link>
//       </main>

//       {/* 🔹 فوتر */}
//       <footer className="py-4 bg-blue-800 text-center text-sm text-gray-300">
//         <p>&copy; 2025 تمامی حقوق محفوظ است.</p>
//       </footer>
//     </div>
//   );
// };

// export default NotFound;

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaHome, FaExclamationTriangle } from "react-icons/fa";
import bannerImage from "../../assets/img/4044.webp";
import logo from "../../assets/img/farsi.svg";

const NotFound = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Animation on mount
    setTimeout(() => setIsVisible(true), 100);
    
    // Mouse tracking for subtle effects
    const handleMouseMove = (e) => {
      setMousePosition({ 
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      });
    };
    
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="relative flex flex-col min-h-screen bg-blue-900 text-white overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        {/* Floating particles */}
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full opacity-30 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
        
        {/* Gradient overlay that follows mouse */}
        <div 
          className="absolute inset-0 opacity-10 transition-all duration-1000 ease-out"
          style={{
            background: `radial-gradient(600px circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(59, 130, 246, 0.3), transparent 40%)`
          }}
        />
      </div>

      {/* Header */}
      <header className="relative z-10 py-2 px-4 backdrop-blur-sm text-lg font-semibold shadow-lg border-b border-blue-700/50 mx-auto w-full flex justify-start items-center">
        <Link to="/" className="group transition-all duration-300 hover:scale-105">
          <img
            src={logo}
            alt="Logo"
            className="h-6 w-auto md:h-8 lg:h-10 object-contain filter drop-shadow-lg group-hover:drop-shadow-xl transition-all duration-300"
            loading="lazy"
            width="196"
          />
        </Link>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex flex-col items-center justify-center flex-grow text-center px-6 py-2">
        <div className={`transform transition-all duration-1000 ease-out ${
          isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-8 opacity-0 scale-95'
        }`}>
          
          {/* Image with enhanced styling */}
          <div className="relative mb-4 group">
            <img
              src={bannerImage}
              width="400"
              height="400"
              alt="صفحه پیدا نشد"
              className="w-full max-w-md mx-auto transform transition-all duration-500 group-hover:scale-105 group-hover:shadow-blue-500/20"
              loading="lazy"
            />
            {/* Glow effect behind image */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl blur-xl -z-10 opacity-50 group-hover:opacity-75 transition-all duration-500" />
          </div>

          {/* Warning icon with enhanced animation */}
          <div className="relative mb-6 mt-[-100px]">
            <FaExclamationTriangle className="text-yellow-400 text-5xl mb-4 mx-auto animate-bounce drop-shadow-lg" />
            <div className="absolute inset-0 text-yellow-400/20 text-5xl animate-ping">
              <FaExclamationTriangle className="mx-auto mt-4" />
            </div>
          </div>

          {/* Title with gradient text */}
          <h1 className="text-3xl md:text-4xl font-bold py-4 bg-gradient-to-r from-white via-blue-200 to-cyan-300 bg-clip-text text-transparent animate-pulse">
            صفحه‌ای که دنبالشی پیدا نشد!
          </h1>
          
          {/* Description with better spacing */}
          <p className="text-gray-300 mt-4 max-w-lg py-6 text-lg leading-relaxed">
            ممکنه لینک اشتباه باشه یا این صفحه حذف شده باشه. 
            <br />
            <span className="text-blue-300">لطفاً برگرد به صفحه اصلی.</span>
          </p>
          
          {/* Enhanced button */}
          <Link
            to="/"
            className="group relative mt-6 px-8 py-4 bg-white text-blue-900 rounded-full shadow-xl flex items-center gap-3 transition-all duration-300 hover:bg-blue-50 hover:scale-105 hover:shadow-2xl mx-auto w-fit overflow-hidden"
          >
            {/* Button background animation */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 opacity-0 group-hover:opacity-10 transition-all duration-300 rounded-full" />
            
            <FaHome className="text-blue-900 text-xl relative z-10 group-hover:animate-bounce" />
            <span className="font-semibold text-lg relative z-10">برگشت به صفحه اصلی</span>
            
            {/* Ripple effect */}
            <div className="absolute inset-0 rounded-full opacity-0 group-hover:animate-ping group-hover:opacity-20 bg-blue-500" />
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-4 bg-blue-800/80 backdrop-blur-sm text-center text-sm text-gray-300 border-t border-blue-700/50">
        <p>&copy; 2025 تمامی حقوق محفوظ است.</p>
      </footer>
    </div>
  );
};

export default NotFound;