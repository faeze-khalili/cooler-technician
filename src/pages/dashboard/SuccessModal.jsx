import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  completeRequest,
  resetCompleteStatus,
} from "../../redux/slices/technicianRequestSlice";
import {
  FaCheckCircle,
  FaSpinner,
  FaTimes,
  FaCamera,
  FaQrcode,
  FaFileInvoice,
  FaEdit,
  FaBolt,
  FaShieldAlt,
  FaTrash,
} from "react-icons/fa";
import QrScanner from "./QrScanner";
import { updateInstallCount } from "../../utils/dailyInstallCounter";

const SuccessModal = ({ open, assignedItemId, onClose }) => {
  // اگر open false باشه اصلاً هیچ چیز رندر نشه
  if (!open) return null;

  console.log("assignedItemId", assignedItemId);
  const dispatch = useDispatch();
  const { loading, error, success } = useSelector(
    (state) => state.technicianRequests.complete
  );

  const [formData, setFormData] = useState({
    confirmationCode: "",
    notes: "",
    meterNumber: "",
    billNumber: "",
    qrCode: "",
  });

  const [errors, setErrors] = useState({});
  const [showQrScanner, setShowQrScanner] = useState(false);

  // وقتی اسکنر بسته شد، ارورها رو پاک کن (رفتار قبلی حفظ شده)
  useEffect(() => {
    if (!showQrScanner) {
      setErrors({});
    }
  }, [showQrScanner]);

  // اثر واکنش به success — فقط یکبار؛ تایمر پاک‌شدنی
  useEffect(() => {
    let timer;
    if (success) {
      // به‌روزرسانی کانتر نصب‌ها (مثل قبل)
      const technicianId = JSON.parse(localStorage.getItem("userInfo"))?.UserId;
      if (technicianId) {
        updateInstallCount(technicianId);
      }

      // پاک کردن ارورها
      setErrors({});

      // بعد از 1.5 ثانیه، status ریست و مودال بسته می‌شود
      timer = setTimeout(() => {
        dispatch(resetCompleteStatus());
        // ریست فرم محلی قبل از بستن
        setFormData({
          confirmationCode: "",
          notes: "",
          meterNumber: "",
          billNumber: "",
          qrCode: "",
        });
        setShowQrScanner(false);
        if (typeof onClose === "function") onClose();
      }, 1500);
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [success, dispatch, onClose]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleQrScan = (scannedText) => {
    setFormData((prev) => ({ ...prev, qrCode: scannedText }));
    setShowQrScanner(false);
  };

  const clearQrCode = () => {
    setFormData((prev) => ({ ...prev, qrCode: "" }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.confirmationCode)
      newErrors.confirmationCode = "کد تایید الزامی است";
    else if (!/^\d{5}$/.test(formData.confirmationCode))
      newErrors.confirmationCode = "کد باید دقیقاً ۵ رقم باشد";

    if (!formData.qrCode) newErrors.qrCode = "QR کد الزامی است";

    if (formData.meterNumber && !/^\d{8,12}$/.test(formData.meterNumber))
      newErrors.meterNumber = "شماره کنتور باید ۸-۱۲ رقم باشد";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    dispatch(
      completeRequest({
        ItemDetailId: assignedItemId || 1,
        Notes: formData.notes,
        TechnicianConfirmationCode: formData.confirmationCode,
        ElectricMeterNumber: formData.meterNumber,
        BillNumber: formData.billNumber,
        QRCode: formData.qrCode,
      })
    );
  };

  const handleClose = () => {
    // ریست internal state
    setFormData({
      confirmationCode: "",
      notes: "",
      meterNumber: "",
      billNumber: "",
      qrCode: "",
    });
    setErrors({});
    setShowQrScanner(false);

    // ریست وضعیت complete در redux
    dispatch(resetCompleteStatus());

    // کال‌بک والد برای بستن
    if (typeof onClose === "function") onClose();
  };

  return (
    <>
      <QrScanner
        isOpen={showQrScanner}
        onClose={() => setShowQrScanner(false)}
        onScanSuccess={(code) => {
          console.log("🔍 SCANNED CODE:", code);
          handleQrScan(code);
        }}
      />

      <div
        className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-40 p-0"
        onClick={handleClose}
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
          <div className="bg-blue-900 text-white p-4 flex justify-between items-center rounded-t-2xl">
            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-white" />
              <div>
                <h2 className="font-bold text-lg">تکمیل نصب سفارش</h2>
                <p className="text-sm text-blue-200">
                  شماره سفارش: {assignedItemId}
                </p>
              </div>
            </div>
            <button onClick={handleClose} disabled={loading}>
              <FaTimes className="text-white text-xl" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* Required Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-6">
                {/* Meter Number */}
                <div>
                  <label className="flex items-center gap-2 font-bold text-sm text-gray-700 mb-2">
                    <FaBolt className="text-blue-500" />
                    شماره کنتور برق (اختیاری)
                  </label>
                  <input
                    type="text"
                    value={formData.meterNumber}
                    onChange={(e) =>
                      handleInputChange("meterNumber", e.target.value)
                    }
                    className={`w-full p-2 border rounded-xl text-sm ${
                      errors.meterNumber ? "border-red-400" : "border-blue-200"
                    }`}
                  />
                  {errors.meterNumber && (
                    <p className="text-red-600 text-sm mt-1">
                      {errors.meterNumber}
                    </p>
                  )}
                </div>

                {/* Confirmation Code */}
                <div>
                  <label className="flex items-center gap-2 font-bold text-sm text-gray-700 mb-2">
                    <FaShieldAlt className="text-orange-500" />
                    کد تایید نصب *
                  </label>
                  <input
                    type="text"
                    value={formData.confirmationCode}
                    onChange={(e) =>
                      handleInputChange("confirmationCode", e.target.value)
                    }
                    className={`w-full p-2 border rounded-xl text-sm ${
                      errors.confirmationCode
                        ? "border-red-400"
                        : "border-orange-200"
                    }`}
                  />
                  {errors.confirmationCode && (
                    <p className="text-red-600 text-sm mt-1">
                      {errors.confirmationCode}
                    </p>
                  )}
                </div>
              </div>

              {/* Optional Fields */}
              <div className="space-y-6">
                {/* Bill Number */}
                <div>
                  <label className="flex items-center gap-2 font-bold text-sm text-gray-700 mb-2">
                    <FaFileInvoice className="text-green-500" />
                    شماره قبض (اختیاری)
                  </label>
                  <input
                    type="text"
                    value={formData.billNumber}
                    onChange={(e) =>
                      handleInputChange("billNumber", e.target.value)
                    }
                    className="w-full p-2 border border-green-200 rounded-xl text-sm"
                  />
                </div>

                {/* QR Code - Now Required */}
                <div>
                  <label className="flex items-center gap-2 font-bold text-sm text-gray-700 mb-2">
                    <FaQrcode className="text-purple-500" />
                    QR کد *
                  </label>
                  <div className="flex gap-2">
                    <div className="flex-1 relative">
                      <input
                        type="text"
                        value={formData.qrCode}
                        onChange={(e) =>
                          handleInputChange("qrCode", e.target.value)
                        }
                        className={`w-full p-2 border rounded-xl text-sm pr-10 ${
                          errors.qrCode ? "border-red-400" : "border-purple-200"
                        }`}
                        placeholder="QR کد را وارد کنید یا اسکن کنید"
                      />
                    </div>

                    {formData.qrCode ? (
                      <button
                        onClick={clearQrCode}
                        className="bg-red-500 text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-red-600 transition-colors"
                        title="حذف QR کد"
                      >
                        <FaTrash />
                        حذف
                      </button>
                    ) : (
                      <button
                        onClick={() => setShowQrScanner(true)}
                        className="bg-purple-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-purple-700 transition-colors"
                      >
                        <FaCamera />
                        اسکن
                      </button>
                    )}
                  </div>
                  {errors.qrCode && (
                    <p className="text-red-600 text-sm mt-1">{errors.qrCode}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="flex items-center gap-2 font-bold text-sm text-gray-700 mb-2">
                <FaEdit className="text-gray-600" />
                یادداشت
              </label>
              <textarea
                rows={3}
                value={formData.notes}
                onChange={(e) => handleInputChange("notes", e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-xl text-sm"
                placeholder="توضیحاتی درباره نصب..."
              />
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 border-t border-gray-200 p-4 space-y-2">
            {error && (
              <p className="text-red-600 bg-red-100 border border-red-200 rounded-xl px-4 py-2">
                {typeof error === "string" ? error : "خطا در ثبت اطلاعات"}
              </p>
            )}
            {success && (
              <p className="text-green-600 bg-green-100 border border-green-200 rounded-xl px-4 py-2 flex items-center gap-2">
                <FaCheckCircle /> ثبت موفق!
              </p>
            )}

            <button
              onClick={handleSubmit}
              disabled={loading || success}
              className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white py-3 rounded-xl font-medium transition-colors"
            >
              {loading ? (
                <FaSpinner className="animate-spin" />
              ) : (
                <FaCheckCircle />
              )}
              ثبت نصب موفق
            </button>

            <button
              onClick={handleClose}
              disabled={loading}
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

export default SuccessModal;
