// src/components/SplashScreen.jsx
import React, { useEffect } from "react";
import logoImage from "../../assets/img/ecool-Farsi.png";

export function SplashScreen({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 2500); 

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div
      className="fixed inset-0 bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 flex flex-col items-center justify-center"
      dir="rtl"
    >
      {/* پس‌زمینه تزیینی */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-br from-white/10 to-transparent rounded-full transform rotate-12"></div>
        <div className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-gradient-to-tr from-white/5 to-transparent rounded-full transform -rotate-12"></div>
      </div>

      {/* محتوا */}
      <div className="relative z-10 flex flex-col items-center">
        {/* لوگو */}
        <div className="mb-8 p-4 bg-white/15 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/20">
          <div className="w-24 h-24 bg-white rounded-2xl p-3 shadow-lg">
            <img
              src={logoImage}
              alt="nXPAX"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* عنوان اپ */}
        <div className="text-center mb-12">
          <h1 className="text-white text-2xl font-semibold mb-2 tracking-wide">
            پنل نصاب‌ها
          </h1>
          <p className="text-white/80 text-base">سیستم مدیریت نصب و خدمات</p>
        </div>

        {/* لودینگ */}
        <div className="flex items-center space-x-2 space-x-reverse">
          <div className="w-2 h-2 bg-white/70 rounded-full animate-pulse"></div>
          <div
            className="w-2 h-2 bg-white/50 rounded-full animate-pulse"
            style={{ animationDelay: "0.2s" }}
          ></div>
          <div
            className="w-2 h-2 bg-white/30 rounded-full animate-pulse"
            style={{ animationDelay: "0.4s" }}
          ></div>
        </div>
      </div>

      {/* نسخه پایین صفحه */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="text-white/60 text-sm">نسخه 1.0.0</div>
      </div>
    </div>
  );
}
