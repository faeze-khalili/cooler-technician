import React from "react";
import { FaStar, FaCheckCircle, FaTrophy, FaBolt } from "react-icons/fa";

const MAX_ORDERS_PER_DAY = 5;

const OrdersGauge = ({ completedOrders }) => {
  const value = Math.min(completedOrders, MAX_ORDERS_PER_DAY);
  const percentage = (value / MAX_ORDERS_PER_DAY) * 100;
  const isCompleted = percentage >= 100;

  return (
    <div className="bg-gradient-to-br from-white to-blue-50 p-6 rounded-2xl shadow-xl my-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-blue-900">سفارشات امروز</h2>
        <span className="flex items-center gap-2 text-sm">
          {isCompleted ? (
            <FaCheckCircle className="text-blue-900 animate-bounce" size={18} />
          ) : (
            <FaStar className="text-blue-900 animate-pulse" size={16} />
          )}
          <span className="text-blue-900 font-medium">
            {isCompleted ? "تکمیل شد" : "در حال انجام"}
          </span>
        </span>
      </div>

      {/* Progress Bar */}
      <div className="relative w-full h-6 bg-gray-200 rounded-full overflow-hidden shadow-inner">
        <div
          className="absolute top-0 left-0 h-full bg-blue-900 transition-all duration-700 ease-out"
          style={{ width: `${percentage}%` }}
        ></div>

        {/* Step markers */}
        <div className="absolute inset-0 flex justify-between items-center px-2">
          {Array.from({ length: MAX_ORDERS_PER_DAY }).map((_, idx) => (
            <div
              key={idx}
              className={`w-3 h-3 rounded-full border-2 transition-all duration-500 ${
                idx < value
                  ? "bg-blue-900 border-blue-900 scale-110"
                  : "bg-white border-gray-300"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-3 text-center text-sm font-medium text-blue-900 flex items-center justify-center gap-2">
        {isCompleted ? (
          <>
            <FaTrophy className="text-blue-900 animate-bounce" size={18} />
            <span>همه سفارشات امروز تکمیل شد!</span>
          </>
        ) : (
          <>
            <FaBolt className="text-blue-900 animate-pulse" size={16} />
            <span>
              {value} از {MAX_ORDERS_PER_DAY} نصب تکمیل شده
            </span>
          </>
        )}
      </div>
    </div>
  );
};

export default OrdersGauge;
