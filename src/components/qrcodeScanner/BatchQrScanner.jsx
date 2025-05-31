// import React, { useEffect, useRef, useState } from "react";
// import { Html5Qrcode } from "html5-qrcode";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   addQrCode,
//   resetQrCodes,
//   assignSerialNumbers,
// } from "../../redux/courier/qrScannerSlice";
// import { FiSend, FiXCircle } from "react-icons/fi";

// const MAX_SCANS = 50;

// const BatchQrScanner = ({ coolerId }) => {
//   const dispatch = useDispatch();
//   const { qrCodes, assignStatus, assignError } = useSelector(
//     (state) => state.qrScanner || {}
//   );

//   const scannerRef = useRef(null);
//   const isScannerRunning = useRef(false);
//   const hasInitialized = useRef(false); // جلوگیری از اجرای مجدد
//   const [isLoading, setIsLoading] = useState(true);
//   const [cameraError, setCameraError] = useState(null);

//   useEffect(() => {
//     if (hasInitialized.current) return; // جلوگیری از اجرای مجدد
//     hasInitialized.current = true;

//     let html5QrCodeInstance;

//     const initScanner = async () => {
//       try {
//         const el = document.getElementById("qr-scanner");
//         if (el) {
//           el.innerHTML = ""; // پاک‌سازی محتوای قبلی
//         }

//         html5QrCodeInstance = new Html5Qrcode("qr-scanner", {
//           verbose: false,
//         });
//         scannerRef.current = html5QrCodeInstance;

//         await html5QrCodeInstance.start(
//           { facingMode: "environment" },
//           {
//             fps: 10,
//             qrbox: (viewfinderWidth, viewfinderHeight) => {
//               const minEdge = Math.min(viewfinderWidth, viewfinderHeight);
//               return { width: minEdge * 0.6, height: minEdge * 0.6 };
//             },
//           },
//           (decodedText) => {
//             if (!qrCodes.includes(decodedText)) {
//               dispatch(addQrCode(decodedText));
//               navigator.vibrate?.(100);
//             }
//           }
//         );

//         isScannerRunning.current = true;
//         setIsLoading(false);
//       } catch (err) {
//         console.error("⛔ Scanner error:", err);
//         setCameraError("🚫 دسترسی به دوربین ممکن نیست.");
//         setIsLoading(false);
//       }
//     };

//     initScanner();

//     return () => {
//       if (html5QrCodeInstance && isScannerRunning.current) {
//         html5QrCodeInstance.stop().then(() => {
//           html5QrCodeInstance.clear();
//           isScannerRunning.current = false;
//         });
//       }
//     };
//   }, []);

//   useEffect(() => {
//     if (qrCodes.length === MAX_SCANS) {
//       handleSend();
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [qrCodes]);

//   const handleSend = async () => {
//     if (scannerRef.current && isScannerRunning.current) {
//       try {
//         await scannerRef.current.stop();
//         await scannerRef.current.clear();
//         isScannerRunning.current = false;
//       } catch (e) {
//         console.warn("⛔ خطا در توقف اسکنر:", e.message);
//       }
//     }

//     dispatch(assignSerialNumbers({ coolerId, serialNumbers: qrCodes }));
//   };

//   const handleReset = () => {
//     dispatch(resetQrCodes());
//   };

//   return (
//     <div className="w-full max-w-md mx-auto bg-white shadow-md rounded-lg p-6 space-y-6">
//       <h2 className="text-lg font-bold text-blue-900 text-center">
//         📦 اسکن QR برای کولر #{coolerId}
//       </h2>

//       <div className="w-full h-64 border-2 border-dashed border-gray-300 rounded-md bg-gray-50 flex items-center justify-center">
//         {isLoading && !cameraError && (
//           <span className="text-gray-400 animate-pulse">
//             در حال راه‌اندازی دوربین...
//           </span>
//         )}
//         {cameraError && <span className="text-red-500">{cameraError}</span>}
//         <div id="qr-scanner" className="w-full h-full" />
//       </div>

//       <div className="text-center text-sm text-gray-600">
//         تعداد اسکن‌شده:{" "}
//         <span className="text-blue-600 font-semibold">{qrCodes.length}</span> /{" "}
//         {MAX_SCANS}
//       </div>

