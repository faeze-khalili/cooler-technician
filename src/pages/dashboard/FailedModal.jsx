import React, { useState } from "react";
import {
  FaExclamationCircle,
  FaTimes,
  FaTools,
  FaClipboardList,
} from "react-icons/fa";
import {
  MdBuild,
  MdLocationOff,
  MdPersonOff,
  MdAccessTime,
  MdError,
  MdCancel,
} from "react-icons/md";
import { BsTextareaT } from "react-icons/bs";
import { useDispatch } from "react-redux";
import { cancelRequest } from "../../redux/slices/technicianRequestSlice";
import { toast } from "react-toastify";

const FailedForm = ({ requestId, onClose }) => {
  const dispatch = useDispatch();

  const [selectedReason, setSelectedReason] = useState("");
  const [notes, setNotes] = useState("");
  const [customReason, setCustomReason] = useState("");
  const [loading, setLoading] = useState(false);

  const failureReasons = [
    {
      id: "technical",
      title: "مشکل فنی",
      icon: MdBuild,
      description: "نقص در تجهیزات یا مشکلات فنی",
    },
    {
      id: "location",
      title: "مشکل محل نصب",
      icon: MdLocationOff,
      description: "عدم دسترسی به محل یا مشکل در آدرس",
    },
    {
      id: "customer",
      title: "عدم حضور مشتری",
      icon: MdPersonOff,
      description: "مشتری در محل حضور نداشت",
    },
    {
      id: "timing",
      title: "مشکل زمانی",
      icon: MdAccessTime,
      description: "زمان مناسب برای نصب نبود",
    },
    {
      id: "equipment",
      title: "کمبود تجهیزات",
      icon: FaTools,
      description: "عدم وجود ابزار یا قطعات لازم",
    },
    {
      id: "other",
      title: "سایر موارد",
      icon: FaClipboardList,
      description: "دلایل دیگر",
    },
  ];

  const buildReasonText = () => {
    const baseReason =
      failureReasons.find((r) => r.id === selectedReason)?.title || "";
    const extra =
      selectedReason === "other" && customReason.trim()
        ? ` - ${customReason.trim()}`
        : "";
    const notePart = notes.trim() ? ` - توضیح: ${notes.trim()}` : "";
    return `${baseReason}${extra}${notePart}`.trim();
  };

  const handleSubmit = async () => {
    if (!selectedReason) {
      toast.warning("لطفاً دلیل عدم تکمیل را انتخاب کنید");
      return;
    }

    const finalReason = buildReasonText();

    setLoading(true);
    try {
      await dispatch(
        cancelRequest({ id: requestId, reason: finalReason })
      ).unwrap();
      toast.success("دلیل عدم تکمیل با موفقیت ثبت شد");
      onClose();
    } catch (error) {
      toast.error(error?.message || "خطا در ثبت دلیل!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Mobile Bottom Sheet Style Modal */}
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
          <div className="bg-red-700 rounded-t-2xl text-white p-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                <FaExclamationCircle className="text-red-600 text-sm" />
              </div>
              <div>
                <h3 className="font-semibold text-white">عدم تکمیل سفارش</h3>
                <p className="text-sm text-gray-100">سفارش #{requestId}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
            >
              <FaTimes className="text-gray-600 text-sm" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Reason Selection */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <MdError className="text-red-600 text-lg" />
                <label className="font-medium text-gray-900">
                  دلیل عدم تکمیل
                </label>
                <span className="text-red-500">*</span>
              </div>

              <div className="space-y-2">
                {failureReasons.map((reason) => {
                  const Icon = reason.icon;
                  return (
                    <label
                      key={reason.id}
                      className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${
                        selectedReason === reason.id
                          ? "border-red-500 bg-red-50"
                          : "border-gray-200 bg-gray-50 hover:border-gray-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="failureReason"
                        value={reason.id}
                        checked={selectedReason === reason.id}
                        onChange={(e) => setSelectedReason(e.target.value)}
                        className="sr-only"
                      />
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                          selectedReason === reason.id
                            ? "bg-red-100"
                            : "bg-white"
                        }`}
                      >
                        <Icon
                          className={`text-lg ${
                            selectedReason === reason.id
                              ? "text-red-600"
                              : "text-gray-500"
                          }`}
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 text-sm">
                          {reason.title}
                        </h4>
                        <p className="text-xs text-gray-600">
                          {reason.description}
                        </p>
                      </div>
                      <div
                        className={`w-4 h-4 rounded-full border-2 ${
                          selectedReason === reason.id
                            ? "border-red-500 bg-red-500"
                            : "border-gray-300"
                        }`}
                      >
                        {selectedReason === reason.id && (
                          <div className="w-full h-full rounded-full bg-white scale-50"></div>
                        )}
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Custom Reason Input (if "other" selected) */}
            {selectedReason === "other" && (
              <div>
                <label className="flex items-center gap-2 mb-2">
                  <FaClipboardList className="text-gray-600" />
                  <span className="font-medium text-gray-900 text-sm">
                    توضیح دلیل
                  </span>
                </label>
                <input
                  type="text"
                  value={customReason}
                  onChange={(e) => setCustomReason(e.target.value)}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm"
                  placeholder="دلیل خود را بنویسید..."
                />
              </div>
            )}

            {/* Notes */}
            <div>
              <label className="flex items-center gap-2 mb-2">
                <BsTextareaT className="text-gray-600" />
                <span className="font-medium text-gray-900 text-sm">
                  توضیحات اضافی
                </span>
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none text-sm"
                placeholder="توضیحات تکمیلی..."
              />
            </div>
          </div>

          {/* Footer Actions */}
          <div className="p-4 border-t border-gray-200 space-y-2">
            <button
              onClick={handleSubmit}
              disabled={loading || !selectedReason}
              className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 disabled:bg-gray-300 text-white py-3 rounded-xl font-medium transition-colors"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                  در حال ثبت...
                </>
              ) : (
                <>
                  <MdCancel className="text-lg" />
                  ثبت عدم تکمیل
                </>
              )}
            </button>
            <button
              onClick={onClose}
              className="w-full py-2.5 text-gray-700 hover:text-gray-900 font-medium transition-colors"
            >
              انصراف
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default FailedForm;
