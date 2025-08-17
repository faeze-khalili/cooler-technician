import React, { useState } from "react";
import { FaTimes, FaTag, FaSpinner } from "react-icons/fa";
import { applyDiscountCode } from "../../redux/customer/requestSlice";


const DiscountCodeModal = ({ 
  isOpen, 
  onClose, 
  onApplyDiscount, 
  originalPrice,
  loading = false 
}) => {
  const [discountCode, setDiscountCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(null);
  const [error, setError] = useState("");

  const handleApplyDiscount = async () => {
    if (!discountCode.trim()) {
      setError("لطفاً کد تخفیف را وارد کنید");
      return;
    }

    setError("");
    try {
      const result = await onApplyDiscount(discountCode);
      if (result.success) {
        setAppliedDiscount({
          amount: result.discountAmount,
          percentage: result.discountAmount > 0 ? Math.round((result.discountAmount / originalPrice) * 100) : 0,
          finalPrice: result.finalPrice
        });
      } else {
        setError(result.message || "کد تخفیف نامعتبر است");
      }
    } catch (err) {
      setError("خطا در اعمال کد تخفیف");
    }
  };

  const handleConfirmPayment = () => {
    onClose({ 
      discountCode: appliedDiscount && appliedDiscount.amount > 0 ? discountCode : null,
      finalPrice: appliedDiscount ? appliedDiscount.finalPrice : originalPrice,
      discountAmount: appliedDiscount ? appliedDiscount.amount : 0
    });
  };

  const handleClose = () => {
    setDiscountCode("");
    setAppliedDiscount(null);
    setError("");
    onClose(null);
  };

  if (!isOpen) return null;

  const finalPrice = appliedDiscount ? appliedDiscount.finalPrice : originalPrice;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-bold text-gray-800">کد تخفیف</h2>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 transition"
          >
            <FaTimes size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Price Summary */}
          <div className="bg-blue-50 rounded-xl p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-600">مبلغ اصلی:</span>
              <span className="font-semibold">
                {originalPrice?.toLocaleString("fa-IR")} ریال
              </span>
            </div>
            
            {appliedDiscount && (
              <div className="flex justify-between items-center mb-2 text-green-600">
                <span>تخفیف ({appliedDiscount.percentage}%):</span>
                <span className="font-semibold">
                  -{appliedDiscount.amount?.toLocaleString("fa-IR")} ریال
                </span>
              </div>
            )}
            
            <div className="flex justify-between items-center pt-2 border-t border-blue-200">
              <span className="font-bold text-lg">مبلغ قابل پرداخت:</span>
              <span className="font-bold text-lg text-blue-600">
                {finalPrice?.toLocaleString("fa-IR")} ریال
              </span>
            </div>
          </div>

          {/* Discount Code Input */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">
              کد تخفیف (اختیاری)
            </label>
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <FaTag className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={discountCode}
                  onChange={(e) => setDiscountCode(e.target.value.toUpperCase())}
                  placeholder="کد تخفیف را وارد کنید"
                  className="w-full pr-10 pl-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  disabled={loading || appliedDiscount}
                />
              </div>
              {!appliedDiscount && (
                <button
                  onClick={handleApplyDiscount}
                  disabled={loading || !discountCode.trim()}
                  className="px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center gap-2"
                >
                  {loading ? <FaSpinner className="animate-spin" /> : "اعمال"}
                </button>
              )}
            </div>
            
            {error && (
              <p className="text-red-500 text-sm">{error}</p>
            )}
            
            {appliedDiscount && (
              <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-lg p-3">
                <span className="text-green-700 font-medium">
                  کد تخفیف با موفقیت اعمال شد
                </span>
                <button
                  onClick={() => {
                    setAppliedDiscount(null);
                    setDiscountCode("");
                  }}
                  className="text-green-600 hover:text-green-800 text-sm underline"
                >
                  حذف
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t bg-gray-50 rounded-b-2xl">
          <div className="flex gap-3">
            <button
              onClick={handleClose}
              className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition"
            >
              انصراف
            </button>
            <button
              onClick={handleConfirmPayment}
              disabled={loading}
              className="flex-1 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              ادامه پرداخت
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiscountCodeModal;