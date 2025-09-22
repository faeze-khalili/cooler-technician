
// import React, { useState, useEffect, useRef } from "react";
// import { Capacitor } from '@capacitor/core';
// import { BarcodeScanner } from '@capacitor-mlkit/barcode-scanning';

// const QrScannerModal = ({ isOpen, onClose, onScanSuccess }) => {
//   const [isScanning, setIsScanning] = useState(false);
//   const [cameraError, setCameraError] = useState(null);
//   const [isNativeApp, setIsNativeApp] = useState(false);
//   const [permissionGranted, setPermissionGranted] = useState(false);

//   const beep = useRef(null);
//   const videoRef = useRef(null);
//   const canvasRef = useRef(null);
//   const scannerRef = useRef(null);

//   useEffect(() => {
//     setIsNativeApp(Capacitor.isNativePlatform());
//     if (!isNativeApp) {
//       beep.current = new Audio("/audio/beep.mp3");
//     }
//   }, []);

//   useEffect(() => {
//     if (isOpen && isNativeApp) {
//       startNativeScanning();
//     } else if (isOpen && !isNativeApp) {
//       initWebScanner();
//     }
//     return () => {
//       cleanup();
//     };
//   }, [isOpen, isNativeApp]);

//   // === Permissions ===
//   const checkAndRequestPermissions = async () => {
//     const status = await BarcodeScanner.checkPermissions();
//     if (status.camera !== 'granted') {
//       const req = await BarcodeScanner.requestPermissions();
//       if (req.camera !== 'granted') {
//         setCameraError("❌ دسترسی به دوربین داده نشد");
//         return false;
//       }
//     }
//     setPermissionGranted(true);
//     return true;
//   };

//   // === Native Scan ===
//   const startNativeScanning = async () => {
//     const granted = await checkAndRequestPermissions();
//     if (!granted) return;

//     try {
//       setIsScanning(true);
//       const { barcodes } = await BarcodeScanner.scan();

//       if (barcodes.length > 0) {
//         const qrContent = barcodes[0].displayValue;

//         if (Capacitor.isNativePlatform()) {
//           try {
//             const { Haptics, ImpactStyle } = await import('@capacitor/haptics');
//             await Haptics.impact({ style: ImpactStyle.Light });
//           } catch {}
//         }

//         onScanSuccess(qrContent);
//         onClose();
//       }
//     } catch (err) {
//       console.error("❌ خطا در اسکن:", err);
//       setCameraError("خطا در اسکن QR");
//     } finally {
//       setIsScanning(false);
//     }
//   };

//   const stopNativeScanning = async () => {
//     setIsScanning(false);
//   };

//   // === Web Scanner ===
//   const initWebScanner = async () => {
//     try {
//       const deviceList = await navigator.mediaDevices.enumerateDevices();
//       const videoDevices = deviceList.filter(device => device.kind === 'videoinput');
//       if (videoDevices.length === 0) {
//         setCameraError("❌ دوربین یافت نشد");
//         return;
//       }
//       setPermissionGranted(true);
//     } catch (error) {
//       console.error('خطا در دسترسی به دوربین:', error);
//       setCameraError("❌ خطا در دسترسی به دوربین");
//     }
//   };

//   const startWebScanning = async () => {
//     try {
//       const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
//       if (videoRef.current) {
//         videoRef.current.srcObject = stream;
//         videoRef.current.play();
//         setIsScanning(true);
//       }
//     } catch (err) {
//       console.error("❌ خطا در وب اسکن:", err);
//       setCameraError("خطا در دسترسی به دوربین");
//     }
//   };

//   const stopWebScanning = () => {
//     if (videoRef.current?.srcObject) {
//       const tracks = videoRef.current.srcObject.getTracks();
//       tracks.forEach(track => track.stop());
//     }
//     setIsScanning(false);
//   };

//   const cleanup = async () => {
//     if (isNativeApp) stopNativeScanning();
//     else stopWebScanning();
//     setCameraError(null);
//     setPermissionGranted(false);
//   };

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
//       <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6">
//         <h2 className="text-xl font-bold mb-4">اسکن QR کد</h2>

//         {cameraError && <p className="text-red-600">{cameraError}</p>}

//         {!cameraError && !permissionGranted && (
//           <p className="text-yellow-600">🔒 در حال درخواست دسترسی به دوربین...</p>
//         )}

//         {isScanning && (
//           <p className="text-green-600">📷 در حال اسکن... کد را جلوی دوربین بگیر</p>
//         )}

//         {!isNativeApp && (
//           <video ref={videoRef} className="w-full rounded-lg mt-4" muted playsInline />
//         )}

//         <div className="flex gap-2 mt-4">
//           {!isScanning ? (
//             <button
//               onClick={isNativeApp ? startNativeScanning : startWebScanning}
//               className="flex-1 bg-green-600 text-white py-2 rounded-lg"
//             >
//               شروع اسکن
//             </button>
//           ) : (
//             <button
//               onClick={isNativeApp ? stopNativeScanning : stopWebScanning}
//               className="flex-1 bg-red-600 text-white py-2 rounded-lg"
//             >
//               توقف اسکن
//             </button>
//           )}
//           <button onClick={onClose} className="flex-1 bg-gray-400 text-white py-2 rounded-lg">
//             بستن
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default QrScannerModal;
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
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-red-500"
          >
            <FiX size={20} />
          </button>
        </div>

        {/* Device Selector */}
        <div className="mb-3">
          <label className="text-sm font-medium text-gray-600">
            انتخاب دوربین:
          </label>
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
              constraints={
                selectedDeviceId
                  ? { deviceId: selectedDeviceId }
                  : { facingMode: { ideal: "environment" } }
              }
              style={{ width: "100%", height: "100%" }}
            />
          )}
        </div>
      </div>
    </Modal>
  );
};

export default QrScannerModal;