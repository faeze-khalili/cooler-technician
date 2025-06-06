import React, { useState } from "react";
import Popup from "devextreme-react/popup";
import { useDispatch } from "react-redux";
import { completeRequest } from "../../redux/slices/technicianRequestSlice";
import { showToastOnce, TOAST_IDS } from "../../services/toastService";

import { MdDeliveryDining } from "react-icons/md";
import { AiOutlineNumber, AiOutlineFileText } from "react-icons/ai";
import { BsTextareaT } from "react-icons/bs";
import { IoCheckmarkDoneOutline } from "react-icons/io5";

const TechnicianConfirmModal = ({ requestId, onClose, onSuccess }) => {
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
      const result = await dispatch(completeRequest(payload)).unwrap();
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
    <Popup
      visible
      onHiding={onClose}
      dragEnabled
      closeOnOutsideClick
      showTitle
      title="📦 ثبت تحویل سفارش"
      width={Math.min(500, window.innerWidth - 40)}
      height="auto"
    >
      <div className="p-4 space-y-5 font-iranyekan text-sm text-gray-700">
        <div className="flex items-center gap-2">
          <AiOutlineNumber className="text-lg text-gray-500" />
          <label className="font-bold">شماره سفارش</label>
        </div>
        <input
          value={requestId}
          disabled
          className="w-full border border-gray-300 px-3 py-2 rounded bg-gray-100 text-gray-600 text-center"
        />

        <div>
          <div className="flex items-center gap-2 mt-4">
            <MdDeliveryDining className="text-lg text-gray-500" />
            <label className="font-bold">کد تحویل</label>
          </div>
          <input
            type="number"
            value={confirmationCode}
            onChange={(e) => {
              setConfirmationCode(e.target.value);
              setCodeError("");
            }}
            className={`w-full mt-1 border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
              codeError ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="مثلاً 12345"
          />
          {codeError && (
            <p className="text-red-500 text-xs mt-1">{codeError}</p>
          )}
        </div>

        <div>
          <div className="flex items-center gap-2 mt-4">
            <BsTextareaT className="text-lg text-gray-500" />
            <label className="font-bold">یادداشت</label>
          </div>
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full mt-1 border border-gray-300 px-3 py-2 rounded resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500"
            placeholder="یادداشت اختیاری..."
          />
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded shadow-md transition-all disabled:opacity-50"
        >
          {loading ? (
            "⏳ در حال ثبت..."
          ) : (
            <>
              <IoCheckmarkDoneOutline className="text-lg" />
              ثبت تحویل
            </>
          )}
        </button>
      </div>
    </Popup>
  );
};

export default TechnicianConfirmModal;
