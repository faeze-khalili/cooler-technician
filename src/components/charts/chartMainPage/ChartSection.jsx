import React from "react";
import ChartComponent from "./Chart";

const ChartSection = () => {
  return (
    <div className="flex flex-col sm:flex-row-reverse items-center justify-between p-4 sm:p-8 bg-white rounded-lg shadow-md w-full max-w-6xl mx-auto">
      
      {/* 📊 بخش نمودار (۲/۳ در دسکتاپ، ۱۰۰٪ در موبایل) */}
      <div className="w-full sm:w-2/3 flex justify-center">
        <ChartComponent />
      </div>

      {/* ℹ️ بخش توضیحات (۱/۳ در دسکتاپ، ۱۰۰٪ در موبایل) */}
      <div className="w-full sm:w-1/3 p-4 text-center sm:text-right mt-6 sm:mt-0">
        <h2 className="text-lg sm:text-2xl font-bold text-gray-800">مصرف انرژی کمتر با کولر ما! ⚡❄</h2>
        <p className="mt-2 text-sm sm:text-base text-gray-600">
          با کولر کم‌مصرف ما، هزینه‌های برق شما به شدت کاهش پیدا می‌کند.  
          نمودار سمت راست، **کاهش مصرف انرژی در طول یک سال** را نشان می‌دهد.  
        </p>
        <button className="mt-3 px-4 py-2 bg-blue-500 text-white rounded-md shadow-md hover:bg-blue-600 transition text-sm sm:text-base">
          اطلاعات بیشتر
        </button>
      </div>

    </div>
  );
};

export default ChartSection;
