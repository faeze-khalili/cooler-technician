// import React, { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   addQrCode,
//   resetQrCodes,
//   assignSerialNumbers,
// } from "../../redux/courier/qrScannerSlice";
// import {
//   FiSend,
//   FiXCircle,
//   FiCamera,
//   FiPlusCircle,
//   FiHelpCircle,
// } from "react-icons/fi";
// import { BiQrScan } from "react-icons/bi";
// import QrScannerModal from "./QrScannerModal";
// import useCoolerData from "../../hooks/useCoolerData";
// import ScanGuideModal from "./ScanGuideModal";

// const MAX_SCANS = 50;

// const BatchQrScanner = () => {
//   const dispatch = useDispatch();
//   const { assignments, assignStatus, assignError } = useSelector(
//     (state) => state.qrScanner || {}
//   );

//   const { data: coolers, loading, error } = useCoolerData();
//   const [selectedCoolerId, setSelectedCoolerId] = useState("");
//   const [showScanner, setShowScanner] = useState(false);
//   const [manualCode, setManualCode] = useState("");
//   const [showHelpModal, setShowHelpModal] = useState(false);

//   const normalize = (code) => code.trim().toLowerCase();

//   const handleScan = (codesArray) => {
//     if (!Array.isArray(codesArray)) return;

//     const existing = (assignments[selectedCoolerId] || []).map(normalize);

//     codesArray.forEach((code) => {
//       const normalized = normalize(code);
//       if (
//         !existing.includes(normalized) &&
//         (assignments[selectedCoolerId]?.length || 0) < MAX_SCANS
//       ) {
//         dispatch(addQrCode({ coolerId: selectedCoolerId, code }));
//       }
//     });

//     // برای اطمینان از به‌روز شدن UI:
//     setSelectedCoolerId((prev) => prev);
//   };

//   const handleManualAdd = () => {
//     const trimmed = manualCode.trim();
//     const normalized = normalize(trimmed);
//     const existing = (assignments[selectedCoolerId] || []).map(normalize);

//     if (
//       trimmed &&
//       !existing.includes(normalized) &&
//       (assignments[selectedCoolerId]?.length || 0) < MAX_SCANS
//     ) {
//       dispatch(addQrCode({ coolerId: selectedCoolerId, code: trimmed }));
//       setManualCode("");
//     }
//   };

//   const handleSend = () => {
//     const assignmentsArray = Object.entries(assignments).map(
//       ([coolerId, serialNumbers]) => ({
//         coolerId: parseInt(coolerId),
//         serialNumbers,
//       })
//     );

//     if (assignmentsArray.length === 0) return;

//     dispatch(assignSerialNumbers({ Assignments: assignmentsArray }));
//     setShowScanner(false);
//   };

//   const handleReset = () => {
//     dispatch(resetQrCodes());
//   };

//   const scannedCount = assignments[selectedCoolerId]?.length || 0;

//   return (
//     <div className="max-w-7xl min-w-fit mx-auto bg-white shadow-md rounded-lg p-6 space-y-6">
//        <h1 className="text-xl sm:text-2xl font-bold text-gray-800 flex items-center gap-2">
//             <BiQrScan className="text-secondary" />
//           اسکن  QRCode
//        </h1>
//       <div className="flex justify-end">
//         <button
//           onClick={() => setShowHelpModal(true)}
//           className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800"
//         >
//           <FiHelpCircle /> راهنمای اسکن کالا
//         </button>
//       </div>
     

//       {/* 🧊 دراپ‌داون انتخاب کولر */}
//       {loading && (
//         <p className="text-sm text-gray-500">
//           ⏳ در حال بارگذاری لیست کولرها...
//         </p>
//       )}
//       {error && <p className="text-sm text-red-600">❌ {error}</p>}
//       {coolers && (
//         <select
//           className="w-full border rounded px-3 py-2 text-sm"
//           value={selectedCoolerId}
//           onChange={(e) => setSelectedCoolerId(parseInt(e.target.value))}
//         >
//           <option value="" disabled>
//             --- انتخاب کولر ---
//           </option>
//           {coolers.map((cooler) => (
//             <option key={cooler.Id} value={cooler.Id}>
//               {cooler.Title}
//             </option>
//           ))}
//         </select>
//       )}

//       {/* 🎥 دکمه باز کردن اسکنر */}
//       <button
//         onClick={() => setShowScanner(true)}
//         className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded shadow w-full justify-center disabled:opacity-50"
//         disabled={!selectedCoolerId}
//       >
//         <FiCamera /> باز کردن دوربین
//       </button>

//       {/* ⌨️ ورودی دستی */}
//       <div className="flex gap-2 items-center">
//         <input
//           type="text"
//           value={manualCode}
//           onChange={(e) => setManualCode(e.target.value)}
//           placeholder="کد QR را وارد کنید..."
//           className="flex-grow px-3 py-2 border rounded text-sm"
//           disabled={!selectedCoolerId}
//         />
//         <button
//           onClick={handleManualAdd}
//           className="bg-green-500 hover:bg-green-600 text-white p-2 rounded"
//           title="افزودن دستی"
//           disabled={!selectedCoolerId}
//         >
//           <FiPlusCircle />
//         </button>
//       </div>

