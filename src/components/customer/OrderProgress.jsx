import React from "react";
import {
  FaMoneyCheckAlt,    // پرداخت
  FaUserCog,          // تخصیص تکنسین
  FaSpinner,          // در حال انجام
  FaBox,              // تحویل کالا
  FaTools             // نصب نهایی
} from "react-icons/fa";



const statusSteps = [
  {
    value: 0,
    key: "Pending",
    label: "در انتظار پرداخت",
    description: "سفارش شما ثبت شده و در انتظار پرداخت است.",
    icon: FaMoneyCheckAlt,
  },
  {
    value: 1,
    key: "Assigned",
    label: "تخصیص داده شده",
    description: "سفارش شما با موفقیت پرداخت و ثبت شده و در حال بررسی است.",
    icon: FaUserCog,
  },
  {
    value: 2,
    key: "InProgress",
    label: "در حال انجام",
    description: "سفارش شما در حال انجام است.",
    icon: FaSpinner,
  },
  {
    value: 3,
    key: "Delivered",
    label: "تحویل داده شده",
    description: "سفارش شما تحویل داده شده است.",
    icon: FaBox,
  },
    {
    value: 4,
    key: "Delivered",
    label: "تحویل داده شده",
    description: "سفارش شما تحویل داده شده است.",
    icon: FaBox,
  },
  {
    value: 5,
    key: "Completed",
    label: "نصب شده",
    description: "سفارش شما با موفقیت نصب شده است.",
    icon: FaTools,
  },
];



const OrderProgress = ({ currentStep = 0, statusTitle = "" }) => {
  const currentStepData = statusSteps.find((step) => step.value === currentStep);
  const completedPercentage = Math.min(
    (currentStep / (statusSteps.length - 1)) * 100,
    100
  );

  if (!currentStepData) {
    return (
      <div className="text-center text-red-600 py-6">
        مرحله‌ی مشخص‌شده نامعتبر است.
      </div>
    );
  }

  const isCancelled = currentStepData.key === "Cancelled";

  return (
    <div className="w-full py-8 px-4 flex flex-col items-center">
      {/* اطلاعات مرحله فعلی */}
      <div className="mb-6 text-center">
        <h2 className="text-xl font-bold text-blue-800">
          {statusTitle || currentStepData.label}
        </h2>
        <p className="text-gray-700 mt-2">{currentStepData.description}</p>

        {isCancelled && (
          <p className="mt-4 text-red-600 font-bold">
            ⚠️ این سفارش توسط پشتیبانی لغو شده است.
          </p>
        )}
      </div>

      {/* نوار پیشرفت */}
      <div className="relative w-full max-w-3xl">
        <div className="absolute top-1/2 w-full h-2 bg-gray-300 rounded-full transform -translate-y-1/2"></div>
        <div
          className={`absolute top-1/2 h-2 rounded-full transform -translate-y-1/2 transition-all duration-500 ${
            isCancelled ? "bg-red-600" : "bg-blue-600"
          }`}
          style={{ width: `${completedPercentage}%` }}
        ></div>

        <div className="flex justify-between items-center relative z-10">
          {statusSteps.map((step) => {
            const isActive = currentStep === step.value;
            const isCompleted = currentStep > step.value;

            const getCircleStyle = () => {
              if (isCancelled && step.value === currentStep) return "bg-red-600";
              if (isCompleted) return "bg-green-500";
              if (isActive) return "bg-blue-600";
              return "bg-gray-400";
            };

            return (
              <div key={step.value} className="flex flex-col items-center text-center">
                <div
                  className={`w-10 h-10 sm:w-8 sm:h-8 lg:w-12 lg:h-12 border-4 border-white rounded-full flex items-center justify-center text-white shadow-md transition-all duration-300 ${getCircleStyle()}`}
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
      {/* مرحله بعدی (اگر وجود داشته باشد) */}
{currentStep < statusSteps.length - 1 && (
  <div className="mt-6 text-sm text-gray-600">
    مرحله بعد:{" "}
    <span className="font-semibold text-blue-700">
      {statusSteps[currentStep + 1].label}
    </span>
  </div>
)}

    </div>
  );
};


export default OrderProgress;
