import React from "react";
import {
  FiX,
  FiMapPin,
  FiPhone,
  FiClock,
  FiCalendar,
  FiUser,
  FiTrendingUp,
} from "react-icons/fi";
import { MdLowPriority } from "react-icons/md";
import { MdOutlineCountertops } from "react-icons/md";



const InfoRow = ({ icon: Icon, label, value }) => (
  <div className="flex items-start gap-3 bg-gray-50 p-2.5 rounded-md border border-gray-200 shadow-sm">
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
  const distance = assignmentData?.Distance;
  const timeSlot = assignmentData?.TimeSlot || request?.TimeSlot;
  const requestId = request?.Id || request?.RequestId;
  const priority = assignmentData?.Priority;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 backdrop-blur-sm px-4 py-8"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-xl w-full max-w-lg relative p-3 space-y-3"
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
        </h2>
        <div className="text-center text-sm text-gray-600 font-medium">
          شماره سفارش:{" "}
          <span className="text-blue-600 font-bold">{requestId}</span>
        </div>

        {request && (
          <div className="space-y-3">
            {/* Address in full width */}
            <InfoRow
              icon={FiMapPin}
              label="آدرس سفارش"
              value={request.Address}
            />

            {/* Responsive 2-column grid for compact info */}
            <div className="grid grid-cols-2 sm:grid-cols-2 gap-3">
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
              <InfoRow icon={FiClock} label="بازه زمانی" value={timeSlot} />
              <InfoRow
                icon={FiTrendingUp}
                label="فاصله تا مشتری"
                value={`${distance?.toFixed(1)} کیلومتر`}
              />
               <InfoRow
                icon={MdOutlineCountertops}
                label="تعداد"
                value={request.ItemsCount}
              />
            {/* <InfoRow
                icon={MdLowPriority}
                label="اولویت"
                value={`${priority} `}

              /> */}
            </div>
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
