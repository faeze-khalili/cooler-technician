import React from 'react';
import {
  FaTimes,
  FaUserAlt,
  FaPhoneAlt,
  FaCity,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaTools,
  FaBarcode,
  FaStickyNote
} from 'react-icons/fa';

const OrderDetailsModal = ({ data, onRequestClose, isOpen, order }) => {
  if (!isOpen || !data) return null;

  const handleBackdropClick = () => {
    onRequestClose?.();
  };

  const stopPropagation = (e) => {
    e.stopPropagation();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center px-4 sm:px-6"
      onClick={handleBackdropClick}
    >
      <div
        className="relative w-full max-w-4xl max-h-[95vh] bg-white dark:bg-gray-900 dark:text-gray-100 rounded-xl shadow-2xl overflow-y-auto animate-fadeIn"
        onClick={stopPropagation}
      >
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 bg-blue-600 text-white sticky top-0 z-10 rounded-t-xl">
          <h2 className="text-lg md:text-xl font-bold flex items-center gap-2">
            📋 سفارش #{order?.Id ?? data?.Id}
          </h2>
          <button
            onClick={onRequestClose}
            className="text-white hover:text-red-200 text-2xl"
            aria-label="بستن"
          >
            <FaTimes />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-10 text-right text-sm sm:text-base leading-relaxed">
          {/* اطلاعات کلی */}
          <section>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-blue-700 dark:text-blue-300">
              🧾 اطلاعات سفارش
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
              <p className="flex items-center gap-2">
                <FaUserAlt /> <strong>مشتری:</strong> {data.Customer?.FullName}
              </p>
              <p className="flex items-center gap-2">
                <FaPhoneAlt /> <strong>موبایل:</strong> {data.Customer?.PhoneNumber}
              </p>
              <p className="flex items-center gap-2">
                <FaCity /> <strong>شهر:</strong> {data.CityName}
              </p>
              <p className="col-span-full flex items-center gap-2">
                <FaMapMarkerAlt /> <strong>آدرس:</strong> {data.Address}
              </p>
              <p><strong>زمان تحویل:</strong> {data.DeliveryTimeDisplay}</p>
              <p className="flex items-center gap-2">
                <FaCheckCircle /> <strong>وضعیت:</strong>{" "}
                <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-semibold">
                  {data.Status?.Title}
                </span>
              </p>
            </div>
          </section>

          {/* آیتم‌ها */}
          <section>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-green-700 dark:text-green-300">
              📦 آیتم‌های سفارش
            </h3>
            {data.RequestItems?.map((item, index) => (
              <div
                key={index}
                className="border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-5 bg-gray-50 dark:bg-gray-800 space-y-4"
              >
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                  <p><strong>کولر:</strong> {item.CoolerUnit?.Title}</p>
                  <p><strong>تعداد:</strong> {item.Quantity}</p>
                </div>

                {item.Services?.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-green-600 flex items-center gap-2 mt-2">
                      <FaTools /> خدمات:
                    </h4>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {item.Services.map(service => (
                        <span
                          key={service.Id}
                          className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium"
                        >
                          {service.Title}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {item.AssignedItems?.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-indigo-600 flex items-center gap-2 mt-2">
                      <FaBarcode /> بارکدها:
                    </h4>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {item.AssignedItems.map(barcode => (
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
            ))}
          </section>

          {/* یادداشت‌ها */}
          {data.Notes && (
            <section>
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-yellow-600 dark:text-yellow-300">
                <FaStickyNote /> یادداشت تکنسین
              </h3>
              <pre className="bg-yellow-50 dark:bg-gray-800 p-4 rounded-md whitespace-pre-wrap overflow-y-auto text-xs sm:text-sm text-gray-700 dark:text-gray-100 leading-relaxed border border-yellow-200 dark:border-gray-600">
                {data.Notes}
              </pre>
            </section>
          )}
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 w-full bg-gray-50 dark:bg-gray-800 border-t px-6 py-4 flex justify-end rounded-b-xl">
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
