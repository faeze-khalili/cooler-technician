import React, { useState, useEffect, useRef } from "react";
import Modal from "react-modal";
import { FiX } from "react-icons/fi";
import { Scanner, useDevices } from "@yudiel/react-qr-scanner";

Modal.setAppElement("#root");

const QrScannerModal = ({ isOpen, onClose, onScanSuccess }) => {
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
    navigator.vibrate?.(80);
    beep.current.play().catch(() => {});
    onScanSuccess(code);
    onClose();
  };

  const handleError = (error) => {
    setCameraError("❌ خطا در دسترسی به دوربین یا عدم پشتیبانی مرورگر.");
    console.error("خطا در اسکن:", error);
  };

  const handleDeviceChange = (e) => {
    setSelectedDeviceId(e.target.value);
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      className="bg-white max-w-md w-full mx-auto mt-20 p-4 rounded-lg shadow-lg outline-none overflow-hidden"
      overlayClassName="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-start z-50"
    >
      <div className="flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-blue-700 font-bold text-lg">اسکن QR</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-red-500">
            <FiX size={20} />
          </button>
        </div>

        {/* Device Selector */}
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

        {/* Error or Scanner */}
        <div className="text-sm text-gray-600 mb-2">
          {cameraError ? (
            <span className="text-red-500">{cameraError}</span>
          ) : (
            <span>در حال آماده‌سازی دوربین...</span>
          )}
        </div>

        <div className="w-full h-64 border border-gray-300 rounded bg-gray-50 flex items-center justify-center">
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
    </Modal>
  );
};

export default QrScannerModal;
