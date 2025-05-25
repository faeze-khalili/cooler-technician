import React, { useState } from "react";
import {
  FaBarcode,
  FaCheckDouble,
  FaUserAlt,
  FaPhoneAlt,
  FaCreditCard,
  FaListAlt,
  FaMoneyBill,
  FaTimes,
} from "react-icons/fa";
import { BiTimeFive } from "react-icons/bi";
import { MdDeliveryDining } from "react-icons/md";

const InfoBox = ({ icon, title, value }) => (
  <div className="flex items-start gap-3 bg-white border border-gray-100 rounded-xl p-4 shadow-sm hover:shadow-md transition duration-300">
    <div className="text-blue-700 bg-blue-100 rounded-full p-2 text-base shadow-sm">
      {icon}
    </div>
    <div className="flex-1">
      <div className="text-xs text-gray-500">{title}</div>
      <div className="text-sm font-semibold text-gray-800 mt-1 break-words">
        {value || "—"}
      </div>
    </div>
  </div>
);

const InfoRow = ({ label, value }) => (
  <div className="flex flex-col">
    <span className="text-xs text-gray-500">{label}</span>
    <span className="text-sm font-semibold text-gray-700 mt-1">{value}</span>
  </div>
);

const OrderTabsModal = ({ isOpen, onClose, orderInfo }) => {
  const [activeTab, setActiveTab] = useState("summary");

  if (!isOpen) return null;

  const tabs = [
    { key: "summary", label: "خلاصه سفارش", icon: <FaListAlt /> },
    { key: "tracking", label: "کدهای پیگیری", icon: <FaBarcode /> },
    { key: "payment", label: "جزئیات پرداخت", icon: <FaCreditCard /> },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto p-6 relative animate-fade-in transition-all duration-300">
        {/* دکمه بستن */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 text-blue-800 hover:text-red-500 text-xl"
        >
          <FaTimes />
        </button>

        {/* عنوان و تب‌ها */}
        <h2 className="text-xl sm:text-2xl font-bold mb-4 text-center text-blue-900">
          ✨ اطلاعات سفارش
        </h2>

        <div className="flex justify-center mb-6 gap-3 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all duration-200 ${
                activeTab === tab.key
                  ? "bg-blue-700 text-white border-blue-700 shadow-sm"
                  : "bg-white text-blue-700 border-gray-300 hover:bg-blue-50"
              }`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* محتوا تب‌ها */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4 text-sm">
          {activeTab === "summary" && (
            <>
              {orderInfo?.RequestItems?.map((item, index) => (
                <div
                  key={item.Id}
                  className="border rounded-xl p-4 shadow-sm mb-4 sm:col-span-2 lg:col-span-3"
                >
                  <h3 className="font-bold text-blue-900 mb-2">
                    {item.CoolerUnit?.Title || `کولر شماره ${index + 1}`}
                  </h3>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm text-gray-700 mb-3">
                    <InfoRow label="تعداد" value={item.Quantity} />
                    <InfoRow
                      label="قیمت واحد"
                      value={`${item.UnitPrice.toLocaleString("fa-IR")} تومان`}
                    />
                    <InfoRow
                      label="هزینه خدمات"
                      value={`${item.ServicesPrice.toLocaleString("fa-IR")} تومان`}
                    />
                    <InfoRow
                      label="مبلغ کل"
                      value={`${item.TotalPrice.toLocaleString("fa-IR")} تومان`}
                    />
                  </div>

                  {item.Services?.length > 0 && (
                    <div className="mb-3">
                      <p className="font-semibold text-sm text-gray-600 mb-1">
                        خدمات:
                      </p>
                      <ul className="list-disc text-sm pr-4 text-gray-700 space-y-1">
                        {item.Services.map((s) => (
                          <li key={s.Id}>
                            {s.Title} - {s.UnitPrice.toLocaleString("fa-IR")} تومان × {s.Quantity} = {s.TotalPrice.toLocaleString("fa-IR")} تومان
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {item.AssignedItems?.length > 0 && (
                    <div>
                      <p className="font-semibold text-sm text-gray-600 mb-1">
                        اقلام تخصیص داده‌شده:
                      </p>
                      <div className="overflow-auto">
                        <table className="min-w-full text-xs text-right border rounded">
                          <thead>
                            <tr className="bg-gray-100 text-gray-600">
                              <th className="p-2 border">ردیف</th>
                              <th className="p-2 border">بارکد</th>
                              <th className="p-2 border">سریال</th>
                              <th className="p-2 border">وضعیت</th>
                            </tr>
                          </thead>
                          <tbody>
                            {item.AssignedItems.map((ai, idx) => (
                              <tr key={ai.Id} className="text-gray-700">
                                <td className="p-2 border">{idx + 1}</td>
                                <td className="p-2 border font-mono">{ai.Barcode}</td>
                                <td className="p-2 border font-mono">{ai.SerialNumber}</td>
                                <td className="p-2 border">{ai.Status || "—"}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </>
          )}

          {activeTab === "tracking" && (
            <>
              <InfoBox icon={<FaBarcode />} title="کد تحویل" value={orderInfo?.DeliveryConfirmationCode} />
              <InfoBox icon={<MdDeliveryDining />} title="زمان تحویل" value={orderInfo?.DeliveryTimeDisplay} />
              <InfoBox icon={<FaCheckDouble />} title="کد تأیید نصب" value={orderInfo?.InstallationCode} />
              <InfoBox icon={<BiTimeFive />} title="زمان مراجعه نصاب" value={orderInfo?.VisitTime} />
            </>
          )}

          {activeTab === "payment" && (
            <>
              <InfoBox icon={<FaMoneyBill />} title="مبلغ کل" value={
                orderInfo?.TotalPrice
                  ? `${orderInfo.TotalPrice.toLocaleString("fa-IR")} تومان`
                  : "۰"
              } />
              <InfoBox icon={<FaUserAlt />} title="وضعیت پرداخت" value={orderInfo?.PaymentStatus?.Title || "نامشخص"} />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderTabsModal;
