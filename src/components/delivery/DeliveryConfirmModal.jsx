import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { deliverRequest } from "../../redux/courier/courierThunks";
import { showToastOnce, TOAST_IDS } from "../../services/toastService";

import { MdDeliveryDining, MdClose } from "react-icons/md";
import { BsTextareaT } from "react-icons/bs";
import { IoCheckmarkDoneOutline } from "react-icons/io5";
import { RiCloseCircleLine } from "react-icons/ri";
import { IoArrowBack } from "react-icons/io5";



const DeliveryConfirmModal = ({ requestId, onClose, onBack, onSuccess }) => {
  const dispatch = useDispatch();
  const [confirmationCode, setConfirmationCode] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [codeError, setCodeError] = useState("");

  const validateCode = (code) => {
    if (!code) return "کد تحویل الزامی است.";
    if (!/^\d{5}$/.test(code)) return "کد باید دقیقاً ۵ رقم عددی باشد.";
    return "";
  };

  const handleSubmit = async () => {
    const error = validateCode(confirmationCode);
    setCodeError(error);
    if (error) return;

    setLoading(true);
    const payload = {
      RequestId: requestId,
      ConfirmationCode: parseInt(confirmationCode, 10),
      Notes: notes,
    };

    try {
      const result = await dispatch(deliverRequest(payload)).unwrap();
      showToastOnce(
        result?.Message || "✅ تحویل با موفقیت انجام شد",
        "success",
        TOAST_IDS.SUCCESS
      );
      onSuccess?.();
      onClose();
    } catch (err) {
      const errorMsg =
        typeof err === "string"
          ? err
          : err?.response?.data ||
            err?.Message ||
            err?.message ||
            "❌ خطا در ثبت تحویل";
      showToastOnce(errorMsg, "error", TOAST_IDS.ERROR);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Header */}
      <div className="relative bg-gradient-to-r from-emerald-600 to-green-600 px-6 py-4 rounded-t-2xl">
        <button
          onClick={onBack}
          className="absolute top-2 left-2 p-2 text-white/80 hover:text-white hover:bg-white/20 rounded-full transition-all duration-200"
        >
          <IoArrowBack className="w-5 h-5" />
        </button>
        
        <div className="flex flex-col pt-2">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <IoCheckmarkDoneOutline className="w-6 h-6 text-white" />
            </div>
            <h4 className="text-xl font-bold text-white">ثبت تحویل موفق</h4>
             <p className="text-white/80 text-xs">شماره سفارش || </p>
            <p className="text-lg text-white font-bold">{requestId}</p>
          </div>
          <div className="flex items-center justify-center text-white text-right">
           
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6 font-iranyekan">
        {/* Confirmation Code Input */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-gray-700 font-semibold text-sm">
            <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
              <MdDeliveryDining className="w-4 h-4 text-emerald-600" />
            </div>
            کد تحویل
          </label>
          <div className="relative">
            <input
              type="number"
              value={confirmationCode}
              onChange={(e) => {
                setConfirmationCode(e.target.value);
                setCodeError("");
              }}
              className={`w-full px-4 py-3 text-lg text-center border-2 rounded-xl transition-all duration-200 focus:outline-none focus:ring-0 ${
                codeError
                  ? "border-red-300 bg-red-50 focus:border-red-500"
                  : "border-gray-200 bg-gray-50 focus:border-emerald-400 focus:bg-white"
              }`}
              placeholder="12345"
              maxLength={5}
            />
            {codeError && (
              <p className="mt-1 text-red-500 text-xs">{codeError}</p>
            )}
          </div>
        </div>

        {/* Notes Input */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-gray-700 font-semibold text-sm">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <BsTextareaT className="w-4 h-4 text-blue-600" />
            </div>
            یادداشت (اختیاری)
          </label>
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 bg-gray-50 rounded-xl resize-none transition-all duration-200 focus:outline-none focus:ring-0 focus:border-blue-400 focus:bg-white"
            placeholder="یادداشت اختیاری برای این تحویل..."
          />
        </div>

        {/* Action Button */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white px-4 py-4 rounded-xl font-medium shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          {loading ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              در حال ثبت تحویل...
            </>
          ) : (
            <>
              <IoCheckmarkDoneOutline className="w-5 h-5" />
              تأیید تحویل
            </>
          )}
        </button>
      </div>
    </>
  );
};


export default DeliveryConfirmModal;
