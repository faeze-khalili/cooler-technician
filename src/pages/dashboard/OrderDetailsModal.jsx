import React, { useState } from "react";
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
  FaUpload,
} from "react-icons/fa";
import UploadImagesModal from "./UploadImagesModal";

const InfoBadge = ({ icon: Icon, text }) => (
  <div className="flex items-center gap-1 px-3 py-1 border border-blue-900 bg-blue-50 text-blue-900 rounded-full text-sm font-medium">
    <Icon className="text-blue-800 text-sm" />
    {text || "—"}
  </div>
);

const ItemCard = ({ item, onUploadClick }) => (
  <div className="border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-5 bg-white dark:bg-gray-800 shadow-sm space-y-4">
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
        <h4 className="text-green-600 dark:text-green-400 font-semibold text-sm flex items-center gap-1 mt-3">
          <FaTools /> خدمات
        </h4>
        <div className="flex flex-wrap gap-2 mt-1">
          {item.Services.map((service) => (
            <span
              key={service.Id}
              className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-semibold"
            >
              {service.Title}
            </span>
          ))}
        </div>
      </div>
    )}

    {item.AssignedItems?.length > 0 && (
      <div>
        <h4 className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm flex items-center gap-1 mt-3">
          <FaBarcode /> بارکدها
        </h4>
        <div className="space-y-2 mt-2">
          {item.AssignedItems.map((barcode) => (
            <div
              key={barcode.Id}
              className="flex items-center justify-between border border-indigo-200 bg-indigo-50 dark:bg-indigo-900 px-3 py-2 rounded-md text-xs font-mono"
            >
              <span className="truncate">
                {barcode.Barcode} | {barcode.Status}
              </span>
              <button
                onClick={() => onUploadClick(barcode.Id)}
                className="flex items-center gap-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-full text-xs font-semibold transition shadow-sm"
              >
                <FaUpload className="text-sm" />
                آپلود تصویر
              </button>
            </div>
          ))}
        </div>
      </div>
    )}
  </div>
);

const OrderDetailsModal = ({ data, onRequestClose, isOpen }) => {
  const [selectedAssignedItemId, setSelectedAssignedItemId] = useState(null);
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
          {/* اطلاعات سفارش */}
          <section className="space-y-4">
            <h3 className="text-blue-700 dark:text-blue-300 font-semibold text-base mb-1 flex items-center gap-2">
              🧾 اطلاعات سفارش
            </h3>

            <div className="flex flex-wrap gap-2">
              <InfoBadge icon={FaUserAlt} text={data.Customer?.FullName} />
              <InfoBadge icon={FaPhoneAlt} text={data.Customer?.PhoneNumber} />
              <InfoBadge icon={FaCity} text={data.CityName} />
              <InfoBadge
                icon={FaClock}
                text={data.DeliveryTimeDisplay}
              />
              <InfoBadge icon={FaCheckCircle} text={data.Status?.Title} />
            </div>

            <div className="mt-2 flex items-start gap-2 text-blue-900 text-sm">
              <FaMapMarkerAlt className="text-blue-800 mt-0.5" />
              <span className="whitespace-pre-line font-medium">
                {data.Address || "—"}
              </span>
            </div>
          </section>

          {/* آیتم‌ها */}
          <section className="space-y-4">
            <h3 className="text-green-700 dark:text-green-300 font-semibold text-base mb-2">
              📦 آیتم‌های سفارش
            </h3>
            {data.RequestItems?.length ? (
              data.RequestItems.map((item, idx) => (
                <ItemCard
                  key={idx}
                  item={item}
                  onUploadClick={(assignedItemId) =>
                    setSelectedAssignedItemId(assignedItemId)
                  }
                />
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

        {/* Upload Modal */}
        {selectedAssignedItemId && (
          <UploadImagesModal
            installationId={selectedAssignedItemId}
            onClose={() => setSelectedAssignedItemId(null)}
            onSuccess={() => setSelectedAssignedItemId(null)}
          />
        )}
      </div>
    </div>
  );
};

export default OrderDetailsModal;
