import React, { useEffect, useState } from "react";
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
  <div className="flex items-start gap-3 bg-white border border-gray-100 rounded-xl p-4 shadow-sm hover:shadow-md transition">
    <div className="text-blue-700 bg-blue-100 rounded-full p-2 text-lg shadow-sm">
      {icon}
    </div>
    <div className="flex-1">
      <div className="text-xs text-gray-500">{title}</div>
      <div className="text-sm font-semibold text-gray-800 mt-1 break-words">
        {value ?? "—"}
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
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    setActiveTab("summary");
  }, [orderInfo?.Id]);

  if (!isOpen || !orderInfo) return null;

  const tabs = [
    { key: "summary", label: "خلاصه سفارش", icon: <FaListAlt /> },
    { key: "tracking", label: "کدهای پیگیری", icon: <FaBarcode /> },
    { key: "payment", label: "جزئیات پرداخت", icon: <FaCreditCard /> },
    ...(orderInfo?.TechnicianInfo
      ? [{ key: "technician", label: "اطلاعات نصاب", icon: <FaUserAlt /> }]
      : []),
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 left-4 text-blue-800 hover:text-red-500 text-2xl"
        >
          <FaTimes />
        </button>

        <h2 className="text-xl sm:text-2xl font-bold mb-4 text-center text-blue-900">
          ✨ اطلاعات سفارش
        </h2>

        <div className="flex justify-center mb-6 gap-3 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 ${
                activeTab === tab.key
                  ? "bg-blue-700 text-white border-blue-700 shadow-sm"
                  : "bg-white text-blue-700 border-gray-300 hover:bg-blue-50"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        <div className="min-h-[350px] space-y-4">
          {activeTab === "summary" &&
            orderInfo?.RequestItems?.map((item, idx) => (
              <div
                key={item.Id}
                className="border rounded-xl p-4 shadow-sm bg-white space-y-3"
              >
                <h3 className="font-bold text-blue-900">
                  {item.CoolerUnit?.Title || `کولر شماره ${idx + 1}`}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  <InfoRow label="تعداد" value={item.Quantity} />
                  <InfoRow
                    label="قیمت واحد"
                    value={`${item.UnitPrice?.toLocaleString("fa-IR")} ریال`}
                  />
                  <InfoRow
                    label="هزینه خدمات"
                    value={`${item.ServicesPrice?.toLocaleString(
                      "fa-IR"
                    )} ریال`}
                  />
                  <InfoRow
                    label="مبلغ کل"
                    value={`${item.TotalPrice?.toLocaleString("fa-IR")} ریال`}
                  />
                </div>

                {item.Services?.length > 0 && (
                  <div>
                    <p className="font-semibold text-sm text-gray-600 mb-1">
                      خدمات:
                    </p>
                    <ul className="list-disc pr-4 text-sm text-gray-700 space-y-1">
                      {item.Services.map((s) => (
                        <li key={s.Id}>
                          {s.Title} – {s.UnitPrice.toLocaleString("fa-IR")}×
                          {s.Quantity} = {s.TotalPrice.toLocaleString("fa-IR")}{" "}
                          ریال
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}

          {activeTab === "tracking" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <InfoBox
                icon={<FaBarcode />}
                title="کد تحویل"
                value={orderInfo?.DeliveryConfirmationCode}
              />
              <InfoBox
                icon={<MdDeliveryDining />}
                title="زمان تحویل"
                value={orderInfo?.DeliveryTimeDisplay}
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
            </div>
          )}

          {activeTab === "payment" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <InfoBox
                icon={<FaMoneyBill />}
                title="مبلغ کل"
                value={`${orderInfo?.TotalPrice?.toLocaleString("fa-IR")} ریال`}
              />
              <InfoBox
                icon={<FaUserAlt />}
                title="وضعیت پرداخت"
                value={orderInfo?.PaymentStatus?.Title}
              />
            </div>
          )}

          {activeTab === "technician" && (
            <>
              <div className="flex flex-col items-center gap-4">
                {/* عکس تکنسین */}
                {orderInfo?.TechnicianInfo?.Photo && (
                  <>
                    <img
                      src={`data:image/jpeg;base64,${orderInfo.TechnicianInfo.Photo}`}
                      alt="تصویر نصاب"
                      className="w-32 h-32 rounded-full shadow-md border-2 border-gray-300 object-cover cursor-pointer transition-transform duration-300 hover:scale-105"
                      onClick={() => setShowModal(true)}
                    />

                    {showModal && (
                      <div
                        className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center"
                        onClick={() => setShowModal(false)}
                      >
                        <div
                          className="bg-white p-4 rounded-lg max-w-full max-h-full overflow-auto shadow-lg"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <img
                            src={`data:image/jpeg;base64,${orderInfo.TechnicianInfo.Photo}`}
                            alt="تصویر بزرگ نصاب"
                            className="w-full max-w-md mx-auto rounded-lg"
                          />
                        </div>
                      </div>
                    )}
                  </>
                )}

                {/* اطلاعات نصاب زیر عکس */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl">
                  <InfoBox
                    icon={<FaUserAlt />}
                    title="نام نصاب"
                    value={orderInfo?.TechnicianInfo?.Name}
                  />
                  <InfoBox
                    icon={<FaPhoneAlt />}
                    title="شماره تماس"
                    value={orderInfo?.TechnicianInfo?.PhoneNumber}
                  />
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderTabsModal;
