import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  IoClose,
  IoCalendarOutline,
  IoTimeOutline,
  IoCheckmarkCircle,
  IoChevronDown,
  IoChevronUp,
} from "react-icons/io5";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import {
  fetchAvailableDays,
  clearSelectedTimeSlot,
} from "../../redux/slices/availableDaysSlice";
import { rescheduleServiceRequest } from "../../redux/customer/serviceRequestSlice";
import { toast } from "react-toastify";

const RescheduleModal = ({ requestId, onClose }) => {
  const dispatch = useDispatch();
  const { days, loading } = useSelector((state) => state.availableDays);
  const { rescheduleLoading } = useSelector((state) => state.serviceRequest);

  const [expandedDayId, setExpandedDayId] = useState(null);
  const [selectedSlotId, setSelectedSlotId] = useState(null);

  useEffect(() => {
    dispatch(fetchAvailableDays());
    dispatch(clearSelectedTimeSlot());
  }, [dispatch]);

  const handleSelectSlot = (slotId) => {
    setSelectedSlotId(slotId);
  };

  const handleSubmit = async () => {
    if (!selectedSlotId) {
      toast.warn("لطفاً یک بازه زمانی را انتخاب کنید");
      return;
    }

    try {
      await dispatch(
        rescheduleServiceRequest({
          id: requestId,
          newDeliveryTimeSlotId: selectedSlotId,
        })
      ).unwrap();
      toast.success("✅ زمان تحویل با موفقیت تغییر یافت");
      onClose();
    } catch (err) {
      const errorMessage =
        err?.message ||
        err?.data?.message ||
        err?.error ||
        (typeof err === "string" ? err : "خطا در ثبت درخواست");
      toast.error(`❌ ${errorMessage}`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white max-w-2xl w-full rounded-2xl shadow-xl border border-gray-200 max-h-[85vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <IoCalendarOutline className="w-5 h-5 text-white" />
              <h2 className="text-lg font-semibold text-white">تغییر زمان تحویل</h2>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-white/20 rounded-lg transition-colors"
            >
              <IoClose className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(85vh-140px)]">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-8">
              <AiOutlineLoading3Quarters className="w-8 h-8 text-blue-600 animate-spin mb-3" />
              <p className="text-gray-600">در حال بارگذاری...</p>
            </div>
          ) : (
            <div className="space-y-4">
              {days.map((day) => {
                const isExpanded = expandedDayId === day.DayId;
                return (
                  <div
                    key={day.DayId}
                    className="border border-gray-200 rounded-xl overflow-hidden transition-all"
                  >
                    {/* Accordion Header */}
                    <button
                      onClick={() =>
                        setExpandedDayId((prev) =>
                          prev === day.DayId ? null : day.DayId
                        )
                      }
                      className="flex items-center justify-between w-full px-4 py-3 bg-gray-50 hover:bg-gray-100 text-sm font-medium text-gray-800"
                    >
                      <span>{day.DayName}</span>
                      {isExpanded ? (
                        <IoChevronUp className="w-5 h-5 text-gray-500" />
                      ) : (
                        <IoChevronDown className="w-5 h-5 text-gray-500" />
                      )}
                    </button>

                    {/* Accordion Body */}
                    <div
                      className={`transition-all duration-300 overflow-hidden ${
                        isExpanded ? "max-h-[1000px] opacity-100 p-4" : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {day.DeliveryDayDeteils.map((slot) => {
                          const isSelected = selectedSlotId === slot.Id;
                          const isAvailable = slot.RemainingCapacity > 0;

                          return (
                            <button
                              key={slot.Id}
                              onClick={() =>
                                isAvailable && handleSelectSlot(slot.Id)
                              }
                              disabled={!isAvailable}
                              className={`relative p-3 rounded-lg border text-sm transition-all duration-200 ${
                                isSelected
                                  ? "bg-blue-600 text-white border-blue-600 shadow-md"
                                  : isAvailable
                                  ? "bg-white hover:bg-blue-50 text-gray-700 border-gray-200 hover:border-blue-300"
                                  : "bg-gray-50 text-gray-400 border-gray-200 cursor-not-allowed"
                              }`}
                            >
                              {isSelected && (
                                <IoCheckmarkCircle className="absolute -top-1 -right-1 w-4 h-4 text-white bg-blue-600 rounded-full" />
                              )}
                              <div className="flex flex-col items-center gap-1">
                                <IoTimeOutline className="w-4 h-4" />
                                <div className="font-medium">{slot.TimeRange}</div>
                                {/* {isAvailable && (
                                  <div className="text-xs opacity-75">
                                    ظرفیت: {slot.RemainingCapacity}
                                  </div>
                                )} */}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 border-t border-gray-100">
          <div className="flex justify-end gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium bg-white hover:bg-gray-50 text-gray-700 rounded-lg border border-gray-300 transition-colors"
            >
              انصراف
            </button>
            <button
              onClick={handleSubmit}
              disabled={rescheduleLoading || !selectedSlotId}
              className="px-4 py-2 text-sm font-medium bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg shadow-sm hover:shadow disabled:cursor-not-allowed transition-all duration-200 flex items-center gap-2"
            >
              {rescheduleLoading ? (
                <>
                  <AiOutlineLoading3Quarters className="w-4 h-4 animate-spin" />
                  در حال ارسال...
                </>
              ) : (
                <>
                  <IoCheckmarkCircle className="w-4 h-4" />
                  ثبت تغییر
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RescheduleModal;
