import React from "react";
import { FiX, FiMapPin, FiPhone, FiClock, FiCalendar, FiUser } from "react-icons/fi";

const InfoRow = ({ icon: Icon, label, value }) => (
  <div className="flex items-start gap-3 bg-gray-50 p-3 rounded-md border border-gray-200 shadow-sm">
    <Icon className="mt-1 text-blue-600" size={18} />
    <div>
      <div className="text-sm font-semibold text-gray-700">{label}</div>
      <div className="text-sm text-gray-800">{value}</div>
    </div>
  </div>
);

const AssignmentModal = ({
  isOpen,
  onClose,
  activeRequest,
  assignmentData,
  coords,
  onAccept,
}) => {
  if (!isOpen) return null;

  const request = assignmentData?.Request || activeRequest;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 backdrop-blur-sm px-4 py-8"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-xl w-full max-w-lg relative p-6 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition"
          aria-label="بستن"
        >
          <FiX size={22} />
        </button>

        <h2 className="text-xl font-bold text-center text-gray-800">
          {activeRequest ? "سفارش فعال شما" : "سفارش جدید "}
          || شماره سفارش:
          {request.RequestId}
        </h2>


        {request && (
          <div className="space-y-3">
            <InfoRow
              icon={FiMapPin}
              label="آدرس سفارش"
              value={request.Address}
            />
            <InfoRow
              icon={FiUser}
              label="نام مشتری"
              value={request.CustomerName}
            />
            <InfoRow
              icon={FiPhone}
              label="شماره تماس"
              value={request.CustomerPhone}
            />
             <InfoRow
              icon={FiClock}
              label="بازه زمانی"
              value={request.TimeSlot}
            />
            {/* <InfoRow
              icon={FiCalendar}
              label="تاریخ سفارش"
              value={new Date(request.ProposedDate).toLocaleDateString("fa-IR")}
            />  */}
          </div>
        )}

        <button
          onClick={onAccept}
          className="w-full bg-gradient-to-br from-green-500 to-green-600 hover:to-green-700 text-white py-3 rounded-lg font-semibold shadow-lg transition-all duration-200"
        >
          بزن بریم!
        </button>
      </div>
    </div>
  );
};

export default AssignmentModal;
