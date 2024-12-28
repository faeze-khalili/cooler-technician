import React from "react";

const Countdown = () => {
  return (
    <div className="bg-white shadow-md py-8 px-4 text-center">
      <h2 className="text-xl font-bold text-gray-700">تا شروع دور دوم رویداد:</h2>
      <div className="flex justify-center gap-4 mt-4">
        <div className="text-center">
          <span className="block text-3xl font-bold text-blue-600">39</span>
          <span className="text-gray-600">روز</span>
        </div>
        <div className="text-center">
          <span className="block text-3xl font-bold text-blue-600">4</span>
          <span className="text-gray-600">ساعت</span>
        </div>
        <div className="text-center">
          <span className="block text-3xl font-bold text-blue-600">12</span>
          <span className="text-gray-600">دقیقه</span>
        </div>
      </div>
    </div>
  );
};

export default Countdown;
