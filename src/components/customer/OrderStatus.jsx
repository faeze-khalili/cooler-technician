// components/customer/OrderStatus.js
import React from "react";
import { FaCheckCircle } from "react-icons/fa";

const OrderStatus = () => {

  return (
    <div className="bg-white shadow-xl rounded-lg p-6 flex items-center gap-4">
      <FaCheckCircle className="text-green-500 text-4xl" />
      <div>
        <h2 className="text-xl font-semibold text-gray-800">وضعیت سفارش</h2>
        <p className="text-gray-600"></p>
      </div>
    </div>
  );
};

export default OrderStatus;
