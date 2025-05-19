import React from "react";
import {
  FaUserAlt,
  FaPhone,
  FaClock,
  FaIdCard,
  FaStar,
} from "react-icons/fa";

const TechnicianInfo = ({ technician }) => {
  if (!technician) return null;
  const { FullName, PhoneNumber, Rating } = technician;



  return (
    <div className="bg-white shadow-lg border-2 border-secondary hover:shadow-blue-900 transition-shadow duration-300 rounded-lg p-6">
      <h3 className="text-xl font-bold mb-4">اطلاعات نصاب</h3>
      <hr className="border-t border-gray-200 my-2 opacity-90" />

      {/* اطلاعات نصاب */}
      <div className="space-y-3 text-gray-700">
        <div className="flex flex-col mt-6 gap-4">
          <div className="flex items-center gap-2">
            <FaUserAlt className="text-secondary" />
            <span className="font-medium">نام:</span>
            <span>{FullName || "نامشخص"}</span>
          </div>
          <hr className="border-t border-gray-200 my-2 opacity-50" />

          <div className="flex items-center gap-2">
            <FaPhone className="text-secondary" />
            <span className="font-medium">تماس:</span>
            <span>{PhoneNumber || "نامشخص"}</span>
          </div>
          <hr className="border-t border-gray-200 my-2 opacity-50" />

          <div className="flex items-center gap-2">
            <FaClock className="text-secondary" />
            <span className="font-medium">زمان مراجعه:</span>
            <span className="text-gray-500">در صورت تایید ارسال می‌شود</span>
          </div>
          <hr className="border-t border-gray-200 my-2 opacity-50" />

          <div className="flex items-center gap-2">
            <FaIdCard className="text-secondary" />
            <span className="font-medium">کارت شناسایی:</span>
            <span>تایید شده</span>
          </div>
          <hr className="border-t border-gray-200 my-2 opacity-50" />
        </div>
      </div>

      {/* تصویر نصاب و رتبه */}
      <div className="flex flex-col items-center gap-2 mt-6">
        {/* <img
          src="/default-tech.jpg"
          alt="نصاب"
          className="w-28 h-28 rounded-full object-cover border-2 border-gray-300 shadow-md"
        /> */}

        <div className="flex justify-center mt-1 text-yellow-400">
          {Array(5)
            .fill()
            .map((_, index) => (
              <FaStar
                key={index}
                className={`text-lg ${
                  index < Rating ? "opacity-100" : "opacity-30"
                }`}
              />
            ))}
        </div>
        <p className="text-sm text-gray-600">رتبه نصاب</p>
      </div>
    </div>
  );
};

export default TechnicianInfo;
