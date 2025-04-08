// 📁 components/customer/OrdersAccordion.js
import React, { useState } from "react";
import { 
  FaChevronDown, FaChevronUp, 
  FaClipboardList, FaPlus, FaHistory, FaFileAlt 
} from "react-icons/fa";
import { BiTask } from "react-icons/bi";  // آیکن جدید برای سفارش فعلی

const OrdersAccordion = ({ onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTitle, setSelectedTitle] = useState("مدیریت سفارشات");

  const toggleAccordion = () => setIsOpen(!isOpen);

  const handleSelect = (orderType, title) => {
    onSelect(orderType);          // ارسال نوع سفارش به والد
    setSelectedTitle(title);      // به‌روزرسانی عنوان
    setIsOpen(false);             // بستن آکاردئون
  };

  return (
    <div className="max-w-md mx-auto my-4 p-4 bg-white shadow-md rounded-md border border-gray-300">
      <div
        className="flex justify-between items-center cursor-pointer p-3 bg-blue-700 text-white rounded-md"
        onClick={toggleAccordion}
      >
        <h2 className="text-lg font-bold flex items-center gap-2">
          <FaClipboardList />
          {selectedTitle}
        </h2>
        {isOpen ? <FaChevronUp /> : <FaChevronDown />}
      </div>

      {isOpen && (
        <div className="flex flex-col gap-2 mt-2">
          <button
            onClick={() => handleSelect("current-order", "پیگیری سفارش فعلی")}
            className="flex items-center gap-2 px-4 py-2 text-blue-800 hover:bg-gray-100 rounded-md"
          >
            <BiTask size={20} />
            پیگیری سفارش فعلی
          </button>

          <button
            onClick={() => handleSelect("new-order", "ایجاد سفارش جدید")}
            className="flex items-center gap-2 px-4 py-2 text-blue-800 hover:bg-gray-100 rounded-md"
          >
            <FaPlus size={20} />
            ایجاد سفارش جدید
          </button>

          <button
            onClick={() => handleSelect("previous-orders", "سفارش‌های پیشین")}
            className="flex items-center gap-2 px-4 py-2 text-blue-800 hover:bg-gray-100 rounded-md"
          >
            <FaHistory size={20} />
            سفارش‌های پیشین
          </button>

          <button
            onClick={() => handleSelect("order-details", "جزئیات سفارش")}
            className="flex items-center gap-2 px-4 py-2 text-blue-800 hover:bg-gray-100 rounded-md"
          >
            <FaFileAlt size={20} />
            جزئیات سفارش
          </button>
        </div>
      )}
    </div>
  );
};

export default OrdersAccordion;
