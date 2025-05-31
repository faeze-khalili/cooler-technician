// src/features/delivery/ProfileDelivery.jsx
import React from "react";
import { useSelector } from "react-redux";
import {
  FaUser,
  FaPhone,
  FaCar,
  FaCheckCircle,
  FaTimesCircle,
  FaShippingFast,
} from "react-icons/fa";

const ProfileDelivery = () => {
  const profile = useSelector((state) => state.delivery.profile);
  const status = useSelector((state) => state.delivery.status.profile);
  const error = useSelector((state) => state.delivery.error.profile);

  if (status === "loading") return <p>در حال دریافت اطلاعات...</p>;
  if (status === "failed") return <p>❌ خطا: {error}</p>;

  return (
    <div className="bg-white shadow-md rounded-lg p-6 mb-6">
      <h2 className="text-xl font-bold text-blue-700 mb-4">پروفایل مامور ارسال</h2>
      {profile ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <ProfileItem icon={<FaUser className="text-blue-600 pl-2 text-2xl" />} label="نام کامل" value={profile.FullName} />
          <ProfileItem icon={<FaPhone className="text-blue-600 pl-2 text-2xl" />} label="شماره تماس" value={profile.PhoneNumber} />
          <ProfileItem icon={<FaCar className="text-blue-600 pl-2 text-2xl" />} label="نوع وسیله نقلیه" value={profile.VehicleInfo} />
          <ProfileItem
            icon={profile.IsActive ? <FaCheckCircle className="text-blue-600 pl-2 text-2xl" /> : <FaTimesCircle className="text-blue-600" />}
            label="وضعیت فعال"
            value={profile.IsActive ? "فعال ✅" : "غیرفعال ❌"}
          />
          <ProfileItem
            icon={<FaShippingFast className="text-blue-600 pl-2 text-2xl" />}
            label="سفارش‌های در حال ارسال"
            value={profile.ActiveDispatchOrders}
          />
        </div>
      ) : (
        <p>داده‌ای برای نمایش وجود ندارد.</p>
      )}
    </div>
  );
};

const ProfileItem = ({ icon, label, value }) => (
  <div className="flex items-center bg-gray-50 shadow-sm rounded-md p-4">
    <div className="text-2xl mr-4">{icon}</div>
    <div>
      <div className="text-sm text-gray-500">{label}</div>
      <div className="font-semibold text-gray-800">{value}</div>
    </div>
  </div>
);

export default ProfileDelivery;
