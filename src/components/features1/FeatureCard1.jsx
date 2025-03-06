import React from "react";

const FeatureCard = ({ title, description, icon, width, height }) => {
  return (
    <div className="relative bg-white shadow-lg rounded-2xl p-6 flex items-center gap-4 transition-transform hover:scale-105">
      {/* نوار رنگی کناری */}
      <div className="absolute right-0 top-0 h-full w-2 bg-gradient-to-b from-blue-900 to-blue-400 rounded-r-2xl"></div>

      {/* آیکن */}
      <div className="w-16 h-16 flex items-center justify-center bg-blue-200 rounded-full">
      <img
        src={icon}
        alt={title}
        width={width}
        height={height}
        loading="lazy"
        className="w-16 h-16 object-contain"
      />
            </div>

      {/* متن */}
      <div className="flex-1">
        <h3 className="text-blue-900 font-semibold text-lg">{title}</h3>
        <p className="text-gray-600 text-sm mt-1">{description}</p>
      </div>
    </div>
  );
};

export default FeatureCard;
