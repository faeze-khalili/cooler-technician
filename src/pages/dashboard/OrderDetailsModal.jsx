import React from "react";
import {
  FaTimes,
  FaUserAlt,
  FaPhoneAlt,
  FaCity,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaTools,
  FaBarcode,
  FaClock,
} from "react-icons/fa";

const Badge = ({ text, color = "blue" }) => (
  <span
    className={`bg-${color}-100 text-${color}-800 px-2 py-1 rounded text-xs font-semibold`}
  >
    {text}
  </span>
);

const ItemCard = ({ item }) => (
  <div className="border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-5 bg-white dark:bg-gray-800 shadow-sm space-y-3">
    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 text-sm">
      <div>
        <strong>کولر:</strong> {item.CoolerUnit?.Title}
      </div>
      <div>
        <strong>تعداد:</strong> {item.Quantity}
      </div>
    </div>

    {item.Services?.length > 0 && (
      <div>
        <h4 className="text-green-600 dark:text-green-400 font-semibold text-sm flex items-center gap-1 mt-2">
          <FaTools /> خدمات
        </h4>
        <div className="flex flex-wrap gap-2 mt-1">
          {item.Services.map((service) => (
            <Badge key={service.Id} text={service.Title} color="green" />
          ))}
        </div>
      </div>
    )}

    {item.AssignedItems?.length > 0 && (
      <div>
        <h4 className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm flex items-center gap-1 mt-2">
          <FaBarcode /> بارکدها
        </h4>
        <div className="flex flex-wrap gap-2 mt-1">
          {item.AssignedItems.map((barcode) => (
            <span
              key={barcode.Id}
              className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-xs font-mono"
            >
              {barcode.Barcode} | {barcode.Status}
            </span>
          ))}
        </div>
      </div>
    )}
  </div>
);

const OrderDetailsModal = ({ data, onRequestClose, isOpen }) => {
  if (!isOpen || !data) return null;

  const stopPropagation = (e) => e.stopPropagation();

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center px-4 sm:px-6"
      onClick={onRequestClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[95vh] bg-white dark:bg-gray-900 dark:text-gray-100 rounded-xl shadow-2xl overflow-y-auto animate-fadeIn"
        onClick={stopPropagation}
      >
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 bg-blue-600 text-white sticky top-0 z-10 rounded-t-xl">
          <h2 className="text-lg md:text-xl font-bold flex items-center gap-2">
            📋 سفارش #{data?.Id}
          </h2>
          <button
            onClick={onRequestClose}
            className="text-white hover:text-red-200 text-2xl"
            aria-label="بستن"
          >
            <FaTimes />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-10 text-right text-sm sm:text-base leading-relaxed bg-gray-50 dark:bg-gray-900">
          {/* اطلاعات کلی */}
          <section className="space-y-2">
            <h3 className="text-blue-700 dark:text-blue-300 font-semibold text-base mb-3 flex items-center gap-2">
              🧾 اطلاعات سفارش
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-4 text-sm">
              <div className="flex items-start gap-2">
                <FaUserAlt className="text-blue-500 mt-0.5" />
                <div>
                  <p className="text-gray-500 dark:text-gray-400 text-xs">
                    مشتری
                  </p>
                  <p className="font-medium">
                    {data.Customer?.FullName || "—"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <FaPhoneAlt className="text-blue-500 mt-0.5" />
                <div>
                  <p className="text-gray-500 dark:text-gray-400 text-xs">
                    شماره تماس
                  </p>
                  <p className="font-medium">
                    {data.Customer?.PhoneNumber || "—"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <FaCity className="text-blue-500 mt-0.5" />
                <div>
                  <p className="text-gray-500 dark:text-gray-400 text-xs">
                    شهر
                  </p>
                  <p className="font-medium">{data.CityName || "—"}</p>
                </div>
              </div>

              <div className="sm:col-span-2 md:col-span-3 flex items-start gap-2">
                <FaMapMarkerAlt className="text-blue-500 mt-0.5" />
                <div>
                  <p className="text-gray-500 dark:text-gray-400 text-xs">
                    آدرس
                  </p>
                  <p className="font-medium whitespace-pre-line">
                    {data.Address || "—"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <FaClock className="text-blue-500 mt-0.5" />
                <div>
                  <p className="text-gray-500 dark:text-gray-400 text-xs">
                    زمان تحویل
                  </p>
                  <p className="font-medium">
                    {data.DeliveryTimeDisplay || "—"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <FaCheckCircle className="text-blue-500 mt-0.5" />
                <div>
                  <p className="text-gray-500 dark:text-gray-400 text-xs">
                    وضعیت
                  </p>
                  <p>
                    <span
                      className={`inline-block px-2 py-1 text-xs rounded font-semibold
            ${
              data.Status?.Title === "تحویل شده"
                ? "bg-green-100 text-green-700"
                : data.Status?.Title === "لغو شده"
                ? "bg-red-100 text-red-700"
                : "bg-blue-100 text-blue-700"
            }`}
                    >
                      {data.Status?.Title || "نامشخص"}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* آیتم‌ها */}
          <section className="space-y-4">
            <h3 className="text-green-700 dark:text-green-300 font-semibold text-base mb-2">
              📦 آیتم‌های سفارش
            </h3>
            {data.RequestItems?.length ? (
              data.RequestItems.map((item, idx) => (
                <ItemCard key={idx} item={item} />
              ))
            ) : (
              <p className="text-gray-400">آیتمی برای نمایش وجود ندارد.</p>
            )}
          </section>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 w-full bg-white dark:bg-gray-800 border-t px-6 py-4 flex justify-end rounded-b-xl">
          <button
            onClick={onRequestClose}
            className="px-6 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition"
          >
            بستن
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsModal;
