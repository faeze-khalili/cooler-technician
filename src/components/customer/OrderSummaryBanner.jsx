import React, { useState } from "react";
import {
  FaBarcode,
  FaCheckDouble,
  FaUserAlt,
  FaPhoneAlt,
} from "react-icons/fa";
import { BiTimeFive } from "react-icons/bi";
import { MdDeliveryDining } from "react-icons/md";
import UserInfoCard from "./UserInfoCard";

const InfoBox = React.memo(({ icon, title, value }) => (
  <div className="flex items-start gap-4 bg-white/20 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-white/30 hover:shadow-xl transition-transform hover:scale-105 duration-300">
    <div className="text-blue-800 bg-blue-100 rounded-full p-3 text-xl shadow">
      {icon}
    </div>
    <div className="flex-1">
      <div className="text-sm text-blue-900 font-medium opacity-70 mb-1">{title}</div>
      <div className="text-lg text-blue-900 font-bold">{value || "—"}</div>
    </div>
  </div>
));

const OrderSummaryBanner = ({ orderInfo }) => {
  const [activeTab, setActiveTab] = useState("user");

  const tabs = [
    { key: "user", label: "اطلاعات کاربر", icon: <FaUserAlt className="inline mr-2" /> },
    { key: "order", label: "خلاصه سفارش", icon: <FaCheckDouble className="inline mr-2" /> },
  ];

  return (
    <div className="bg-gradient-to-br from-blue-50 via-white to-blue-100 text-blue-900 rounded-2xl shadow-2xl p-6 mb-8 max-w-6xl mx-auto">
      <h2 className="text-3xl font-extrabold mb-6 text-center tracking-tight">
        ✨ اطلاعات سفارش و کاربر
      </h2>

      {/* تب‌ها */}
      <div className="flex justify-center mb-8 gap-4 flex-wrap">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            className={`flex items-center gap-2 px-6 py-2 rounded-full font-semibold transition-all border-2 ${
              activeTab === tab.key
                ? "bg-blue-900 text-white border-blue-900 shadow-md"
                : "bg-white text-blue-900 border-blue-300 hover:bg-blue-100"
            }`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* محتوا براساس تب */}
      <div className="mt-4">
        {activeTab === "user" && <UserInfoCard />}

        {activeTab === "order" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <InfoBox icon={<FaBarcode />} title="کد تحویل" value={orderInfo?.DeliveryCode} />
            <InfoBox icon={<MdDeliveryDining />} title="زمان تحویل" value={orderInfo?.DeliveryTime} />
            <InfoBox icon={<FaCheckDouble />} title="کد تأیید نصب" value={orderInfo?.InstallationCode} />
            <InfoBox icon={<BiTimeFive />} title="زمان مراجعه نصاب" value={orderInfo?.VisitTime} />
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderSummaryBanner;