//       {qrCodes.length > 0 && (
//         <div className="bg-gray-50 border text-xs text-gray-600 p-2 rounded max-h-32 overflow-y-auto">
//           {qrCodes.map((code, i) => (
//             <div key={i} className="truncate">
//               {i + 1}. {code}
//             </div>
//           ))}
//         </div>
//       )}

//       <div className="flex justify-between">
//         <button
//           onClick={handleReset}
//           className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded"
//         >
//           <FiXCircle className="text-lg" /> پاک‌سازی
//         </button>
//         <button
//           onClick={handleSend}
//           disabled={qrCodes.length === 0 || assignStatus === "loading"}
//           className="flex items-center gap-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded disabled:opacity-40"
//         >
//           <FiSend className="text-lg" /> ارسال
//         </button>
//       </div>

//       {assignStatus === "loading" && (
//         <p className="text-blue-500 text-center text-sm animate-pulse">
//           ⏳ در حال ارسال...
//         </p>
//       )}
//       {assignStatus === "succeeded" && (
//         <p className="text-green-600 text-center text-sm">
//           ✅ سریال‌نامبرها با موفقیت اختصاص داده شدند.
//         </p>
//       )}
//       {assignStatus === "failed" && (
//         <p className="text-red-500 text-center text-sm">
//           ❌ خطا: {assignError}
//         </p>
//       )}
//     </div>
//   );
// };

// export default BatchQrScanner;
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addQrCode,
  resetQrCodes,
  assignSerialNumbers,
} from "../../redux/courier/qrScannerSlice";
import { FiSend, FiXCircle, FiCamera } from "react-icons/fi";
import QrScannerModal from "./QrScannerModal";

const MAX_SCANS = 50;

const BatchQrScanner = ({ coolerId }) => {
  const dispatch = useDispatch();
  const { qrCodes, assignStatus, assignError } = useSelector(
    (state) => state.qrScanner || {}
  );

  const [showScanner, setShowScanner] = useState(false);

  const handleScan = (code) => {
    if (!qrCodes.includes(code) && qrCodes.length < MAX_SCANS) {
      dispatch(addQrCode(code));
    }
  };

  const handleSend = () => {
    dispatch(assignSerialNumbers({ coolerId, serialNumbers: qrCodes }));
    setShowScanner(false);
  };

  const handleReset = () => {
    dispatch(resetQrCodes());
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white shadow-md rounded-lg p-6 space-y-6">
      <h2 className="text-lg font-bold text-blue-900 text-center">
        📦 اسکن QR برای کولر #{coolerId}
      </h2>

      <button
        onClick={() => setShowScanner(true)}
        className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded shadow"
      >
        <FiCamera /> باز کردن دوربین
      </button>

      <div className="text-center text-sm text-gray-600">
        تعداد اسکن‌شده:{" "}
        <span className="text-blue-600 font-semibold">{qrCodes.length}</span> /{" "}
        {MAX_SCANS}
      </div>

      {qrCodes.length > 0 && (
        <div className="bg-gray-50 border text-xs text-gray-600 p-2 rounded max-h-32 overflow-y-auto">
          {qrCodes.map((code, i) => (
            <div key={i} className="truncate">
              {i + 1}. {code}
            </div>
          ))}
        </div>
      )}

      <div className="flex justify-between">
        <button
          onClick={handleReset}
          className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded"
        >
          <FiXCircle className="text-lg" /> پاک‌سازی
        </button>
        <button
          onClick={handleSend}
          disabled={qrCodes.length === 0 || assignStatus === "loading"}
          className="flex items-center gap-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded disabled:opacity-40"
        >
          <FiSend className="text-lg" /> ارسال
        </button>
      </div>

      {assignStatus === "loading" && (
        <p className="text-blue-500 text-center text-sm animate-pulse">
          ⏳ در حال ارسال...
        </p>
      )}
      {assignStatus === "succeeded" && (
        <p className="text-green-600 text-center text-sm">
          ✅ سریال‌نامبرها با موفقیت اختصاص داده شدند.
        </p>
      )}
      {assignStatus === "failed" && (
        <p className="text-red-500 text-center text-sm">
          ❌ خطا: {assignError}
        </p>
      )}

      {/* 🔍 Modal scanner */}
      <QrScannerModal
        isOpen={showScanner}
        onClose={() => setShowScanner(false)}
        onScanSuccess={handleScan}
      />
    </div>
  );
};

export default BatchQrScanner;
