// 📁 components/customer/OrderProgress.js
import React from "react";
import {
  FaClipboardList,
  FaUser,
  FaTools,
  FaTruck,
  FaCheckCircle,
} from "react-icons/fa";

const steps = [
  { id: 1, label: "ثبت سفارش", description: "سفارش شما ثبت شده و در انتظار بررسی است.", icon: FaClipboardList },
  { id: 2, label: "در حال بررسی", description: "در حال بررسی سفارش شما توسط پشتیبانی.", icon: FaUser },
  { id: 3, label: "ارجاع به تکنسین", description: "سفارش شما به تکنسین مربوطه ارجاع شده است.", icon: FaTools },
  { id: 4, label: "نصاب در راه", description: "تکنسین در راه محل شما است.", icon: FaTruck },
  { id: 5, label: "تکمیل سفارش", description: "سفارش شما با موفقیت تکمیل شد.", icon: FaCheckCircle },
];

const OrderProgress = ({ currentStep = 1 }) => {
  const currentStepData = steps.find((step) => step.id === currentStep);

  return (
    <div className="w-full py-8 px-4 flex flex-col items-center">
      
      {/* نمایش عنوان و توضیحات مرحله */}
      <div className="mb-6 text-center">
        <h2 className="text-xl font-bold text-blue-800">{currentStepData.label}</h2>
        <p className="text-gray-700 mt-2">{currentStepData.description}</p>
      </div>

      {/* نوار پیشرفت */}
      <div className="relative w-full max-w-3xl">
        
        {/* خط پیشرفت پس‌زمینه */}
        <div className="absolute top-1/2 w-full h-2 bg-gray-300 rounded-full transform -translate-y-1/2"></div>
        
        {/* خط پیشرفت اصلی */}
        <div
          className="absolute top-1/2 h-2 bg-blue-600 rounded-full transform -translate-y-1/2 transition-all duration-500"
          style={{
            width: `${((currentStep - 1) / (steps.length - 1)) * 100}%`,
          }}
        ></div>

        {/* مراحل */}
        <div className="flex justify-between items-center relative z-10">
          {steps.map((step) => {
            const isActive = currentStep === step.id;
            const isCompleted = currentStep > step.id;

            return (
              <div key={step.id} className="flex flex-col items-center">
                
                {/* دایره وضعیت */}
                <div
                  className={`w-10 h-10 sm:w-8 sm:h-8 lg:w-12 lg:h-12 border-4 border-white rounded-full flex items-center justify-center text-white shadow-md transition-all duration-300 ${
                    isCompleted
                      ? "bg-green-500"
                      : isActive
                      ? "bg-blue-600"
                      : "bg-gray-400"
                  }`}
                >
                  {React.createElement(step.icon, {
                    className: "text-lg sm:text-base lg:text-xl",
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default OrderProgress;
