import React from "react";
import { FaUserPlus, FaCheckCircle, FaClipboardList, FaFileUpload, FaArrowRight, FaArrowDown, FaArrowLeft } from "react-icons/fa";

const steps = [
  { id: 1, title: "ثبت نام", step: "مرحله اول", description: "کاربران با وارد کردن اطلاعات خود، یک حساب ایجاد کرده و وارد سیستم می‌شوند.", icon: <FaUserPlus /> },
  { id: 2, title: "احراز هویت", step: "مرحله دوم", description: "کاربران باید مدارک هویتی خود را برای بررسی و تایید ارسال کنند.", icon: <FaCheckCircle /> },
  { id: 3, title: "ارسال سفارشات", step: "مرحله سوم", description: "کاربران می‌توانند سفارش‌های خود را ایجاد کرده و ارسال کنند.", icon: <FaClipboardList /> },

  { id: 4, title: "تحویل مستندات", step: "مرحله چهارم", description: "پس از انجام سفارش، کاربران مستندات نهایی را در سیستم بارگذاری می‌کنند.", icon: <FaFileUpload /> },
];

const Timeline = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-2 gap-12 relative">
      {steps.map((step, index) => (
        <div key={step.id} className="relative flex flex-col items-center text-center p-6 bg-white border border-dashed border-blue-900 rounded-lg shadow-md transition-all duration-300 hover:scale-105 hover:shadow-xl">
          {/* ✅ آیکن مرحله */}
          <div className="w-14 h-14 bg-blue-900 text-white flex items-center justify-center rounded-full shadow-md text-2xl mb-3 transition-all duration-300 hover:bg-[#F96E2A] hover:scale-110">
            {step.icon}
          </div>

          {/* ✅ عنوان و توضیحات مرحله */}
          <h4 className="text-sm font-semibold text-[#F96E2A]">{step.step}</h4>
          <h3 className="text-lg font-bold text-blue-900">{step.title}</h3>
          <p className="text-sm text-gray-700 mt-2">{step.description}</p>

          {/* ✅ فلش‌های بین مراحل */}
          {index === 0 && (
            <div className="hidden absolute left-[-25px] top-1/2 transform -translate-y-1/2 text-[#F96E2A] text-2xl">
              <FaArrowLeft />
            </div>
          )}
          {index === 1 && (
            <div className="hidden absolute bottom-[-25px] left-1/2 transform -translate-x-1/2 text-[#F96E2A] text-2xl rotate-[-45deg]">
              <FaArrowDown />
            </div>
          )}
          {index === 2 && (
            <div className="hidden absolute left-[-25px] top-1/2 transform -translate-y-1/2 text-[#F96E2A] text-2xl">
              <FaArrowLeft />
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Timeline;
