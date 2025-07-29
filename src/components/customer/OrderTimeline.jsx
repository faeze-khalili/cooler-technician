import React from "react";
import {
  FaClipboardList,
  FaTools,
  FaCheckCircle,
  FaUser,
  FaTruck,
  FaCheck,
  FaTimesCircle,
} from "react-icons/fa";

const normalSteps = [
  {
    id: 1,
    label: "ثبت سفارش",
    icon: FaClipboardList,
    description: "سفارش شما ثبت شد",
  },
  {
    id: 2,
    label: "در حال بررسی",
    icon: FaUser,
    description: "سفارش شما در حال بررسی است",
  },
  {
    id: 3,
    label: "ارجاع به نصاب",
    icon: FaTools,
    description: "سفارش به نصاب ارجاع شد",
  },
  {
    id: 4,
    label: "نصاب در راه",
    icon: FaTruck,
    description: "نصاب در مسیر شماست",
  },
  {
    id: 5,
    label: "تکمیل سفارش",
    icon: FaCheckCircle,
    description: "سفارش با موفقیت تکمیل شد",
  },
];

const OrderTimeline = ({ currentStep = 2,  }) => {
  const steps = [...normalSteps];

  // اگر مرحله ۶ به بالا بود یعنی شکست خورده → گام قرمز اضافه کن
  const isError = currentStep >= 6;

  if (isError) {
    steps.push({
      id: 6,
      label: "تکمیل ناموفق",
      icon: FaTimesCircle,
      description: serverMessage,
      error: true,
    });
  }

  const progressPercent = ((Math.min(currentStep, steps.length) - 1) / (steps.length - 1)) * 100;

  return (
    <div className="p-4 bg-gradient-to-r from-blue-950 to-blue-900 rounded-lg shadow-md text-white max-w-full">
      <h3 className="text-2xl font-bold mb-4 text-center">پیگیری سفارش</h3>

      <div className="relative flex justify-between items-center w-full max-w-4xl mx-auto py-4">
        {/* خط پس‌زمینه */}
        <div className="absolute top-1/2 w-full h-2 -z-10 bg-gray-300 rounded-full transform -translate-y-1/2"></div>

        {/* خط پیشرفت */}
        <div
          className="absolute top-1/2 right-0 h-2 rounded-full -z-5 transition-all duration-700 ease-in-out"
          style={{
            width: `${progressPercent}%`,
            background: isError
              ? "linear-gradient(90deg, #dc2626, #7f1d1d)"
              : "linear-gradient(90deg, #00a491, #1662a3)",
            transform: "translateY(-50%)",
          }}
        ></div>

        {/* مراحل */}
        {steps.map((step, index) => {
          const isLast = index === steps.length - 1;
          const isCompleted = index < currentStep - 1;
          const isActive = index === currentStep - 1;
          const Icon = step.icon;

          const bgColor = step.error
            ? "bg-red-600"
            : isCompleted
            ? "bg-[#00a491]"
            : isActive
            ? "bg-blue-600"
            : "bg-gray-400";

          const textColor = step.error
            ? "text-red-500"
            : isCompleted
            ? "text-[#00a491]"
            : isActive
            ? "text-blue-600"
            : "text-gray-400";

          return (
            <div key={step.id} className="flex-1 flex flex-col items-center text-center relative">
              {/* دایره مرحله */}
              <div
                className={`w-12 h-12 border-4 border-white rounded-full flex items-center justify-center text-white shadow-xl z-20 ${bgColor}`}
              >
                {isCompleted && !step.error ? (
                  <FaCheck className="text-xl" />
                ) : (
                  <Icon className="text-xl" />
                )}
              </div>

              {/* سایه مرحله */}
              <div
                className={`absolute w-14 h-14 rounded-full -z-10 transform -translate-y-2 blur-lg opacity-40 ${bgColor}`}
              ></div>

              {/* عنوان مرحله */}
              <p className={`mt-2 text-sm font-semibold ${textColor}`}>{step.label}</p>

              {/* توضیح */}
              <p className="text-xs text-gray-300">{step.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrderTimeline;
