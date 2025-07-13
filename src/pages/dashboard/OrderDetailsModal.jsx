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
  FaCamera,
  FaImage,
  FaCheck,
  FaExclamationTriangle,
} from "react-icons/fa";

import UploadImagesModal from "./UploadImagesModal";

const InfoBadge = ({ icon: Icon, text }) => (
  <div className="flex items-center gap-2 px-4 py-2 border border-blue-200 bg-gradient-to-r from-blue-50 to-blue-100 text-blue-800 rounded-full text-sm font-medium shadow-sm hover:shadow-md transition-shadow">
    <Icon className="text-blue-700 text-sm" />
    <span className="font-semibold">{text || "—"}</span>
  </div>
);

const ServiceBadge = ({ service }) => (
  <span className="inline-flex items-center gap-1 bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-medium border border-emerald-200 shadow-sm">
    <FaTools className="text-xs" />
    {service.Title}
  </span>
);

const ItemCard = ({ item, onUploadClick, onCompleteClick }) => (
  <div className="border border-gray-200 dark:border-gray-700 rounded-2xl p-6 bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 shadow-lg hover:shadow-xl transition-all duration-300 space-y-5">
    {/* Header Info */}
    <div className="flex flex-wrap items-center gap-4 text-sm">
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
        <strong className="text-gray-700 dark:text-gray-300">کولر:</strong>
        <span className="text-gray-900 dark:text-gray-100 font-medium">
          {item.CoolerUnit?.Title}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
        <strong className="text-gray-700 dark:text-gray-300">تعداد:</strong>
        <span className="text-gray-900 dark:text-gray-100 font-medium">
          {item.Quantity}
        </span>
      </div>
    </div>

    {/* Services as Badges */}
    {item.Services?.length > 0 && (
      <div className="flex flex-wrap gap-2">
        {item.Services.map((service) => (
          <ServiceBadge key={service.Id} service={service} />
        ))}
      </div>
    )}

    {/* Barcodes */}
    {item.AssignedItems?.length > 0 && (
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-xl p-4 border border-indigo-200 dark:border-indigo-700">
        <h4 className="text-indigo-700 dark:text-indigo-400 font-bold text-sm flex items-center gap-2 mb-4">
          <FaBarcode className="text-indigo-600" /> بارکدها
        </h4>
        <div className="space-y-3">
          {item.AssignedItems.map((barcode) => {
            const detail = barcode.Detail;
            const isInstalled = barcode.Status === "مصرف شده (نصب شده)";
            const motorDone = detail?.HasMotorPhoto;
            const installDone = detail?.HasInstallationPhoto;
            const isFullyCompleted = isInstalled && motorDone && installDone;

            return (
              <div
                key={barcode.Id}
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-800 dark:to-purple-800 p-3 sm:p-4 rounded-xl border border-indigo-300 dark:border-indigo-600 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-center gap-3 min-w-0 flex-1 flex-wrap">
                  <div className="w-3 h-3 bg-indigo-500 rounded-full animate-pulse flex-shrink-0"></div>
                  <span className="font-mono text-sm font-semibold text-indigo-900 dark:text-indigo-100 truncate">
                    {barcode.Barcode}
                  </span>
                  <span className="text-xs bg-indigo-200 dark:bg-indigo-700 text-indigo-800 dark:text-indigo-200 px-2 py-1 rounded-full font-medium whitespace-nowrap">
                    {barcode.Status}
                  </span>

                  {/* Status Indicator */}
                  {isFullyCompleted && (
                    <span className="flex items-center gap-1 text-green-700 dark:text-green-300 text-xs font-bold">
                      <FaCheckCircle className="text-green-600" />
                      نصب کامل - {new Date(detail.InstallationDate).toLocaleDateString("fa-IR", {
                        year: "numeric",
                        month: "2-digit",
                        day: "2-digit",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  )}

                  {isInstalled && !isFullyCompleted && (
                    <span className="flex items-center gap-1 text-orange-700 dark:text-orange-300 text-xs font-bold">
                      <FaExclamationTriangle className="text-orange-600" />
                      نصب شده - نیاز به آپلود تصاویر
                    </span>
                  )}

                  {!isInstalled && (
                    <span className="flex items-center gap-1 text-red-700 dark:text-red-300 text-xs font-bold">
                      <FaExclamationTriangle className="text-red-600" />
                      در انتظار نصب
                    </span>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 w-full sm:w-auto flex-shrink-0">
                  {/* Upload Button - only show if installed but photos not complete */}
                  {isInstalled && !isFullyCompleted && (
                    <button
                      onClick={() => onUploadClick(barcode.Detail?.Id)}
                      className="relative group flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg sm:rounded-xl font-bold text-xs sm:text-sm shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 border-2 border-white/20 backdrop-blur-sm flex-1 sm:flex-none"
                    >
                      <div className="flex items-center gap-1 sm:gap-2">
                        <FaCamera className="text-sm animate-bounce" />
                        <FaUpload className="text-xs sm:text-sm" />
                      </div>
                      <span className="font-extrabold">آپلود تصویر</span>
                      <div className="absolute inset-0 rounded-lg sm:rounded-xl bg-gradient-to-r from-orange-400 to-red-400 opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-300"></div>
                      <div className="absolute -top-1 -right-1 w-2 h-2 sm:w-3 sm:h-3 bg-yellow-400 rounded-full animate-ping"></div>
                      <div className="absolute -top-1 -right-1 w-2 h-2 sm:w-3 sm:h-3 bg-yellow-500 rounded-full"></div>
                    </button>
                  )}

                  {/* Complete Installation Button - only show if not installed yet */}
                  {!isInstalled && (
                    <button
                      onClick={() => onCompleteClick(barcode.Detail?.Id)}
                      className="relative group flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg sm:rounded-xl font-bold text-xs sm:text-sm shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 border-2 border-white/20 backdrop-blur-sm flex-1 sm:flex-none"
                    >
                      <FaCheck className="text-sm animate-pulse" />
                      <span className="font-extrabold">تکمیل نصب</span>
                      <div className="absolute inset-0 rounded-lg sm:rounded-xl bg-gradient-to-r from-green-400 to-emerald-400 opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-300"></div>
                      <div className="absolute -top-1 -right-1 w-2 h-2 sm:w-3 sm:h-3 bg-emerald-400 rounded-full animate-ping"></div>
                      <div className="absolute -top-1 -right-1 w-2 h-2 sm:w-3 sm:h-3 bg-emerald-500 rounded-full"></div>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    )}
  </div>
);

const OrderDetailsModal = ({ data, onRequestClose, isOpen, onCompleteOrder }) => {
  const [selectedAssignedItemId, setSelectedAssignedItemId] = useState(null);
  
  if (!isOpen || !data) return null;

  const stopPropagation = (e) => e.stopPropagation();

  const handleCompleteClick = (assignedItemId) => {
    // Handle completion logic here
    if (onCompleteOrder) {
      onCompleteOrder(assignedItemId);
    }
    console.log('Complete order for assigned item:', assignedItemId);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center px-4 sm:px-6"
      onClick={onRequestClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[95vh] bg-white dark:bg-gray-900 dark:text-gray-100 rounded-3xl shadow-2xl overflow-hidden animate-fadeIn border border-gray-200 dark:border-gray-700"
        onClick={stopPropagation}
      >
        {/* Enhanced Header */}
        <div className="flex justify-between items-center px-4 sm:px-6 py-3 bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 text-white sticky top-0 z-10 shadow-lg">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
              <span className="text-lg">📋</span>
            </div>
            <div>
              <h2 className="text-lg md:text-xl font-bold">
                سفارش #{data?.Id}
              </h2>
            </div>
          </div>
          <button
            onClick={onRequestClose}
            className="text-white hover:text-red-200 text-xl p-1.5 hover:bg-white/10 rounded-full transition-all duration-300"
            aria-label="بستن"
          >
            <FaTimes />
          </button>
        </div>

        {/* Enhanced Body */}
        <div className="overflow-y-auto max-h-[calc(95vh-120px)]">
          <div className="p-4 sm:p-6 space-y-6 text-right text-sm sm:text-base leading-relaxed bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">           
            
            {/* Customer Info Section */}
            <section className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <InfoBadge icon={FaUserAlt} text={data.Customer?.FullName} />
                <InfoBadge
                  icon={FaPhoneAlt}
                  text={data.Customer?.PhoneNumber}
                />
                <InfoBadge icon={FaCity} text={data.CityName} />
                <InfoBadge icon={FaClock} text={data.DeliveryTimeDisplay} />
                <InfoBadge icon={FaCheckCircle} text={data.Status?.Title} />
              </div>

              {/* Address Section */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-5 border border-blue-200 dark:border-blue-700">
                <div className="flex items-start gap-3 text-blue-900 dark:text-blue-100">
                  <FaMapMarkerAlt className="text-blue-700 mt-1 text-lg" />
                  <div>
                    <h4 className="font-bold text-sm text-blue-700 dark:text-blue-300 mb-1">
                      آدرس تحویل:
                    </h4>
                    <span className="whitespace-pre-line font-medium leading-relaxed">
                      {data.Address || "—"}
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* Items Section */}
            <section className="space-y-5">
              {data.RequestItems?.length ? (
                <div className="space-y-6">
                  {data.RequestItems.map((item, idx) => (
                    <ItemCard
                      key={idx}
                      item={item}
                      onUploadClick={(assignedItemId) =>
                        setSelectedAssignedItemId(assignedItemId)
                      }
                      onCompleteClick={handleCompleteClick}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 rounded-xl border border-gray-300 dark:border-gray-600">
                  <FaImage className="mx-auto text-4xl text-gray-400 mb-3" />
                  <p className="text-gray-500 dark:text-gray-400 font-medium">
                    آیتمی برای نمایش وجود ندارد.
                  </p>
                </div>
              )}
            </section>
          </div>
        </div>

        {/* Enhanced Footer */}
        <div className="sticky bottom-0 w-full bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 border-t border-gray-200 dark:border-gray-700 px-4 sm:px-6 py-3 shadow-lg">
          <div className="flex justify-end">
            <button
              onClick={onRequestClose}
              className="px-6 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-sm shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 border border-white/20"
            >
              بستن
            </button>
          </div>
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


