import React from "react";
import { FaSnowflake } from "react-icons/fa";
import Button from "../button/ButtonCom";
import { Link } from "react-router-dom";
import ice from "../../assets/img/ice.png";

const FeatureCard = ({
  title,
  subtitle,
  price,
  features = [],
  isHighlighted,
}) => {
  return (
    <div className="relative flex items-center justify-center">
      {/* ✅ پس‌زمینه گلس‌مورفیسم برای کارت‌های ویژه */}
      {isHighlighted && (
        <div className="absolute inset-0 bg-white/10 rounded-2xl backdrop-blur-lg shadow-xl -z-10" />
      )}

      {/* ✅ کارت اصلی */}
      <div
        className={`relative w-full max-w-sm rounded-2xl overflow-visible border transition-all duration-500 transform hover:-translate-y-2 
        ${
          isHighlighted
            ? "bg-gradient-to-br from-blue-900 to-blue-800 text-blue-50 shadow-2xl border-transparent"
            : "bg-white text-blue-900 shadow-md border-gray-200"
        }`}
      >
        {/* ✅ تصویر برف که کمی از کارت بیرون زده و به آن چسبیده */}
        <div className="absolute top-0 left-0 w-full overflow-visible">
          <img
            src={ice}
            alt="برف"
            className="w-full max-w-sm mx-auto object-cover opacity-40 rounded-2xl"
          />
        </div>

        {/* 🔹 محتوای کارت */}
        <div className="relative z-10 p-8">
          <h3 className="text-2xl font-extrabold">{title}</h3>
          <p className="text-gray-400 text-sm">{subtitle}</p>

          {/* 🔹 خط وسط با افکت برف */}
          <div className="relative my-6 flex justify-center items-center">
            <FaSnowflake className="absolute text-blue-300 text-3xl animate-pulse" />
          </div>

          {/* 🔹 قیمت */}
          <p
            className={`text-4xl font-extrabold ${
              isHighlighted ? "text-blue-100" : "text-blue-900"
            }`}
          >
            {price}
          </p>

          {/* 🔹 خط زیر قیمت */}
          <div className="border-t border-gray-300 my-4 opacity-50"></div>

          {/* 🔹 لیست ویژگی‌ها */}
          <ul className="mt-4 space-y-4">
            {features.map((feature, index) => (
              <li key={index} className="flex items-center gap-3 text-lg">
                {feature.icon && (
                  <span
                    className={`text-2xl ${
                      isHighlighted ? "text-blue-100" : "text-blue-900"
                    }`}
                  >
                    {feature.icon}
                  </span>
                )}
                <span
                  className={`text-md ${
                    isHighlighted ? "text-blue-100" : "text-blue-900"
                  }`}
                >
                  {feature.text}
                </span>
              </li>
            ))}
          </ul>

          {/* 🔹 دکمه مشاهده جزئیات */}
          <Link to="/paymentguide">
            <Button
              className={`mt-6 w-full px-6 py-3 rounded-xl font-semibold text-lg transition duration-300 border-2 
            ${
              isHighlighted
                ? "bg-white/20 hover:bg-white/30 border-white/50 text-white"
                : "bg-blue-50 hover:bg-blue-100 border-blue-300 text-blue-900"
            }`}
            >
              مشاهده جزئیات
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FeatureCard;
