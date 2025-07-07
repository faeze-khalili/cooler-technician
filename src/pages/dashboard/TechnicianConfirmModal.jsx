import React, { useState } from "react";
import Popup from "devextreme-react/popup";
import { useDispatch } from "react-redux";
import { completeRequest } from "../../redux/slices/technicianRequestSlice";
import { showToastOnce, TOAST_IDS } from "../../services/toastService";
import { Scanner, useDevices } from "@yudiel/react-qr-scanner";

import { MdDeliveryDining, MdElectricBolt } from "react-icons/md";
import { AiOutlineNumber, AiOutlineFileText, AiOutlineQrcode } from "react-icons/ai";
import { BsTextareaT, BsReceipt } from "react-icons/bs";
import { IoCheckmarkDoneOutline, IoCamera } from "react-icons/io5";
import { BiQr } from "react-icons/bi";

const TechnicianConfirmModal = ({ requestId, onClose, onSuccess }) => {
  const dispatch = useDispatch();
  const [confirmationCode, setConfirmationCode] = useState("");
  const [notes, setNotes] = useState("");
  const [meterNumber, setMeterNumber] = useState("");
  const [billNumber, setBillNumber] = useState("");
  const [qrCode, setQrCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [codeError, setCodeError] = useState("");
  const [meterError, setMeterError] = useState("");
  const [showQrScanner, setShowQrScanner] = useState(false);
  const [selectedCamera, setSelectedCamera] = useState("");
  
  const devices = useDevices();

  const validateCode = (code) => {
    if (code && !/^\d{5}$/.test(code)) return "کد باید دقیقاً ۵ رقم عددی باشد.";
    return "";
  };

  const validateMeterNumber = (number) => {
    if (number && !/^\d{8,12}$/.test(number)) return "شماره کنتور/قبض باید بین ۸ تا ۱۲ رقم باشد.";
    return "";
  };

  const handleQrScan = (result) => {
    if (result) {
      setQrCode(result[0].rawValue);
      setShowQrScanner(false);
      showToastOnce("QR کد با موفقیت اسکن شد", "success", TOAST_IDS.SUCCESS);
    }
  };

  const handleQrError = (error) => {
    console.error("QR Scanner Error:", error);
    showToastOnce("خطا در اسکن QR کد", "error", TOAST_IDS.ERROR);
  };

  const handleSubmit = async () => {
    const codeErr = validateCode(confirmationCode);
    const meterErr = validateMeterNumber(meterNumber);
    
    setCodeError(codeErr);
    setMeterError(meterErr);
    
    if (codeErr || meterErr) return;

    setLoading(true);
    const payload = {
      RequestId: requestId,
      ConfirmationCode: parseInt(confirmationCode, 10),
      Notes: notes,
      MeterNumber: meterNumber,
      BillNumber: billNumber,
      QrCode: qrCode,
    };

    try {
      const result = await dispatch(completeRequest(payload)).unwrap();
      showToastOnce(
        result?.Message || "✅ نصب با موفقیت انجام شد",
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
            "❌ خطا در ثبت نصب";

      showToastOnce(errorMsg, "error", TOAST_IDS.ERROR);
    } finally {
      setLoading(false);
    }
  };

  if (showQrScanner) {
    return (
      <Popup
        visible
        onHiding={() => setShowQrScanner(false)}
        dragEnabled
        closeOnOutsideClick
        showTitle
        title="📱 اسکن QR کد"
        width={Math.min(450, window.innerWidth - 20)}
        height="auto"
      >
        <div className="p-4 space-y-4 font-vazir">
          {/* انتخاب دوربین */}
          {devices.length > 1 && (
            <div className="bg-gray-50 p-3 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <IoCamera className="text-lg text-blue-600" />
                <label className="font-bold text-gray-800">انتخاب دوربین</label>
              </div>
              <select
                value={selectedCamera}
                onChange={(e) => setSelectedCamera(e.target.value)}
                className="w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">دوربین پیش‌فرض</option>
                {devices.map((device, index) => (
                  <option key={device.deviceId} value={device.deviceId}>
                    {device.label || `دوربین ${index + 1}`}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* اسکنر */}
          <div className="relative bg-gray-100 rounded-lg overflow-hidden">
            <Scanner
              onScan={handleQrScan}
              onError={handleQrError}
              constraints={{
                deviceId: selectedCamera || undefined,
                facingMode: selectedCamera ? undefined : 'environment'
              }}
              styles={{
                container: {
                  width: '100%',
                  height: '280px',
                  borderRadius: '8px'
                }
              }}
            />
            
            {/* نمایش وضعیت دوربین */}
            <div className="absolute top-2 left-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-xs">
              {selectedCamera 
                ? devices.find(d => d.deviceId === selectedCamera)?.label || 'دوربین انتخابی'
                : 'دوربین پیش‌فرض'
              }
            </div>
          </div>
          
          <div className="text-sm text-gray-600 text-center">
            <BiQr className="inline text-xl ml-1" />
            QR کد را در مرکز کادر قرار دهید
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={() => setShowQrScanner(false)}
              className="flex-1 bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded shadow-md transition-all"
            >
              بستن
            </button>
            <button
              onClick={() => {
                setQrCode("");
                showToastOnce("QR کد پاک شد", "info", TOAST_IDS.SUCCESS);
              }}
              className="flex-1 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded shadow-md transition-all"
            >
              پاک کردن
            </button>
          </div>
        </div>
      </Popup>
    );
  }

  return (
    <Popup
      visible
      onHiding={onClose}
      dragEnabled
      closeOnOutsideClick
      showTitle
      title="📦 ثبت نصب سفارش"
      width={Math.min(550, window.innerWidth - 40)}
      height="auto"
    >
      <div className="p-5 space-y-5 font-vazir text-sm text-gray-700 max-h-[70vh] overflow-y-auto">
        {/* شماره سفارش */}
        <div className="bg-gray-50 p-3 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <AiOutlineNumber className="text-lg text-blue-600" />
            <label className="font-bold text-gray-800">شماره سفارش</label>
          </div>
          <input
            value={requestId}
            disabled
            className="w-full border border-gray-300 px-3 py-2 rounded bg-gray-100 text-gray-600 text-center font-mono"
          />
        </div>

        {/* شماره کنتور برق / قبض */}
        <div className="bg-blue-50 p-3 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <MdElectricBolt className="text-lg text-blue-600" />
            <label className="font-bold text-gray-800">شماره کنتور برق / قبض</label>
            <span className="text-red-500">*</span>
          </div>
          <input
            type="number"
            value={meterNumber}
            onChange={(e) => {
              setMeterNumber(e.target.value);
              setMeterError("");
            }}
            className={`w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              meterError ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="مثلاً 123456789"
          />
          {meterError && (
            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
              <span>⚠️</span>
              {meterError}
            </p>
          )}
        </div>

        {/* شماره قبض (اختیاری) */}
        <div className="bg-green-50 p-3 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <BsReceipt className="text-lg text-green-600" />
            <label className="font-bold text-gray-800">شماره قبض</label>
            <span className="text-xs text-gray-500">(اختیاری)</span>
          </div>
          <input
            type="text"
            value={billNumber}
            onChange={(e) => setBillNumber(e.target.value)}
            className="w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="شماره قبض اختیاری..."
          />
        </div>

        {/* QR کد */}
        <div className="bg-purple-50 p-3 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <AiOutlineQrcode className="text-lg text-purple-600" />
            <label className="font-bold text-gray-800">QR کد</label>
            <span className="text-xs text-gray-500">(اختیاری)</span>
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={qrCode}
              onChange={(e) => setQrCode(e.target.value)}
              className="flex-1 border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="QR کد یا دستی وارد کنید..."
            />
            <button
              onClick={() => setShowQrScanner(true)}
              className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded shadow-md transition-all flex items-center gap-2"
            >
              <IoCamera className="text-lg" />
              اسکن
            </button>
          </div>
          {qrCode && (
            <div className="mt-2 p-2 bg-white rounded border border-purple-200">
              <p className="text-xs text-gray-600 mb-1">QR کد اسکن شده:</p>
              <p className="text-sm font-mono text-gray-800 break-all">{qrCode}</p>
            </div>
          )}
        </div>

        {/* کد نصب */}
        <div className="bg-orange-50 p-3 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <MdDeliveryDining className="text-lg text-orange-600" />
            <label className="font-bold text-gray-800">کد نصب</label>
            <span className="text-red-500">*</span>
          </div>
          <input
            type="number"
            value={confirmationCode}
            onChange={(e) => {
              setConfirmationCode(e.target.value);
              setCodeError("");
            }}
            className={`w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-orange-500 ${
              codeError ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="مثلاً 12345"
          />
          {codeError && (
            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
              <span>⚠️</span>
              {codeError}
            </p>
          )}
        </div>

        {/* یادداشت */}
        <div className="bg-gray-50 p-3 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <BsTextareaT className="text-lg text-gray-600" />
            <label className="font-bold text-gray-800">یادداشت</label>
          </div>
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full border border-gray-300 px-3 py-2 rounded resize-none focus:outline-none focus:ring-2 focus:ring-gray-500"
            placeholder="یادداشت اختیاری..."
          />
        </div>

        {/* دکمه ثبت */}
        <div className="pt-2">
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 rounded-lg shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed font-bold"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                در حال ثبت...
              </>
            ) : (
              <>
                <IoCheckmarkDoneOutline className="text-lg" />
                ثبت نصب
              </>
            )}
          </button>
        </div>
      </div>
    </Popup>
  );
};

export default TechnicianConfirmModal;