import React from "react";
import { FaUserAlt, FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

const UserInfo = ({ user }) => {
  const userData = user || JSON.parse(localStorage.getItem("userInfo"));
    if (!user) {
      return (
        <div className="text-center text-gray-500">
          اطلاعات کاربری در دسترس نیست.
        </div>
      );
    }

  return (
    <div className="bg-white shadow-lg border-2 border-secondary hover:shadow-blue-900 transition-shadow duration-300 rounded-lg p-6">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">اطلاعات کاربر</h3>
      <div className="grid grid-cols-1 gap-4 text-gray-700">

        {/* نام */}
        <div className="flex items-center gap-2 border-b border-gray-200 pb-2">
          <FaUserAlt className="text-gray-500" />
          <span className="font-medium">نام:</span>
          <span>{userData.fullName }</span>
        </div>

        {/* شماره تماس */}
        <div className="flex items-center gap-2 border-b border-gray-200 pb-2">
          <FaPhone className="text-gray-500" />
          <span className="font-medium">شماره تماس:</span>
          <span>{userData.phone}</span>
        </div>

        {/* آدرس */}
        <div className="flex items-center gap-2 border-b border-gray-200 pb-2">
          <FaMapMarkerAlt className="text-gray-500" />
          <span className="font-medium">آدرس:</span>
          <span>{  "نامشخص"}</span>
        </div>

        

      </div>
    </div>
  );
};

export default UserInfo;
