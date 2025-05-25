import React from "react";
import { FaArrowRight, FaRegCalendarAlt } from "react-icons/fa";

const ArticleCard = ({ image, title, description, date }) => {
  return (
    <div className="rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 ease-in-out overflow-hidden group flex flex-col h-full">
      {/* تصویر */}
      <div className="overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-52 object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* محتوای کارت */}
      <div className="p-5 flex flex-col justify-between flex-grow">
        <div>
          <h3 className="text-xl font-semibold text-blue-900 group-hover:text-blue-700 transition">
            {title}
          </h3>
          <p className="text-gray-600 text-sm mt-2 mb-4 min-h-[60px]">
            {description}
          </p>
        </div>

        <div className="flex items-center justify-between text-sm text-gray-500 mt-auto">
          <span className="flex items-center gap-1">
            <FaRegCalendarAlt className="text-blue-400" />
            {date}
          </span>
          <button className="flex items-center gap-1 text-blue-600 font-medium hover:text-blue-800 transition">
            ادامه مطلب
            <FaArrowRight className="text-xs mt-[1px]" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;
