import React from "react";
import { useCustomerDashboard } from "../../context/CustomerDashboardContext";
import { 
  FaClipboardList, 
  FaMapMarkerAlt, 
  FaPhone, 
  FaUserAlt, 
  FaBoxOpen, 
  FaHashtag 
} from "react-icons/fa";

const OrderDetails = () => {
  const { orderDetails } = useCustomerDashboard();

  return (
    <div className="bg-white shadow-lg border-2 border-secondary hover:shadow-blue-900  transition-shadow duration-300 rounded-lg p-6">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">جزئیات سفارش</h3>
      <hr className="border-t border-gray-200 my-2 opacity-90" />

      <div className="grid grid-cols-1 gap-4 mt-6">
        <div className="flex items-center gap-2 text-gray-700">
          <FaUserAlt className="text-secondary" />
          <span className="font-medium">نام:</span>
          <span>{orderDetails.fullName || "نامشخص"}</span>
        </div>
        <hr className="border-t border-gray-200 my-2 opacity-50" />

        <div className="flex items-center gap-2 text-gray-700">
          <FaPhone className="text-secondary" />
          <span className="font-medium">شماره تماس:</span>
          <span>{orderDetails.phoneNumber || "نامشخص"}</span>
        </div>
        <hr className="border-t border-gray-200 my-2 opacity-50" />

        <div className="flex items-center gap-2 text-gray-700">
          <FaMapMarkerAlt className="text-secondary" />
          <span className="font-medium">آدرس:</span>
          <span>{orderDetails.address || "نامشخص"}</span>
        </div>
        <hr className="border-t border-gray-200 my-2 opacity-50" />

        <div className="flex items-center gap-2 text-gray-700">
          <FaClipboardList className="text-secondary" />
          <span className="font-medium">وضعیت پرداخت:</span>
          <span>{orderDetails.paymentStatus || "نامشخص"}</span>
        </div>
        <hr className="border-t border-gray-200 my-2 opacity-50" />

        <div className="flex items-center gap-2 text-gray-700">
          <FaBoxOpen className="text-secondary" />
          <span className="font-medium">نوع محصول:</span>
          <span>{orderDetails.productType || "نامشخص"}</span>
        </div>
        <hr className="border-t border-gray-200 my-2 opacity-50" />

        <div className="flex items-center gap-2 text-gray-700">
          <FaHashtag className="text-secondary" />
          <span className="font-medium">تعداد:</span>
          <span>{orderDetails.quantity || "0"}</span>
        </div>

      </div>
    </div>
  );
};

export default OrderDetails;
