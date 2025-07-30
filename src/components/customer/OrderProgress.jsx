import React, { useState, useEffect } from "react";
import PendingIcon from "./PendingIcon";
import InProgressIcon from "./InProgressIcon";
import AssignedIcon from "./AssignedIcon";
import DeliveredIcon from "./DeliveredIcon";
import { FaBox, FaTools, FaExclamationTriangle } from "react-icons/fa";

const statusSteps = [
  {
    value: 0,
    key: "Pending",
    label: "در انتظار پرداخت",
    description: "سفارش شما ثبت شده و در انتظار پرداخت است.",
    icon: PendingIcon,
  },
  {
    value: 1,
    key: "Assigned",
    label: "تخصیص داده شده",
    description: "سفارش شما با موفقیت پرداخت و ثبت شده و در حال بررسی است.",
    icon: AssignedIcon,
  },
  {
    value: 2,
    key: "InProgress",
    label: "در حال انجام",
    description: "سفارش شما در حال انجام است.",
    icon: InProgressIcon,
  },
  {
    value: 3,
    key: "Delivered",
    label: "تحویل داده شده",
    description: "سفارش شما تحویل داده شده است.",
    icon: DeliveredIcon,
  },
  {
    value: 4,
    key: "Delivered",
    label: "در انتظار نصب",
    description: "سفارش تحویل داده شده و در انتظار تخصیص نصاب است.",
    icon: FaBox,
  },
  {
    value: 5,
    key: "Completed",
    label: "نصب شده",
    description: "سفارش شما با موفقیت نصب شده است.",
    icon: FaTools,
  },
  {
    value: 6,
    key: "Paused",
    label: "وقفه در انجام",
    description: "وقفه در انجام روند کار",
    icon: FaExclamationTriangle,
  },
];

const OrderProgress = ({ currentStep = 0, statusTitle = "" }) => {
  const [activeTooltip, setActiveTooltip] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  // برای وضعیت‌های 6 به بالا، مرحله آخر (وقفه) را نمایش می‌دهیم
  const displayStep = currentStep >= 6 ? 6 : currentStep;
  const currentStepData = statusSteps.find((step) => step.value === displayStep);
  
  // محاسبه درصد پیشرفت
  const completedPercentage = displayStep >= 6 
    ? 100 // اگر وقفه است، نوار پیشرفت کامل اما قرمز
    : Math.min((displayStep / (statusSteps.length - 2)) * 100, 100); // منهای مرحله وقفه

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  if (!currentStepData) {
    return (
      <div className="text-center text-red-600 py-6">
        مرحله‌ی مشخص‌شده نامعتبر است.
      </div>
    );
  }

  const isCancelled = currentStepData.key === "Cancelled";
  const isPaused = currentStep >= 6;

  return (
    <div className="w-full py-8 px-4 flex flex-col items-center">
      {/* Step Info */}
      <div className="mb-6 text-center">
        <h2 className={`text-xl font-bold ${isPaused ? 'text-red-600' : 'text-blue-800'}`}>
          {statusTitle || currentStepData.label}
        </h2>
        <p className="text-gray-700 mt-2">{currentStepData.description}</p>
       
      </div>

      {/* Progress Line */}
      <div className="relative w-full max-w-3xl">
        <div className="absolute top-1/2 w-full h-2 bg-gray-300 rounded-full transform -translate-y-1/2"></div>
        <div
          className={`absolute top-1/2 h-2 rounded-full transform -translate-y-1/2 transition-all duration-500 ${
            isCancelled || isPaused ? "bg-red-600" : "bg-blue-600"
          }`}
          style={{ width: `${completedPercentage}%` }}
        ></div>

        {/* Steps */}
        <div className="flex justify-between items-center relative z-10">
          {statusSteps.map((step) => {
            // اگر کد وضعیت 5 یا کمتر است، مرحله وقفه (6) را نشان نده
            if (currentStep <= 5 && step.value === 6) {
              return null;
            }
            // برای وضعیت‌های 6 به بالا، فقط مراحل عادی و مرحله وقفه را نمایش می‌دهیم
            if (currentStep >= 6 && step.value !== 6 && step.value > 5) {
              return null;
            }
            
            const isActive = displayStep === step.value;
            const isCompleted = displayStep > step.value && step.value <= 5;

            const getCircleStyle = () => {
              if (isPaused && step.value === 6) return "bg-red-600";
              if (isCancelled && step.value === displayStep) return "bg-red-600";
              if (isCompleted) return "bg-green-500";
              if (isActive) return step.value === 6 ? "bg-red-600" : "bg-blue-600";
              return "bg-gray-400";
            };

            const isTooltipVisible =
              (!isMobile && activeTooltip === step.value) || (!isMobile && false);

            return (
              <div
                key={step.value}
                className="relative flex flex-col items-center text-center group cursor-pointer"
                onClick={() =>
                  isMobile
                    ? setActiveTooltip(activeTooltip === step.value ? null : step.value)
                    : null
                }
                onMouseEnter={() => !isMobile && setActiveTooltip(step.value)}
                onMouseLeave={() => !isMobile && setActiveTooltip(null)}
              >
                <div
                  className={`w-10 h-10 sm:w-8 sm:h-8 lg:w-10 lg:h-10 border-4 border-white rounded-full flex items-center justify-center text-white shadow-md transition-all duration-300 ${getCircleStyle()}`}
                >
                  {React.createElement(step.icon, {
                    className: "w-4 h-4 sm:w-5 sm:h-5 lg:w-5 lg:h-5 text-white",
                  })}
                </div>

                {/* Tooltip */}
                <div
                  className={`absolute bottom-full mb-2 px-1 py-1 ${
                    step.value === 6 ? 'bg-red-600' : 'bg-blue-800'
                  } text-white text-[10px] rounded shadow-lg max-w-[200px] transition-all duration-300
                    ${
                      activeTooltip === step.value
                        ? "opacity-100 translate-y-0 visible"
                        : "opacity-0 translate-y-2 invisible"
                    }
                  `}
                >
                  <div className="font-bold mb-1">{step.label}</div>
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