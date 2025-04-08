import React from "react";
import { useCustomerDashboard } from "../../context/CustomerDashboardContext";
import { FaUserAlt, FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

const UserInfo = () => {
  const { userDetails } = useCustomerDashboard();

  if (!userDetails) return null;

  return (
    <div className="bg-white shadow-lg border-2 border-secondary hover:shadow-blue-900 transition-shadow duration-300 rounded-lg p-6">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">اطلاعات کاربر</h3>
      <div className="grid grid-cols-1 gap-4 text-gray-700">
        
        {/* نام */}
        <div className="flex items-center gap-2 border-b border-gray-200 pb-2">
          <FaUserAlt className="text-gray-500" />
          <span className="font-medium">نام:</span>
          <span>{userDetails.fullName || "نامشخص"}</span>
        </div>

        {/* ایمیل */}
        <div className="flex items-center gap-2 border-b border-gray-200 pb-2">
          <FaEnvelope className="text-gray-500" />
          <span className="font-medium">ایمیل:</span>
          <span>{userDetails.email || "نامشخص"}</span>
        </div>

        {/* شماره تماس */}
        <div className="flex items-center gap-2 border-b border-gray-200 pb-2">
          <FaPhone className="text-gray-500" />
          <span className="font-medium">شماره تماس:</span>
          <span>{userDetails.phoneNumber || "نامشخص"}</span>
        </div>

        {/* آدرس */}
        <div className="flex items-center gap-2 border-b border-gray-200 pb-2">
          <FaMapMarkerAlt className="text-gray-500" />
          <span className="font-medium">آدرس:</span>
          <span>{userDetails.address || "نامشخص"}</span>
        </div>
        
        {/* تاریخ عضویت */}
        <div className="flex items-center gap-2">
          <FaUserAlt className="text-gray-500" />
          <span className="font-medium">تاریخ عضویت:</span>
          <span>{userDetails.joinDate || "نامشخص"}</span>
        </div>

      </div>
    </div>
  );
};

export default UserInfo;
