import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { markCustomerNotPresent } from "../../redux/courier/courierThunks";
import { showToastOnce, TOAST_IDS } from "../../services/toastService";

// Icons
import { IoArrowBack } from "react-icons/io5";
import { HiOutlineExclamationTriangle } from "react-icons/hi2";
import { MdPersonOff } from "react-icons/md";
import { BsTextareaT } from "react-icons/bs";

const CustomerNotPresentModal = ({ requestId, onClose, onBack, onSuccess }) => {
  const dispatch = useDispatch();
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [reason, setReason] = useState("");

  const reasons = [
    { value: "customer_not_present", label: "مشتری در محل نبود" },
    { value: "wrong_address", label: "آدرس اشتباه" },
    { value: "customer_refused", label: "مشتری امتناع کرد" },
    { value: "damaged_product", label: "محصول آسیب دیده" },
    { value: "courier", label: "پیک وقت نکرده" },
    { value: "others", label: "دلایل دیگر" },



  ];

  const handleSubmit = async () => {
    if (!reason) {
      showToastOnce("لطفاً دلیل عدم تحویل را انتخاب کنید", "error", TOAST_IDS.ERROR);
      return;
    }

    setLoading(true);
    
    // انتخاب شده را در باکس نظر قرار میدهیم + توضیحات اضافی
    const selectedReason = reasons.find(r => r.value === reason);
    const finalNotes = selectedReason ? 
      `${selectedReason.label}${notes ? ` - ${notes}` : ''}` : 
      notes;

    const payload = {
      RequestId: requestId,
      Notes: finalNotes,
    };

    try {
      const result = await dispatch(markCustomerNotPresent(payload)).unwrap();
      showToastOnce(
        result?.Message || "✅ عدم تحویل با موفقیت ثبت شد",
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
            "❌ خطا در ثبت عدم تحویل";
      showToastOnce(errorMsg, "error", TOAST_IDS.ERROR);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="relative bg-gradient-to-r from-orange-600 to-red-600 px-4 py-3 rounded-t-2xl">
        <button
          onClick={onBack}
          className="absolute top-3 left-3 p-1.5 text-white/80 hover:text-white hover:bg-white/20 rounded-full transition-all duration-200"
        >
          <IoArrowBack className="w-4 h-4" />
        </button>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <HiOutlineExclamationTriangle className="w-5 h-5 text-white" />
            </div>
            <h4 className="text-lg font-bold text-white">ثبت عدم تحویل</h4>
            <p className="text-white/80 text-xs"> شماره سفارش: <span className="font-bold">{requestId}</span></p>
          </div>
          {/* <div className="text-white text-right">
            <p className="text-white/80 text-xs">شماره: <span className="font-mono font-bold">{requestId}</span></p>
          </div> */}
        </div>
      </div>

      <div className="max-h-96 overflow-y-auto">
        <div className="p-4 space-y-4 font-iranyekan">
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-gray-700 font-semibold text-sm">
              <div className="w-6 h-6 bg-orange-100 rounded-md flex items-center justify-center">
                <HiOutlineExclamationTriangle className="w-3 h-3 text-orange-600" />
              </div>
              دلیل عدم تحویل
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {reasons.map((reasonOption) => (
                <label key={reasonOption.value} className="flex items-center gap-2 p-2 border border-gray-200 rounded-lg hover:border-orange-300 cursor-pointer transition-colors duration-200 text-sm">
                  <input
                    type="radio"
                    name="reason"
                    value={reasonOption.value}
                    checked={reason === reasonOption.value}
                    onChange={(e) => setReason(e.target.value)}
                    className="w-3 h-3 text-orange-600 border-gray-300 focus:ring-orange-500"
                  />
                  <span className="text-gray-700">{reasonOption.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Additional Notes */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-gray-700 font-semibold text-sm">
              <div className="w-6 h-6 bg-red-100 rounded-md flex items-center justify-center">
                <BsTextareaT className="w-3 h-3 text-red-600" />
              </div>
              توضیحات اضافی (اختیاری)
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3 py-2 text-sm border-2 border-gray-200 bg-gray-50 rounded-lg resize-none transition-all duration-200 focus:outline-none focus:ring-0 focus:border-orange-400 focus:bg-white"
              placeholder="جزئیات بیشتر..."
            />
          </div>
        </div>
      </div>

      {/* Action Button - ثابت در پایین */}
      <div className="p-4 border-t border-gray-100">
        <button
          onClick={handleSubmit}
          disabled={loading || !reason}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white px-4 py-3 rounded-xl font-medium shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          {loading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              در حال ثبت...
            </>
          ) : (
            <>
              <MdPersonOff className="w-4 h-4" />
              ثبت عدم تحویل
            </>
          )}
        </button>
      </div>
    </>
  );
};

export default CustomerNotPresentModal;