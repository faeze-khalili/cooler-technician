import React from "react";
import { FaSnowflake } from "react-icons/fa"; // آیکون برف برای وسط خط

const FeatureCard = ({ title, subtitle, price, features = [], isHighlighted }) => {
  return (
      <div
      className={`relative w-full max-w-sm p-6 rounded-xl border-2 transition-all shadow-lg duration-500 ease-out transform opacity-0 translate-y-8 card-animate 
        ${
          isHighlighted
            ? "bg-gradient-to-r from-blue-950 to-blue-900 text-white hover:bg-white hover:text-gray-100"
            : "bg-white hover:bg-gradient-to-r hover:from-blue-950 hover:to-blue-900 hover:text-white"
        }`}
      
      >
        {/* عنوان و زیرعنوان */}
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="text-gray-600">{subtitle}</p>

        {/* خط وسط با آیکون برف */}
        <div className="relative my-4">
          <div className="border-t border-blue-500"></div>
          <FaSnowflake className="absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white text-blue-500 text-2xl p-1 rounded-full" />
        </div>

        {/* قیمت */}
        <p className="text-2xl font-bold text-blue-500">{price}</p>

        {/* خط زیر قیمت */}
        <div className="border-t border-blue-500 my-3"></div>

        {/* لیست ویژگی‌ها */}
        <ul className="mt-4 space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center space-x-2">
              {feature.icon && <span className="text-lg ml-4">{feature.icon}</span>} 
              <span>{feature.text}</span>
            </li>
          ))}
        </ul>

        {/* دکمه مشاهده جزئیات */}
        <button
          className={`mt-6 w-full px-4 py-2 border border-blue-500 rounded-lg transition ${
            isHighlighted
              ? "bg-white text-blue-500 hover:bg-blue-500 hover:text-white"
              : "bg-blue-500 text-white hover:bg-white hover:text-blue-500"
          }`}
        >
          مشاهده جزئیات
        </button>
      </div>
  );
};

export default FeatureCard;