//       <div className="text-sm text-gray-700 space-y-1">
//         <p className="font-bold text-blue-900">
//           📊 تعداد اسکن‌شده برای کولرها:
//         </p>
//         {Object.entries(assignments).map(([cid, codes]) => {
//           const cooler = coolers?.find((c) => c.Id === parseInt(cid));
//           const title = cooler?.Title || `کولر ${cid}`;
//           return (
//             <p key={cid}>
//               • {title}:{" "}
//               <span className="text-blue-600 font-semibold">
//                 {codes.length}
//               </span>
//             </p>
//           );
//         })}
//       </div>

//       {/* 🧾 لیست کدهای اسکن‌شده */}
//       {Object.entries(assignments).map(([cid, codes]) => {
//         const cooler = coolers?.find((c) => c.Id === parseInt(cid));
//         const title = cooler?.Title || `کولر ${cid}`;
//         return (
//           <div
//             key={cid}
//             className="bg-gray-50 border text-xs text-gray-800 p-3 rounded mb-4"
//           >
//             <h4 className="font-bold text-blue-800 mb-2">
//               🧊 {title} ({codes.length} عدد)
//             </h4>
//             {/* <div className="max-h-32 overflow-y-auto space-y-1">
//               {codes.map((code, i) => (
//                 <div
//                   key={i}
//                   className={`truncate transition-all duration-300 ${
//                     i === codes.length - 1 ? "bg-green-50 font-bold" : ""
//                   }`}
//                 >
//                   {i + 1}. {code}
//                 </div>
//               ))}
//             </div> */}
//             <div className="max-h-32 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-1 text-[13px]">
//               {codes.map((code, i) => (
//                 <div
//                   key={i}
//                   className={`truncate px-2 py-1 rounded transition-all duration-300 ${
//                     i === codes.length - 1
//                       ? "bg-green-50 font-bold"
//                       : "bg-white"
//                   }`}
//                 >
//                   {i + 1}. {code}
//                 </div>
//               ))}
//             </div>
//           </div>
//         );
//       })}

//       {/* ⚙️ کنترل نهایی */}
//       <div className="flex justify-between items-center mt-4 gap-8 md:gap-28 lg:gap-40">
//         <button
//           onClick={handleReset}
//           className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded"
//         >
//           <FiXCircle className="text-lg" /> پاک‌سازی همه
//         </button>
//         <button
//           onClick={handleSend}
//           disabled={
//             Object.keys(assignments).length === 0 || assignStatus === "loading"
//           }
//           className="flex items-center gap-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded disabled:opacity-40"
//         >
//           <FiSend className="text-lg" /> ارسال همه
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

//       {/* 🔍 مودال اسکنر */}
//       <QrScannerModal
//         isOpen={showScanner}
//         onClose={() => setShowScanner(false)}
//         onScanSuccess={handleScan}
//       />
//       <ScanGuideModal
//         isOpen={showHelpModal}
//         onClose={() => setShowHelpModal(false)}
//       />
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
import {
  FiSend,
  FiXCircle,
  FiCamera,
  FiPlusCircle,
  FiHelpCircle,
} from "react-icons/fi";
import QrScannerModal from "./QrScannerModal";
import ScanGuideModal from "./ScanGuideModal";

const MAX_SCANS = 50;

const normalize = (code) => code.trim().toLowerCase();

const BatchQrScanner = () => {
  const dispatch = useDispatch();
  const { assignments = [], assignStatus, assignError } = useSelector(
    (state) => state.qrScanner || {}
  );

  const [manualCode, setManualCode] = useState("");
  const [showScanner, setShowScanner] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);

  const handleScan = (codesArray) => {
    if (!Array.isArray(codesArray)) return;
    const existing = assignments.map(normalize);
    codesArray.forEach((code) => {
      const normalized = normalize(code);
      if (
        !existing.includes(normalized) &&
        assignments.length < MAX_SCANS
      ) {
        dispatch(addQrCode({ code }));
      }
    });
  };

  const handleManualAdd = () => {
    const trimmed = manualCode.trim();
    const normalized = normalize(trimmed);
    if (trimmed && !assignments.map(normalize).includes(normalized) &&
        assignments.length < MAX_SCANS) {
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
        📊 تعداد اسکن‌شده: <span className="text-blue-600">{assignments.length}</span> / {MAX_SCANS}
      </p>

      <div className="max-h-40 overflow-y-auto border rounded p-2 space-y-1 text-xs">
        {assignments.map((code, idx) => (
          <div key={idx} className="truncate">
            {idx + 1}. {code}
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center gap-4">
        <button
          onClick={handleReset}
          className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded"
        >
          <FiXCircle /> پاک‌سازی
        </button>
        <button
          onClick={handleSend}
          disabled={assignments.length === 0 || assignStatus === "loading"}
          className="flex items-center gap-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded disabled:opacity-40"
        >
          <FiSend /> ارسال
        </button>
      </div>

      {assignStatus === "loading" && (
        <p className="text-center text-blue-600 animate-pulse">⏳ در حال ارسال...</p>
      )}
      {assignStatus === "succeeded" && (
        <p className="text-center text-green-600">✅ ارسال موفقیت‌آمیز بود</p>
      )}
      {assignStatus === "failed" && (
        <p className="text-center text-red-600">❌ خطا: {assignError}</p>
      )}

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
