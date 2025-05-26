import React, { useState } from "react";
import { FaPhoneAlt, FaHeadset } from "react-icons/fa";

const SupportButton = () => {
  const [showMessage, setShowMessage] = useState(false);

  const handleSupportClick = () => {
    setShowMessage(true);
    setTimeout(() => setShowMessage(false), 3000);
  };

  return (
    <div className="flex flex-col items-center justify-center bg-white shadow-md rounded-lg p-4 mx-auto mt-6">
      <div className="mt-6">
        {/* دکمه پشتیبانی */}
        <button
          onClick={handleSupportClick}
          className="flex items-center justify-center gap-2 bg-primary-blue text-white text-lg py-2 px-4 rounded-lg shadow-md hover:bg-blue-700 hover:shadow-xl transition-all duration-300 ease-in-out"
        >
          <FaHeadset className="text-white" />
          پشتیبانی
        </button>

        {/* پیام تماس با پشتیبانی */}
        {showMessage && (
          <div className="mt-4 bg-blue-50 border border-blue-300 text-blue-800 rounded-lg p-4 inline-flex items-center gap-3 shadow-md transition-all duration-500 ease-in-out">
            <FaPhoneAlt className="text-blue-600 text-xl" />
            <span className="flex-1">
              جهت تماس با پشتیبانی با شماره
              <span className="font-bold text-blue-900 mx-1">02144565495</span>
              تماس بگیرید.
            </span>
            <button
              onClick={() => setShowMessage(false)}
              className="text-blue-600 hover:text-blue-900 transition-colors duration-300"
            >
              ×
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SupportButton;
