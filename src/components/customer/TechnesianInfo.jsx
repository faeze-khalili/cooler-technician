import React from "react";
import { useCustomerDashboard } from "../../context/CustomerDashboardContext";
import { FaUserAlt, FaPhone, FaClock, FaIdCard, FaStar } from "react-icons/fa";

const TechnicianInfo = () => {
  const { orderDetails } = useCustomerDashboard();
  const technician = orderDetails.technician;

  if (!technician) return null;

  return (
    <div className="bg-white shadow-lg border-2 border-secondary hover:shadow-blue-900  transition-shadow duration-300 rounded-lg p-6">
      <h3 className="text-xl font-bold mb-4">اطلاعات تکنسین</h3>
      <hr className="border-t border-gray-200 my-2 opacity-90" />


      {/* اطلاعات تکنسین */}
      <div className="space-y-3 text-gray-700">
        <div className="flex flex-col mt-6 gap-4">
          <div className="flex items-center gap-2">
          <FaUserAlt className="text-secondary" />

            <span className="font-medium">نام:</span> {technician.name}
          </div>
          <hr className="border-t border-gray-200 my-2 opacity-50" />

          <div className="flex items-center gap-2">
            <FaPhone className="text-secondary" />
            <span className="font-medium">تماس:</span> {technician.phoneNumber}
          </div>
          <hr className="border-t border-gray-200 my-2 opacity-50" />

          <div className="flex items-center gap-2">
            <FaClock className="text-secondary" />
            <span className="font-medium">زمان مراجعه:</span>{" "}
            {technician.timeSlot}
          </div>
          <hr className="border-t border-gray-200 my-2 opacity-50" />

          <div className="flex items-center gap-2">
            <FaIdCard className="text-secondary" />
            <span className="font-medium">کارت شناسایی:</span> تایید شده
          </div>
          <hr className="border-t border-gray-200 my-2 opacity-50" />

        </div>
      </div>

      {/* تصویر تکنسین و رتبه */}
      <div className="flex flex-col items-center gap-2 mt-6">
        <img
          src={technician.image}
          alt="تکنسین"
          className="w-28 h-28 rounded-full object-cover border-2 border-gray-300 shadow-md"
        />
        <div className="flex justify-center mt-1 text-yellow-400">
          {Array(5)
            .fill()
            .map((_, index) => (
              <FaStar key={index} className="text-lg" />
            ))}
        </div>
        <p className="text-sm text-gray-600">رتبه تکنسین</p>
      </div>
    </div>
  );
};

export default TechnicianInfo;
