// import React from 'react';
// import { Link } from 'react-router-dom';

// const ForbiddenPage = () => {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-300 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center px-4">
//       <div className="max-w-2xl w-full bg-white dark:bg-gray-900 rounded-xl shadow-xl p-8 md:p-12 text-center transition-all duration-300">
//         <div className="flex justify-center mb-6">
//           <svg
//             className="w-24 h-24 text-red-500 dark:text-red-400 animate-pulse"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="1.5"
//             viewBox="0 0 24 24"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               d="M12 9v2m0 4h.01M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9z"
//             />
//           </svg>
//         </div>
//         <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
//           403 - دسترسی غیرمجاز
//         </h1>
//         <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
//           متأسفانه شما اجازهٔ دسترسی به این صفحه را ندارید.
//         </p>
//         <Link
//           to="/"
//           className="inline-block bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-6 rounded-md transition duration-300"
//         >
//           بازگشت به صفحه اصلی
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default ForbiddenPage;

import React, { useState, useEffect } from 'react';
import { FaHome, FaLock, FaShieldAlt } from "react-icons/fa";

// Mock Link component for demo
const Link = ({ to, children, className, ...props }) => (
  <a href={to} className={className} {...props}>
    {children}
  </a>
);

const ForbiddenPage = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [glitchEffect, setGlitchEffect] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Animation on mount
    setTimeout(() => setIsVisible(true), 100);
    
    // Glitch effect every 4 seconds
    const glitchInterval = setInterval(() => {
      setGlitchEffect(true);
      setTimeout(() => setGlitchEffect(false), 300);
    }, 4000);

    // Mouse tracking for subtle effects
    const handleMouseMove = (e) => {
      setMousePosition({ 
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      });
    };
    
    window.addEventListener("mousemove", handleMouseMove);
    
    return () => {
      clearInterval(glitchInterval);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-gray-100 to-gray-300 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center px-4 overflow-hidden">
      
      {/* Animated background elements */}
      <div className="absolute inset-0">
        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-red-500 rounded-full opacity-20 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
        
        {/* Warning lines */}
        <div className="absolute inset-0 opacity-5">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute h-px bg-red-500 animate-pulse"
              style={{
                left: '0',
                right: '0',
                top: `${(i + 1) * 12.5}%`,
                animationDelay: `${i * 0.2}s`,
                animationDuration: '2s'
              }}
            />
          ))}
        </div>

        {/* Mouse-following gradient */}
        <div 
          className="absolute inset-0 opacity-10 transition-all duration-1000 ease-out"
          style={{
            background: `radial-gradient(600px circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(239, 68, 68, 0.3), transparent 40%)`
          }}
        />
      </div>

      {/* Main Content */}
      <div className={`relative z-10 max-w-2xl w-full bg-white dark:bg-gray-900 rounded-xl shadow-2xl p-8 md:p-12 text-center transition-all duration-1000 transform ${
        isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-8 opacity-0 scale-95'
      } ${glitchEffect ? 'animate-pulse' : ''}`}>
        
        {/* Glow effect behind card */}
        <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 to-pink-500/10 rounded-xl blur-xl -z-10 opacity-50" />
        
        {/* 403 Number with glitch effect */}
        <div className="relative mb-6">
          <div className={`text-6xl md:text-7xl font-bold bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent mb-4 ${
            glitchEffect ? 'animate-bounce' : ''
          }`}>
            403
          </div>
          {glitchEffect && (
            <div className="absolute inset-0 text-6xl md:text-7xl font-bold text-red-500/20 animate-ping">
              403
            </div>
          )}
        </div>

        {/* Lock Icon with animation */}
        <div className="flex justify-center mb-6 relative">
          <div className="relative">
            <FaLock className="w-16 h-16 text-red-500 dark:text-red-400 animate-bounce" />
            <div className="absolute inset-0 w-16 h-16 text-red-500/20 animate-ping">
              <FaLock />
            </div>
          </div>
          
          {/* Shield icons around the lock */}
          <FaShieldAlt className="absolute -top-2 -left-8 w-6 h-6 text-red-400 opacity-60 animate-pulse" style={{animationDelay: '0.5s'}} />
          <FaShieldAlt className="absolute -top-2 -right-8 w-6 h-6 text-red-400 opacity-60 animate-pulse" style={{animationDelay: '1s'}} />
          <FaShieldAlt className="absolute -bottom-2 -left-8 w-6 h-6 text-red-400 opacity-60 animate-pulse" style={{animationDelay: '1.5s'}} />
          <FaShieldAlt className="absolute -bottom-2 -right-8 w-6 h-6 text-red-400 opacity-60 animate-pulse" style={{animationDelay: '2s'}} />
        </div>

        {/* Title with gradient text */}
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 via-red-600 to-gray-800 dark:from-white dark:via-red-400 dark:to-white bg-clip-text text-transparent mb-4">
          403 - دسترسی غیرمجاز
        </h1>
        
        {/* Description with better styling */}
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
          متأسفانه شما اجازهٔ دسترسی به این صفحه را ندارید.
          <br />
          <span className="text-red-500 font-semibold">لطفاً با مدیر سیستم تماس بگیرید.</span>
        </p>
        
        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          {/* Home Button */}
          <Link
            to="/"
            className="group relative px-8 py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-full shadow-xl flex items-center gap-3 transition-all duration-300 hover:scale-105 hover:shadow-2xl overflow-hidden"
          >
            {/* Button background animation */}
            <div className="absolute inset-0 bg-gradient-to-r from-red-400 to-red-600 opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-full" />
            
            <FaHome className="text-xl relative z-10 group-hover:animate-bounce" />
            <span className="relative z-10">بازگشت به صفحه اصلی</span>
            
            {/* Ripple effect */}
            <div className="absolute inset-0 rounded-full opacity-0 group-hover:animate-ping group-hover:opacity-20 bg-red-300" />
          </Link>

          {/* Contact Support Button */}
          <button className="group px-8 py-3 border-2 border-red-500 text-red-500 dark:text-red-400 rounded-full font-semibold flex items-center gap-3 transition-all duration-300 hover:bg-red-500 hover:text-white hover:scale-105">
            <FaShieldAlt className="text-xl group-hover:animate-spin" />
            <span>تماس با پشتیبانی</span>
          </button>
        </div>

        {/* Additional info */}
        <div className="mt-8 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
          <p className="text-sm text-red-600 dark:text-red-400">
            <strong>کد خطا:</strong> HTTP 403 Forbidden
            <br />
            <strong>زمان:</strong> {new Date().toLocaleString('fa-IR')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForbiddenPage;