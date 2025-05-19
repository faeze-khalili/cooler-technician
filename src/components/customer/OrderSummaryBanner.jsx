import React from "react";
import {
  FaBarcode,
  FaCheckDouble,
  FaUserAlt,
  FaPhoneAlt,
} from "react-icons/fa";
import { BiTimeFive } from "react-icons/bi";
import { MdDeliveryDining } from "react-icons/md";

const InfoBox = ({ icon, title, value }) => (
  <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md p-4 rounded-xl shadow-inner border border-white/20 transition hover:scale-[1.02] duration-300">
    <div className="text-blue-900 bg-white/20 rounded-full p-3 text-xl">
      {icon}
    </div>
    <div className="text-blue-900">
      <div className="text-sm font-semibold opacity-80">{title}</div>
      <div className="text-base font-bold">{value || "—"}</div>
    </div>
  </div>
);

const OrderSummaryBanner = ({ orderInfo, user }) => {
  return (
    <div className="bg-white text-blue-900 rounded-2xl shadow-xl p-6 mb-8">
      <h2 className="text-2xl font-bold mb-6 text-center">
        ✨ خلاصه سفارش شما
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <InfoBox
          icon={<FaBarcode />}
          title="کد تحویل"
          value={orderInfo?.DeliveryCode}
        />
        <InfoBox
          icon={<FaCheckDouble />}
          title="کد تأیید نصب"
          value={orderInfo?.InstallationCode}
        />
        <InfoBox
          icon={<BiTimeFive />}
          title="زمان مراجعه نصاب"
          value={orderInfo?.VisitTime}
        />
        <InfoBox
          icon={<MdDeliveryDining />}
          title="زمان تحویل"
          value={orderInfo?.DeliveryTime}
        />

        <InfoBox
          icon={<FaUserAlt />}
          title="نام کاربر"
          value={user?.fullName || "مهمان"}
        />
        <InfoBox
          icon={<FaPhoneAlt />}
          title="شماره تماس"
          value={user?.phone || "نامشخص"}
        />
      </div>
    </div>
  );
};

export default OrderSummaryBanner;
