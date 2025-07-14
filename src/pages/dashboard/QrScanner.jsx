import React, { useState, useRef, useEffect } from "react";
import Modal from "react-modal";
import { FiX } from "react-icons/fi";
import { Scanner, useDevices } from "@yudiel/react-qr-scanner";

Modal.setAppElement("#root");

const QrScanner = ({ isOpen, onClose, onScanSuccess }) => {
  const [cameraError, setCameraError] = useState(null);
  const [selectedDeviceId, setSelectedDeviceId] = useState(undefined);
  const [showScanner, setShowScanner] = useState(false);
  const beep = useRef(new Audio("/audio/beep.mp3"));
  const devices = useDevices();
  useEffect(() => {
  console.log("QrScanner mounted, isOpen:", isOpen);
}, [isOpen]);

  useEffect(() => {
    if (devices && devices.length > 0 && !selectedDeviceId) {
      // انتخاب دوربین پشتی (environment) اگر موجود باشد
      const backCamera = devices.find(device => 
        device.label && (
          device.label.toLowerCase().includes('back') || 
          device.label.toLowerCase().includes('environment') ||
          device.label.toLowerCase().includes('rear')
        )
      );
      setSelectedDeviceId(backCamera ? backCamera.deviceId : devices[0].deviceId);
    }
  }, [devices, selectedDeviceId]);

  const handleScan = (detectedCodes) => {
    console.log("🔍 Detected codes:", detectedCodes);
    
    if (!detectedCodes || detectedCodes.length === 0) return;

    const scannedText = detectedCodes[0].rawValue;
    console.log("📱 Scanned text:", scannedText);
    
    if (scannedText) {
      // ویبریشن
      if (navigator.vibrate) {
        navigator.vibrate(200);
      }
      
      // صدای بیپ
      beep.current.play().catch(() => console.log("Could not play beep sound"));
      
      // ارسال نتیجه
      onScanSuccess(scannedText);
      handleClose();
    }
  };


  const handleError = (error) => {
    console.error("❌ Scanner Error:", error);
    setCameraError("خطا در دسترسی به دوربین. لطفاً مجوز دوربین را بررسی کنید.");
  };

  const handleClose = () => {
    setCameraError(null);
    onClose();
  };

  const retryCamera = () => {
    setCameraError(null);
    // اگر نیاز به reload باشد
    // window.location.reload();
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={handleClose}
      className="bg-white max-w-md w-full mx-auto mt-20 p-4 rounded-lg shadow-lg outline-none overflow-hidden"
      overlayClassName="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-start z-50"
    >
      <div className="flex flex-col max-h-[75vh] overflow-hidden">

        {/* Header */}
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-blue-700 font-bold text-lg">اسکن QR</h2>
          <button onClick={handleClose} className="text-gray-500 hover:text-red-500">
            <FiX size={20} />
          </button>
        </div>

        {/* Camera Selector */}
        {devices && devices.length > 1 && (
          <div className="mb-3">
            <label className="text-sm font-medium text-gray-600">انتخاب دوربین:</label>
            <select
              className="mt-1 w-full border rounded px-2 py-1 text-sm"
              value={selectedDeviceId || ""}
              onChange={(e) => setSelectedDeviceId(e.target.value)}
            >
              {devices.map((device) => (
                <option key={device.deviceId} value={device.deviceId}>
                  {device.label || `دوربین ${device.deviceId.slice(-4)}`}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Status or Errors */}
        <div className="text-sm text-gray-600 mb-2">
          {cameraError ? (
            <span className="text-red-500">{cameraError}</span>
          ) : (
            <span>دوربین آماده اسکن است</span>
          )}
        </div>

        {/* QR Scanner */}
        <div className="w-full h-64 border border-gray-300 rounded bg-gray-50 flex items-center justify-center mb-3 overflow-hidden">
          {cameraError ? (
            <div className="text-center">
              <p className="text-red-500 mb-2">{cameraError}</p>
              <button 
                onClick={retryCamera}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                تلاش مجدد
              </button>
            </div>
          ) : (
            <Scanner
              onScan={handleScan}
              onError={handleError}
              constraints={{
                deviceId: selectedDeviceId ? { exact: selectedDeviceId } : undefined,
                facingMode: selectedDeviceId ? undefined : "environment"
              }}
              formats={['qr_code']}
              scanDelay={300}
              allowMultiple={false}
              paused={false}
              styles={{
                container: { width: "100%", height: "100%" },
                video: { width: "100%", height: "100%", objectFit: "cover" }
              }}
            />
          )}
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-400">
          QR کد را در مرکز دوربین نگه دارید تا شناسایی شود.
        </p>
      </div>
    </Modal>
  );
};

export default QrScanner;
