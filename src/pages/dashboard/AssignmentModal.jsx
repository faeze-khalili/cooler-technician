import React from "react";
import {
  FiX,
  FiMapPin,
  FiPhone,
  FiClock,
  FiCalendar,
  FiUser,
  FiTrendingUp,
  FiEye,
  FiCheckCircle,
  FiArrowRight,
} from "react-icons/fi";
import { MdLowPriority } from "react-icons/md";
import { MdOutlineCountertops } from "react-icons/md";

const InfoCard = ({ icon: Icon, label, value, color = "blue", isImportant = false }) => (
  <div className={`
    relative overflow-hidden rounded-2xl border-2 p-4 transition-all duration-300 hover:shadow-md group
    ${isImportant 
      ? `bg-gradient-to-br from-${color}-50 to-${color}-100 border-${color}-200` 
      : 'bg-gradient-to-br from-white to-gray-50 border-gray-200'
    }
  `}>
    <div className="flex items-start gap-3">
      <div className={`
        w-10 h-10 rounded-xl flex items-center justify-center shadow-sm transition-all duration-300 group-hover:scale-110
        ${isImportant 
          ? `bg-gradient-to-br from-${color}-500 to-${color}-600` 
          : `bg-gradient-to-br from-${color}-500 to-${color}-600`
        }
      `}>
        <Icon className="text-white" size={18} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
          {label}
        </div>
        <div className={`font-semibold text-gray-800 leading-tight ${
          isImportant ? 'text-base' : 'text-sm'
        }`}>
          {value}
        </div>
      </div>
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
  onViewDetails, 
}) => {
  if (!isOpen) return null;

  const request = assignmentData?.Request || activeRequest;
  const distance = assignmentData?.Distance;
  const timeSlot = assignmentData?.TimeSlot || request?.TimeSlot;
  const requestId = request?.Id || request?.RequestId;
  const priority = assignmentData?.Priority;

  return (
        <div
        className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-0 "
        onClick={onClose}
        style={{
          paddingBottom: `calc(var(--bottom-nav-height, 64px) + env(safe-area-inset-bottom))`,
        }}
      >
        <div
          className="bg-white w-full max-w-2xl rounded-t-3xl shadow-2xl max-h-[90vh] flex flex-col animate-slide-up"
          onClick={(e) => e.stopPropagation()}
          style={{
            maxHeight: `calc(100vh - (var(--bottom-nav-height, 64px) + env(safe-area-inset-bottom)))`,
          }}
        >
        {/* Header */}
        <div className="bg-gradient-to-br from-blue-700 via-blue-800 to-blue-900 rounded-t-2xl px-6 py-5 relative">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-white mb-1">
                {activeRequest ? "سفارش فعال شما" : "سفارش جدید"}
              </h2>
              <div className="flex items-center gap-2">
                <span className="text-blue-100 text-sm">شماره سفارش:</span>
                <span className="bg-white/20 px-3 py-1 rounded-full text-white font-bold text-sm">
                  {requestId}
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all duration-200 hover:scale-110"
            >
              <FiX size={20} />
            </button>
          </div>

          {/* Status Badge */}
          {/* <div className="mt-3 flex items-center justify-center">
            <div className={`
              inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold
              ${activeRequest 
                ? 'bg-green-500/20 text-green-100 border border-green-400/30' 
                : 'bg-amber-500/20 text-amber-100 border border-amber-400/30'
              }
            `}>
              <div className={`w-2 h-2 rounded-full ${
                activeRequest ? 'bg-green-400' : 'bg-amber-400'
              } animate-pulse`}></div>
              {activeRequest ? 'در حال انجام' : 'منتظر تأیید'}
            </div>
          </div> */}
        </div>

        {/* Body */}
        <div className="p-6 flex-1 overflow-y-auto">
          {request && (
            <div className="space-y-4">
              {/* آدرس - کارت مهم */}
              <InfoCard
                icon={FiMapPin}
                label="آدرس مقصد"
                value={request.Address}
                color="green"
                isImportant={true}
              />

              {/* اطلاعات مشتری */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InfoCard
                  icon={FiUser}
                  label="نام مشتری"
                  value={request.CustomerName}
                  color="blue"
                />
                <InfoCard
                  icon={FiPhone}
                  label="شماره تماس"
                  value={request.CustomerPhone}
                  color="blue"
                />
              </div>

              {/* اطلاعات زمان و مسافت */}
              <div className="grid grid-cols-2 gap-4">
                <InfoCard
                  icon={FiClock}
                  label="بازه زمانی"
                  value={timeSlot}
                  color="blue"
                />
                <InfoCard
                  icon={FiTrendingUp}
                  label="فاصله"
                  value={`${distance?.toFixed(1)} کیلومتر`}
                  color="blue"
                />
              </div>

              {/* تعداد آیتم‌ها */}
              <InfoCard
                icon={MdOutlineCountertops}
                label="تعداد آیتم‌ها"
                value={`${request.ItemsCount} مورد`}
                color="blue"
              />
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-gray-200 bg-gradient-to-r from-gray-50 to-gray-100 space-y-3">
          {/* دکمه‌های اصلی */}
          <div className="grid grid-cols-1 gap-3">

            {/* دکمه قبول */}
            <button
              onClick={onAccept}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white py-3 px-4 rounded-2xl font-semibold shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <FiCheckCircle size={18} />
              <span>بزن بریم!</span>
              <FiArrowRight size={16} className="animate-pulse" />
            </button>
          </div>          
        </div>
      </div>

      {/* استایل‌های CSS */}
      <style jsx>{`


        /* Custom scrollbar */
        .overflow-y-auto::-webkit-scrollbar {
          width: 4px;
        }

        .overflow-y-auto::-webkit-scrollbar-track {
          background: #f1f5f9;
        }

        .overflow-y-auto::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 2px;
        }

        .overflow-y-auto::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}</style>
    </div>
  );
};

export default AssignmentModal;