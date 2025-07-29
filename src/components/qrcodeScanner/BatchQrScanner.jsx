import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addQrCode,
  resetQrCodes,
  assignSerialNumbers,
  removeQrCode,
} from "../../redux/courier/qrScannerSlice";
import {
  FiSend,
  FiXCircle,
  FiCamera,
  FiPlusCircle,
  FiHelpCircle,
  FiTrash2,
} from "react-icons/fi";
import QrScannerModal from "./QrScannerModal";
import ScanGuideModal from "./ScanGuideModal";

const MAX_SCANS = 50;

const normalize = (code) => code.trim().toLowerCase();

const BatchQrScanner = () => {
  const dispatch = useDispatch();
  const {
    assignments = [],
    assignStatus,
    assignError,
    assignMessage,
    assignCount,
  } = useSelector((state) => state.qrScanner || {});

  const [manualCode, setManualCode] = useState("");
  const [showScanner, setShowScanner] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);

  const handleScan = (codesArray) => {
    if (!Array.isArray(codesArray)) return;
    const existing = assignments.map(normalize);
    codesArray.forEach((code) => {
      const normalized = normalize(code);
      if (!existing.includes(normalized) && assignments.length < MAX_SCANS) {
        dispatch(addQrCode({ code }));
      }
    });
  };

  const handleManualAdd = () => {
    const trimmed = manualCode.trim();
    const normalized = normalize(trimmed);
    if (
      trimmed &&
      !assignments.map(normalize).includes(normalized) &&
      assignments.length < MAX_SCANS
    ) {
      dispatch(addQrCode({ code: trimmed }));
      setManualCode("");
    }
  };

  const handleSend = () => {
    if (assignments.length === 0) return;
    dispatch(assignSerialNumbers({ serialNumbers: assignments }));
    setShowScanner(false);
  };

  const handleReset = () => {
    dispatch(resetQrCodes());
  };

  const handleRemoveSingle = (index) => {
    dispatch(removeQrCode(index));
  };

  return (
    <div className="max-w-xl mx-auto bg-white shadow-md rounded-lg p-6 space-y-6">
      <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
        <FiCamera /> اسکن QRCode
      </h1>

      <button
        onClick={() => setShowHelpModal(true)}
        className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800"
      >
        <FiHelpCircle /> راهنمای اسکن
      </button>

      <button
        onClick={() => setShowScanner(true)}
        className="flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded w-full"
      >
        <FiCamera /> باز کردن دوربین
      </button>

      <div className="flex gap-2 items-center">
        <input
          type="text"
          value={manualCode}
          onChange={(e) => setManualCode(e.target.value)}
          placeholder="کد QR را وارد کنید..."
          className="flex-grow px-3 py-2 border rounded text-sm"
        />
        <button
          onClick={handleManualAdd}
          className="bg-green-500 hover:bg-green-600 text-white p-2 rounded"
          title="افزودن دستی"
        >
          <FiPlusCircle />
        </button>
      </div>

      <p className="text-sm text-gray-700 font-semibold">
        📊 تعداد اسکن‌شده:{" "}
        <span className="text-blue-600">{assignments.length}</span> /{" "}
        {MAX_SCANS}
      </p>

      {/* لیست با قابلیت حذف تکی */}
      <div className="max-h-44 overflow-y-auto border rounded p-2 space-y-1 text-sm bg-gray-50">
        {assignments.length === 0 ? (
          <p className="text-gray-400 text-center">هنوز کدی اضافه نشده است.</p>
        ) : (
          assignments.map((code, idx) => (
            <div
              key={idx}
              className="flex justify-between items-center bg-white rounded px-3 py-1 hover:bg-blue-50 transition"
            >
              <span className="truncate flex-1">
                {idx + 1}. {code}
              </span>
              <button
                onClick={() => handleRemoveSingle(idx)}
                className="text-red-500 hover:text-red-700 p-1"
                title="حذف"
              >
                <FiTrash2 />
              </button>
            </div>
          ))
        )}
      </div>

      {/* دکمه‌ها */}
      <div className="flex justify-between items-center gap-4">
        <button
          onClick={handleReset}
          className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded"
        >
          <FiXCircle /> پاک‌سازی همه
        </button>
        <button
          onClick={handleSend}
          disabled={assignments.length === 0 || assignStatus === "loading"}
          className="flex items-center gap-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded disabled:opacity-40"
        >
          <FiSend /> ارسال
        </button>
      </div>

      {/* وضعیت ارسال */}
      {assignStatus === "loading" && (
        <p className="text-center text-blue-600 animate-pulse">
          ⏳ در حال ارسال...
        </p>
      )}
      {assignStatus === "succeeded" && (
        <p className="text-center text-green-600">
          ✅ {assignCount} سفارش با موفقیت تخصیص داده شد.
          <br />
          📩 پیام سرور: {assignMessage}
        </p>
      )}

      {assignStatus === "failed" && (
        <p className="text-center text-red-600">❌ خطا: {assignError}</p>
      )}

      {/* مودال‌ها */}
      <QrScannerModal
        isOpen={showScanner}
        onClose={() => setShowScanner(false)}
        onScanSuccess={handleScan}
      />
      <ScanGuideModal
        isOpen={showHelpModal}
        onClose={() => setShowHelpModal(false)}
      />
    </div>
  );
};

export default BatchQrScanner;
