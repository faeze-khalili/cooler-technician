// components/customer/OrderTimeline.js
import React from "react";
import { FaClipboardList, FaTools, FaCheckCircle, FaUser, FaTruck, FaCheck } from "react-icons/fa";

const steps = [
  { id: 1, label: "ثبت سفارش", icon: FaClipboardList, description: "سفارش شما ثبت شد" },
  { id: 2, label: "در حال بررسی", icon: FaUser, description: "سفارش شما در حال بررسی است" },
  { id: 3, label: "ارجاع به تکنسین", icon: FaTools, description: "سفارش به تکنسین ارجاع شد" },
  { id: 4, label: "نصاب در راه", icon: FaTruck, description: "نصاب در مسیر شماست" },
  { id: 5, label: "تکمیل سفارش", icon: FaCheckCircle, description: "سفارش با موفقیت تکمیل شد" },
];

const OrderTimeline = ({ currentStep = 2 }) => {
  const progressPercent = ((currentStep - 1) / (steps.length - 1)) * 100;

  return (
    <div className="p-4 bg-gradient-to-r from-blue-950 to-blue-900 rounded-lg shadow-md text-white max-w-full">
      <h3 className="text-2xl font-bold mb-4 text-center">پیگیری سفارش</h3>

      <div className="relative flex justify-between items-center w-full max-w-4xl mx-auto py-4">
        {/* 🔥 خط پیشرفت پس‌زمینه */}
        <div className="absolute top-1/2 w-full h-2 -z-10 bg-gray-300 rounded-full transform -translate-y-1/2"></div>

        {/* 🔥 خط پیشرفت اصلی */}
        <div
          className="absolute top-1/2 right-0 h-2 rounded-full -z-5 transition-all duration-700 ease-in-out"
          style={{
            width: `${progressPercent}%`,
            background: "linear-gradient(90deg, #00a491, #1662a3)",
            transform: "translateY(-50%)",
          }}
        ></div>

        {steps.map((step, index) => {
          const isActive = currentStep === step.id;
          const isCompleted = currentStep > step.id;
          const Icon = step.icon;

          return (
            <div
              key={step.id}
              className={`flex-1 flex flex-col items-center text-center relative transition-all ${
                index === 0 ? "mr-0" : index === steps.length - 1 ? "ml-0" : "mx-0"
              }`}
            >
              {/* ✅ دایره وضعیت */}
              <div
                className={`w-12 h-12 sm:w-10 sm:h-10 lg:w-14 lg:h-14 border-4 border-white rounded-full flex items-center justify-center text-white shadow-xl transition-all duration-500 relative z-20 ${
                  isCompleted ? "bg-[#00a491]" : isActive ? "bg-blue-600" : "bg-gray-400"
                }`}
                style={{ marginBottom: "4px" }}
              >
                {isCompleted ? (
                  <FaCheck className="text-2xl" />
                ) : (
                  <Icon className="text-2xl sm:text-lg lg:text-2xl" />
                )}
              </div>

              {/* ✅ سایه دایره */}
              <div
                className={`absolute w-14 h-14 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full -z-10 transform -translate-y-2 blur-lg opacity-40 ${
                  isCompleted ? "bg-[#00a491]" : isActive ? "bg-blue-600" : "bg-gray-400"
                }`}
              ></div>

              {/* ✅ عنوان مرحله */}
              <p
                className={`mt-2 text-sm sm:text-xs lg:text-sm font-semibold ${
                  isCompleted ? "text-[#00a491]" : isActive ? "text-blue-600" : "text-gray-400"
                }`}
              >
                {step.label}
              </p>

              {/* ✅ توضیحات مرحله */}
              <p
                className={`text-xs sm:text-[10px] lg:text-xs ${
                  isCompleted ? "text-gray-200" : isActive ? "text-gray-300" : "text-gray-500"
                }`}
              >
                {step.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrderTimeline;
