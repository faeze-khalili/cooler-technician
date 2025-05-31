// components/QrScannerModal.jsx
import React, { useEffect, useRef, useState } from "react";
import Modal from "react-modal";
import { Html5Qrcode } from "html5-qrcode";
import { FiX } from "react-icons/fi";

Modal.setAppElement("#root");

const QrScannerModal = ({ isOpen, onClose, onScanSuccess }) => {
  const scannerRef = useRef(null);
  const isRunning = useRef(false);
  const scannedCache = useRef([]);
  const [loading, setLoading] = useState(true);
  const [cameraError, setCameraError] = useState(null);
  const [cameras, setCameras] = useState([]);
  const [selectedCameraId, setSelectedCameraId] = useState(null);
  const [scannedCount, setScannedCount] = useState(0);

  useEffect(() => {
    if (!isOpen) return;

    const getCameras = async () => {
      try {
        const devices = await Html5Qrcode.getCameras();
        setCameras(devices);
        if (devices.length > 0) {
          setSelectedCameraId(devices[0].id);
        } else {
          setCameraError("هیچ دوربینی یافت نشد.");
        }
      } catch (err) {
        setCameraError("دسترسی به لیست دوربین‌ها ممکن نیست.");
      }
    };

    getCameras();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !selectedCameraId) return;

    const startScanner = async () => {
      try {
        const el = document.getElementById("qr-scanner-modal");
        if (el) el.innerHTML = "";

        const qr = new Html5Qrcode("qr-scanner-modal");
        scannerRef.current = qr;

        const beep = new Audio("/audio/beep.mp3");

        await qr.start(
          { deviceId: { exact: selectedCameraId } },
          {
            fps: 30,
            qrbox: { width: 250, height: 250 },
            disableFlip: true,
          },
          (decodedText) => {
            if (!scannedCache.current.includes(decodedText)) {
              scannedCache.current.push(decodedText);
              setScannedCount(scannedCache.current.length);
              onScanSuccess(decodedText);
              navigator.vibrate?.(80);
              beep.play().catch(() => {});
            }
          }
        );

        isRunning.current = true;
        setLoading(false);
      } catch (err) {
        setCameraError("❌ خطا در راه‌اندازی دوربین.");
        setLoading(false);
      }
    };

    startScanner();

    return () => {
      if (scannerRef.current && isRunning.current) {
        scannerRef.current.stop().then(() => {
          scannerRef.current.clear();
          isRunning.current = false;
        });
      }
    };
  }, [isOpen, selectedCameraId, onScanSuccess]);

  const handleClose = () => {
    scannedCache.current = [];
    setScannedCount(0);
    onClose();
  };
    const handleCameraChange = (e) => {
    setSelectedCameraId(e.target.value);
    if (scannerRef.current && isRunning.current) {
      scannerRef.current.stop().then(() => {
        scannerRef.current.clear();
        isRunning.current = false;
        setLoading(true);
      });
    }
    }
    useEffect(() => {
    if (isOpen && selectedCameraId) {
      const startScanner = async () => {
        try {
          if (scannerRef.current && isRunning.current) {
            await scannerRef.current.stop();
            scannerRef.current.clear();
          }
          setLoading(true);
          const qr = new Html5Qrcode("qr-scanner-modal");
          scannerRef.current = qr;

          await qr.start(
            { deviceId: { exact: selectedCameraId } },
            {
              fps: 30,
              qrbox: { width: 250, height: 250 },
              disableFlip: true,
            },
            (decodedText) => {
              if (!scannedCache.current.includes(decodedText)) {
                scannedCache.current.push(decodedText);
                setScannedCount(scannedCache.current.length);
                onScanSuccess(decodedText);
                navigator.vibrate?.(80);
              }
            }
          );

          isRunning.current = true;
          setLoading(false);
        } catch (err) {
          setCameraError("❌ خطا در راه‌اندازی دوربین.");
          setLoading(false);
        }
      };

      startScanner();
    }
    }, [isOpen, selectedCameraId, onScanSuccess]);

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      className="bg-white max-w-md w-full mx-auto mt-20 p-4 rounded-lg shadow-lg outline-none"
      overlayClassName="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-start z-50"
    >
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-blue-700 font-bold text-lg">اسکن QR</h2>
        <button onClick={onClose} className="text-gray-500 hover:text-red-500">
          <FiX size={20} />
        </button>
      </div>
      <div className="mb-3">
  <label className="text-sm font-medium text-gray-600">انتخاب دوربین:</label>
  <select
    className="mt-1 w-full border rounded px-2 py-1 text-sm"
    value={selectedCameraId || ""}
    onChange={(e) => setSelectedCameraId(e.target.value)}
  >
    {cameras.map((cam) => (
      <option key={cam.id} value={cam.id}>
        {cam.label || `دوربین ${cam.id}`}
      </option>
    ))}
  </select>
</div>

<div className="text-sm text-gray-600 mb-2">
  🔄 کدهای اسکن‌شده تا این لحظه:{" "}
  <span className="text-blue-600 font-semibold">{scannedCount}</span>
</div>
        <div className="text-sm text-gray-600 mb-2">
            {cameraError ? (
            <span className="text-red-500">{cameraError}</span>
            ) : (
            <span>دوربین در حال آماده‌سازی...</span>
            )}
        </div>

      <div className="w-full h-64 border border-gray-300 rounded bg-gray-50 flex items-center justify-center">
        {cameraError ? (
          <p className="text-red-500">{cameraError}</p>
        ) : loading ? (
          <p className="text-gray-400 animate-pulse">در حال بارگذاری دوربین...</p>
        ) : (
          <div id="qr-scanner-modal" className="w-full h-full" />
        )}
      </div>
    </Modal>
  );
};

export default QrScannerModal;
