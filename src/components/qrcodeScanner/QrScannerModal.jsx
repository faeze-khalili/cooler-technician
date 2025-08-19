import React, { useState, useRef, useEffect } from "react";
import Modal from "react-modal";
import { FiX } from "react-icons/fi";
import { Scanner, useDevices } from "@yudiel/react-qr-scanner";
import { Capacitor } from "@capacitor/core";

Modal.setAppElement("#root");

const QrScannerModal = ({ isOpen, onClose, onScanSuccess }) => {
  const [scannedCodes, setScannedCodes] = useState([]);
  const [cameraError, setCameraError] = useState(null);
  const [selectedDeviceId, setSelectedDeviceId] = useState(undefined);
  const beep = useRef(new Audio("/audio/beep.mp3"));
  const devices = useDevices();

  useEffect(() => {
    if (devices.length > 0 && !selectedDeviceId) {
      setSelectedDeviceId(devices[0].deviceId);
    }
  }, [devices]);

  const handleScan = (codes) => {
    if (codes.length === 0) return;

    const code = codes[0].rawValue;
    setScannedCodes((prev) => {
      if (!prev.includes(code)) {
        navigator.vibrate?.(80);
        beep.current.play().catch(() => {});
        return [...prev, code];
      }
      return prev;
    });
  };

  const handleError = (error) => {
    setCameraError("❌ خطا در دسترسی به دوربین یا عدم پشتیبانی مرورگر.");
    console.error("خطا در اسکن:", error);
  };

  const handleClose = () => {
    setScannedCodes([]);
    setCameraError(null);
    onClose();
  };

  const handleDeviceChange = (e) => {
    setSelectedDeviceId(e.target.value);
  };

  const handleConfirm = () => {
    onScanSuccess(scannedCodes);
    handleClose();
  };

  // 📱 حالت موبایل (Capacitor)
  const handleMobileScan = async () => {
    try {
      // 📌 lazy import → فقط وقتی روی موبایل واقعی هستیم
      const { Camera } = await import("@capacitor/camera");
      const result = await Camera.getPhoto({
        resultType: "base64",
        quality: 70,
      });

      if (result?.base64String) {
        // اینجا باید base64 به سرور بفرستی و QR رو decode کنی
        setScannedCodes([result.base64String]);
      }
    } catch (err) {
      console.error("Camera error:", err);
      setCameraError("❌ خطا در اسکن QR روی موبایل");
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={handleClose}
      className="bg-white max-w-md w-full mx-auto mt-20 p-4 rounded-lg shadow-lg outline-none overflow-hidden"
      overlayClassName="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-start z-50"
    >
      <div className="flex flex-col max-h-[70vh] overflow-hidden">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-blue-700 font-bold text-lg">اسکن QR</h2>
          <button onClick={handleClose} className="text-gray-500 hover:text-red-500">
            <FiX size={20} />
          </button>
        </div>

        {/* 🌐 وب → از react-qr-scanner استفاده کن */}
        {!Capacitor.isNativePlatform() && (
          <div className="flex-1 overflow-y-auto pr-1">
            <div className="mb-3">
              <label className="text-sm font-medium text-gray-600">انتخاب دوربین:</label>
              <select
                className="mt-1 w-full border rounded px-2 py-1 text-sm"
                value={selectedDeviceId || ""}
                onChange={handleDeviceChange}
              >
                {devices.map((device) => (
                  <option key={device.deviceId} value={device.deviceId}>
                    {device.label || `دوربین ${device.deviceId}`}
                  </option>
                ))}
              </select>
            </div>

            <div className="text-sm text-gray-600 mb-2">
              🔄 تعداد اسکن موفق:{" "}
              <span className="text-blue-600 font-semibold">{scannedCodes.length}</span>
            </div>

            <div className="w-full h-64 border border-gray-300 rounded bg-gray-50 flex items-center justify-center mb-3">
              {cameraError ? (
                <p className="text-red-500">{cameraError}</p>
              ) : (
                <Scanner
                  onScan={handleScan}
                  onError={handleError}
                  constraints={{ deviceId: selectedDeviceId }}
                  style={{ width: "100%", height: "100%" }}
                />
              )}
            </div>
          </div>
        )}

        {/* 📱 موبایل → از Camera API استفاده کن */}
        {Capacitor.isNativePlatform() && (
          <div className="flex flex-col items-center">
            <button
              onClick={handleMobileScan}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
            >
              باز کردن دوربین موبایل
            </button>
            <div className="mt-3 text-sm text-gray-600">
              {scannedCodes.length > 0 ? (
                <span className="text-blue-600">✅ اسکن انجام شد</span>
              ) : (
                <span>برای اسکن QR روی دکمه بالا بزن</span>
              )}
            </div>
          </div>
        )}

        <div className="mt-3">
          <button
            onClick={handleConfirm}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full"
          >
            تأیید و ارسال
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default QrScannerModal;
