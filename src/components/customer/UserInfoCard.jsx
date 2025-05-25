import React, { useMemo } from "react";
import { FaUserAlt, FaPhoneAlt, FaUserTag } from "react-icons/fa";

// ابزار امن برای گرفتن اطلاعات از localStorage
const getUserInfo = () => {
  try {
    const raw = localStorage.getItem("userInfo");
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    console.warn("خطا در خواندن userInfo:", e);
    return null;
  }
};

const InfoRow = ({ icon, label, value }) => (
  <div className="flex items-start gap-4 bg-white/30 backdrop-blur-md p-4 rounded-xl border border-white/40 shadow-inner hover:shadow-md transition-all duration-300">
    <div className="text-blue-800 bg-blue-100 rounded-full p-3 text-lg shadow-md">
      {icon}
    </div>
    <div className="flex-1">
      <div className="text-sm font-semibold text-blue-900 opacity-70 mb-1">
        {label}
      </div>
      <div className="text-lg font-bold text-blue-900">{value || "—"}</div>
    </div>
  </div>
);

const UserInfoCard = () => {
  const user = useMemo(() => getUserInfo(), []);
  const name = localStorage.getItem("FullName") || "مهمان";
  const phone = user?.phone || "نامشخص";
  const role = user?.role || "ناشناخته";

  return (
    <div className=" text-blue-900 mx-auto w-full">
      {/* <h2 className="text-2xl font-extrabold mb-6 text-center tracking-tight">
        👤 اطلاعات کاربر
      </h2> */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <InfoRow icon={<FaUserAlt />} label="نام" value={name} />
        <InfoRow icon={<FaPhoneAlt />} label="شماره تماس" value={phone} />
        <InfoRow icon={<FaUserTag />} label="نقش کاربر" value={role} />
      </div>
    </div>
  );
};

export default UserInfoCard;
