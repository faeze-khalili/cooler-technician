// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { useParams, useNavigate } from "react-router-dom";
// import { fetchRequestById } from "../../redux/slices/technicianRequestSlice";
// import TechnicianConfirmModal from "./OrderStatusModal";
// import SuccessModal from "./SuccessModal";
// import UploadImagesModal from "./UploadImagesModal";
// import FailedForm from "./FailedModal";

// // Import Icons
// import {
//   FaArrowLeft,
//   FaBarcode,
//   FaBox,
//   FaCamera,
//   FaCheck,
//   FaCheckCircle,
//   FaCity,
//   FaClipboardList,
//   FaClock,
//   FaExclamationTriangle,
//   FaFileAlt,
//   FaPhone,
//   FaShoppingCart,
//   FaTools,
//   FaUser,
//   FaUserAlt,
//   FaMapMarkerAlt,
// } from "react-icons/fa";

// const statusColors = {
//   Pending: "bg-yellow-100 text-yellow-800 border-yellow-300",
//   Assigned: "bg-blue-100 text-blue-800 border-blue-300",
//   InProgress: "bg-indigo-100 text-indigo-800 border-indigo-300",
//   Completed: "bg-green-100 text-green-800 border-green-300",
//   Cancelled: "bg-red-100 text-red-800 border-red-300",
// };

// const OrderDetailsPage = () => {
//   const { orderId } = useParams();
//   const navigate = useNavigate();
//   const dispatch = useDispatch();

//   const [showSuccessModal, setShowSuccessModal] = useState(false);
//   const [showUploadModal, setShowUploadModal] = useState(false);
//   const [selectedAssignedItemId, setSelectedAssignedItemId] = useState(null);
//   const [shouldRefetch, setShouldRefetch] = useState(false);
//   const [showCancelForm, setShowCancelForm] = useState(false);

//   const { current, loading, error } = useSelector(
//     (state) => state.technicianRequests
//   );

//   const [refetchToken, setRefetchToken] = useState(Date.now());

//   useEffect(() => {
//     if (orderId) dispatch(fetchRequestById(orderId));
//   }, [dispatch, orderId, refetchToken]);

//   const handleBack = () => {
//     navigate(-1);
//   };

//   const handleCompleteClick = (assignedItemId) => {
//     setSelectedAssignedItemId(assignedItemId);
//     setShowSuccessModal(true);
//   };

//   const handleUploadClick = (assignedItemId) => {
//     setSelectedAssignedItemId(assignedItemId);
//     setShowUploadModal(true);
//   };

//   const handleCloseModals = () => {
//     setShowSuccessModal(false);
//     setShowUploadModal(false);
//     setSelectedAssignedItemId(null);
//     setRefetchToken(Date.now());
//   };

//   // Loading State
//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
//         <div className="text-center p-8 bg-white rounded-2xl shadow-lg border border-blue-200">
//           <FaSpinner className="mx-auto text-4xl text-blue-500 animate-spin mb-4" />
//           <p className="text-blue-700 font-medium text-lg">
//             در حال بارگذاری...
//           </p>
//         </div>
//       </div>
//     );
//   }

//   // Error State
//   if (error) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100 flex items-center justify-center p-4">
//         <div className="text-center p-8 bg-white rounded-2xl shadow-lg border border-red-200 max-w-md">
//           <FaExclamationTriangle className="mx-auto text-4xl text-red-500 mb-4" />
//           <h2 className="text-red-700 font-bold text-xl mb-2">
//             خطا در بارگذاری
//           </h2>
//           <p className="text-red-600 mb-6">{error}</p>
//           <button
//             onClick={handleBack}
//             className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
//           >
//             <FaArrowLeft />
//             بازگشت
//           </button>
//         </div>
//       </div>
//     );
//   }

//   const orderData = current.data;

//   // No Data State
//   if (!orderData) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
//         <div className="text-center p-8 bg-white rounded-2xl shadow-lg border border-gray-200 max-w-md">
//           <FaFileAlt className="mx-auto text-4xl text-gray-400 mb-4" />
//           <h2 className="text-gray-700 font-bold text-xl mb-2">
//             اطلاعات یافت نشد
//           </h2>
//           <p className="text-gray-600 mb-6">اطلاعات سفارش مورد نظر یافت نشد</p>
//           <button
//             onClick={handleBack}
//             className="inline-flex items-center gap-2 px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors font-medium"
//           >
//             <FaArrowLeft />
//             بازگشت
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen ">
//       {/* Header */}
//       <header className=" border-b border-gray-200 backdrop-blur-sm">
//         <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex items-center justify-between py-4">
//             <div className="flex items-center gap-4">
//               <div className="h-6 w-px bg-gray-300"></div>
//               <div className="flex items-center gap-3">
//                 <div className="p-2 bg-blue-100 rounded-lg">
//                   <FaClipboardList className="text-blue-600 text-xl" />
//                 </div>
//                 <div>
//                   <h1 className="text-xl font-bold text-gray-800">
//                     جزئیات سفارش شماره {orderData.Id}
//                   </h1>
//                   <p className="text-sm text-gray-600">
//                     {new Date().toLocaleDateString("fa-IR")}
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <div className="flex items-center gap-3">
//               <p>وضعیت سفارش:</p> <StatusBadge status={orderData.Status} />
//             </div>
//           </div>
//           <div className="flex justify-between">
//             <button
//               onClick={handleBack}
//               className="inline-flex items-center gap-2 px-4 py-2 text-gray-700 rounded-lg transition-colors font-medium"
//             >
//               <FaArrowLeft className="text-sm" />
//               بازگشت
//             </button>
//             {orderData.Status?.Id === 4 && (
//               <button
//                 className="bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 text-white font-bold py-2 px-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 text-sm md:text-base"
//                 onClick={() => setShowCancelForm(true)}
//               >
//                 ❌ عدم تکمیل سفارش
//               </button>
//             )}
//           </div>
//         </div>
//       </header>

//       {/* Main Content */}
//       <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Customer Info Sidebar */}
//           <div className="lg:col-span-1">
//             <CustomerInfoCard
//               customer={orderData.Customer}
//               orderData={orderData}
//             />
//           </div>

//           {/* Order Items */}
//           <div className="lg:col-span-2">
//             <OrderItemsSection
//               items={orderData.RequestItems}
//               onUploadClick={handleUploadClick}
//               onCompleteClick={handleCompleteClick}
//             />
//           </div>
//         </div>
//       </main>

//       {/* Modals */}

//       <SuccessModal
//        open={showSuccessModal}
//         onClose={handleCloseModals}
//       assignedItemId={selectedAssignedItemId} />

//       {showUploadModal && (
//         <UploadImagesModal
//           installationId={selectedAssignedItemId}
//           onClose={handleCloseModals}
//           onSuccess={handleCloseModals}
//         />
//       )}

//       {showCancelForm && (
//         <FailedForm
//           requestId={orderData.Id}
//           onClose={() => setShowCancelForm(false)}
//         />
//       )}
//     </div>
//   );
// };

// // Status Badge Component
// const StatusBadge = ({ status }) => {
//   const colorClass = statusColors[status?.Title] || statusColors.Pending;

//   return (
//     <div
//       className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border ${colorClass}`}
//     >
//       <div className="w-2 h-2 bg-current rounded-full"></div>
//       {status?.Title || "نامشخص"}
//     </div>
//   );
// };

// // Customer Info Card Component
// const CustomerInfoCard = ({ customer, orderData }) => {
//   return (
//     <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
//       <div className="flex items-center gap-3 mb-6">
//         <div className="p-3 bg-blue-100 rounded-xl">
//           <FaUser className="text-blue-600 text-xl" />
//         </div>
//         <div>
//           <h2 className="text-lg font-bold text-gray-800">اطلاعات مشتری</h2>
//           <p className="text-sm text-gray-600">جزئیات مشتری و سفارش</p>
//         </div>
//       </div>

//       <div className="space-y-4">
//         <InfoRow
//           icon={FaUserAlt}
//           label="نام مشتری"
//           value={customer?.FullName || "—"}
//         />
//         <InfoRow
//           icon={FaPhone}
//           label="شماره تلفن"
//           value={customer?.PhoneNumber || "—"}
//         />
//         <InfoRow icon={FaCity} label="شهر" value={orderData.CityName || "—"} />
//       </div>

//       {/* Address Section */}
//       <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
//         <div className="flex items-start gap-3">
//           <FaMapMarkerAlt className="text-blue-600 mt-1 flex-shrink-0" />
//           <div>
//             <h4 className="font-semibold text-blue-800 mb-1">آدرس نصب:</h4>
//             <p className="text-blue-700 text-sm leading-relaxed">
//               {orderData.Address || "آدرس مشخص نشده"}
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// // Info Row Component
// const InfoRow = ({ icon: Icon, label, value }) => {
//   return (
//     <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
//       <Icon className="text-gray-500 text-sm flex-shrink-0" />
//       <div className="flex-1">
//         <span className="text-xs text-gray-500 font-medium">{label}</span>
//         <p className="text-sm font-semibold text-gray-800">{value}</p>
//       </div>
//     </div>
//   );
// };

// // Order Items Section Component
// const OrderItemsSection = ({ items, onUploadClick, onCompleteClick }) => {
//   return (
//     <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
//       <div className="flex items-center gap-3 mb-6">
//         <div className="p-3 bg-green-100 rounded-xl">
//           <FaShoppingCart className="text-green-600 text-xl" />
//         </div>
//         <div>
//           <h2 className="text-lg font-bold text-gray-800">آیتم‌های سفارش</h2>
//           <p className="text-sm text-gray-600">لیست محصولات و خدمات</p>
//         </div>
//       </div>

//       {items?.length ? (
//         <div className="space-y-6">
//           {items.map((item, index) => (
//             <ItemCard
//               key={index}
//               item={item}
//               onUploadClick={onUploadClick}
//               onCompleteClick={onCompleteClick}
//             />
//           ))}
//         </div>
//       ) : (
//         <div className="text-center py-12 bg-gray-50 rounded-xl">
//           <FaBox className="mx-auto text-4xl text-gray-400 mb-3" />
//           <p className="text-gray-600 font-medium">
//             آیتمی برای نمایش وجود ندارد
//           </p>
//         </div>
//       )}
//     </div>
//   );
// };

// // Item Card Component
// const ItemCard = ({ item, onUploadClick, onCompleteClick }) => {
//   return (
//     <div className="border border-gray-200 rounded-xl p-5 bg-gradient-to-r from-white to-gray-50 hover:shadow-md transition-shadow">
//       {/* Item Header */}
//       <div className="flex items-center justify-between mb-4">
//         <div className="flex items-center gap-3">
//           <div className="p-2 bg-indigo-100 rounded-lg">
//             <FaTools className="text-indigo-600" />
//           </div>
//           <div>
//             <h3 className="font-semibold text-gray-800">
//               {item.CoolerUnit?.Title || "کولر"}
//             </h3>
//             <p className="text-sm text-gray-600">تعداد: {item.Quantity}</p>
//           </div>
//         </div>
//       </div>

//       {/* Services */}
//       {item.Services?.length > 0 && (
//         <div className="mb-4">
//           {/* <h4 className="text-sm font-medium text-gray-700 mb-2">خدمات:</h4> */}
//           <div className="flex flex-wrap gap-2">
//             {item.Services.map((service) => (
//               <span
//                 key={service.Id}
//                 className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium"
//               >
//                 <FaTools className="text-xs" />
//                 {service.Title}
//               </span>
//             ))}
//           </div>
//         </div>
//       )}

//       {/* Barcodes */}
//       {item.AssignedItems?.length > 0 && (
//         <div className="bg-indigo-50 rounded-lg p-4 border border-indigo-200">
//           <h4 className="text-sm font-semibold text-indigo-800 mb-3 flex items-center gap-2">
//             <FaBarcode className="text-indigo-600" />
//             بارکدها ({item.AssignedItems.length})
//           </h4>
//           <p></p>
//           <div className="space-y-3">
//             {item.AssignedItems.map((barcode) => (
//               <BarcodeItem
//                 key={barcode.Id}
//                 barcode={barcode}
//                 onUploadClick={onUploadClick}
//                 onCompleteClick={onCompleteClick}
//               />
//             ))}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// // Barcode Item Component
// const BarcodeItem = ({ barcode, onUploadClick, onCompleteClick }) => {
//   const detail = barcode.Detail;
//   const isInstalled = barcode.Status === "مصرف شده (نصب شده)";
//   const motorDone = detail?.HasMotorPhoto;
//   const installDone = detail?.HasInstallationPhoto;
//   // const isFullyCompleted = isInstalled && motorDone && installDone;
//   const isFullyCompleted = motorDone && installDone;

//   const showUploadButton = detail && (!motorDone || !installDone);

//   return (
//     <div className="bg-white rounded-xl p-4 sm:p-6 border border-gray-200 hover:border-indigo-400 hover:shadow-lg transition-all duration-300 group">
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//         {/* Barcode Info */}
//         <div className="flex items-center gap-3 flex-1 min-w-0">
//           <div className="w-4 h-4 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex-shrink-0 group-hover:scale-110 transition-transform duration-300"></div>
//           <div className="min-w-0 flex-1">
//             <p className="font-mono text-sm font-semibold text-gray-800 truncate">
//               {barcode.Barcode}
//             </p>
//             <p className="text-xs text-gray-600 mt-1">{barcode.Status}</p>
//           </div>
//         </div>

//         {/* Status & Actions */}
//         <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
//           {/* Status Badge */}
//           <div className="flex justify-start sm:justify-end">
//             {isFullyCompleted ? (
//               <div className="flex items-center gap-2 px-3 py-2 bg-green-50 text-green-700 rounded-lg text-sm font-medium border border-green-200">
//                 <FaCheckCircle className="text-sm" />
//                 <span>تکمیل شده</span>
//               </div>
//             ) : isInstalled ? (
//               <div className="flex items-center gap-2 px-3 py-2 bg-orange-50 text-orange-700 rounded-lg text-sm font-medium border border-orange-200">
//                 <FaExclamationTriangle className="text-sm" />
//                 <span>نیاز به عکس</span>
//               </div>
//             ) : (
//               <div className="flex items-center gap-2 px-3 py-2 bg-red-50 text-red-700 rounded-lg text-sm font-medium border border-red-200">
//                 <FaClock className="text-sm" />
//                 <span>در انتظار</span>
//               </div>
//             )}
//           </div>

//           {/* Action Buttons */}
//           <div className="flex gap-2 flex-wrap sm:flex-nowrap">
//             {showUploadButton && (
//               <button
//                 onClick={() => onUploadClick(detail?.Id)}
//                 className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white rounded-lg text-sm font-medium transition-all duration-200 transform hover:scale-105 hover:shadow-md active:scale-95"
//               >
//                 <FaCamera className="text-sm" />
//                 <span>آپلود</span>
//               </button>
//             )}

//             {!isInstalled && (
//               <button
//                 onClick={() => onCompleteClick(detail?.Id)}
//                 className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded-lg text-sm font-medium transition-all duration-200 transform hover:scale-105 hover:shadow-md active:scale-95"
//               >
//                 <FaCheck className="text-sm" />
//                 <span>تکمیل</span>
//               </button>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OrderDetailsPage;
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { fetchRequestById } from "../../redux/slices/technicianRequestSlice";
import SuccessModal from "./SuccessModal";
import UploadImagesModal from "./UploadImagesModal";
import FailedForm from "./FailedModal";

import {
  FaArrowLeft,
  FaBarcode,
  FaCamera,
  FaCheck,
  FaCheckCircle,
  FaClock,
  FaExclamationTriangle,
  FaPhone,
  FaTools,
  FaUser,
  FaMapMarkerAlt,
  FaBox,
} from "react-icons/fa";

const statusColors = {
  // انگلیسی
  Pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
  Assigned: "bg-blue-100 text-blue-800 border-blue-200",
  InProgress: "bg-indigo-100 text-indigo-800 border-indigo-200",
  Completed: "bg-green-100 text-green-800 border-green-200",
  Cancelled: "bg-red-100 text-red-800 border-red-200",

  // فارسی
  "در انتظار": "bg-yellow-100 text-yellow-800 border-yellow-200",
  "تخصیص داده شده": "bg-blue-100 text-blue-800 border-blue-200",
  "در حال انجام": "bg-indigo-100 text-indigo-800 border-indigo-200",
  "نصب شده": "bg-green-100 text-green-800 border-green-200",
  "تکمیل شده": "bg-green-100 text-green-800 border-green-200",
  "لغو شده": "bg-red-100 text-red-800 border-red-200",
};

const OrderDetailsPage = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedAssignedItemId, setSelectedAssignedItemId] = useState(null);
  const [showCancelForm, setShowCancelForm] = useState(false);

  const { current, loading, error } = useSelector(
    (state) => state.technicianRequests
  );

  const [refetchToken, setRefetchToken] = useState(Date.now());

  useEffect(() => {
    if (orderId) dispatch(fetchRequestById(orderId));
  }, [dispatch, orderId, refetchToken]);

  const handleBack = () => navigate(-1);

  const handleCompleteClick = (assignedItemId) => {
    setSelectedAssignedItemId(assignedItemId);
    setShowSuccessModal(true);
  };

  const handleUploadClick = (assignedItemId) => {
    setSelectedAssignedItemId(assignedItemId);
    setShowUploadModal(true);
  };

  const handleCloseModals = () => {
    setShowSuccessModal(false);
    setShowUploadModal(false);
    setSelectedAssignedItemId(null);
    setRefetchToken(Date.now());
  };

  if (loading) {
    return (
      <div className="p-4 bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="bg-white rounded-xl p-6 shadow-sm text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-2 border-blue-500 border-t-transparent mx-auto mb-4"></div>
          <p className="text-gray-600">در حال بارگذاری...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="bg-white rounded-xl p-6 shadow-sm text-center max-w-sm">
          <FaExclamationTriangle className="text-3xl text-red-500 mx-auto mb-3" />
          <h2 className="font-bold text-red-700 mb-2">خطا در بارگذاری</h2>
          <p className="text-red-600 text-sm mb-4">{error}</p>
          <button
            onClick={handleBack}
            className="flex items-center justify-center gap-2 w-full py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            <FaArrowLeft className="text-sm" />
            بازگشت
          </button>
        </div>
      </div>
    );
  }

  const orderData = current.data;

  if (!orderData) {
    return (
      <div className="p-4 bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="bg-white rounded-xl p-6 shadow-sm text-center max-w-sm">
          <FaBox className="text-3xl text-gray-400 mx-auto mb-3" />
          <h2 className="font-bold text-gray-700 mb-2">اطلاعات یافت نشد</h2>
          <p className="text-gray-600 text-sm mb-4">سفارش مورد نظر یافت نشد</p>
          <button
            onClick={handleBack}
            className="flex items-center justify-center gap-2 w-full py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            <FaArrowLeft className="text-sm" />
            بازگشت
          </button>
        </div>
      </div>
    );
  }

  const StatusBadge = ({ status }) => {
    const statusTitle = status?.Title || "نامشخص";
    const colorClass =
      statusColors[statusTitle] || "bg-gray-100 text-gray-800 border-gray-200";

    return (
      <span className={`px-2 py-1 text-xs rounded-full border ${colorClass}`}>
        {statusTitle}
      </span>
    );
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="p-4">
          <div className="flex items-center justify-between mb-3">
            <button
              onClick={handleBack}
              className="flex items-center gap-2 text-gray-700 hover:text-gray-900"
            >
              <FaArrowLeft className="text-sm" />
              <span className="text-sm">بازگشت</span>
            </button>
            <StatusBadge status={orderData.Status} />
          </div>
          <h1 className="text-lg font-bold text-gray-800">
            سفارش #{orderData.Id}
          </h1>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Customer Info */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <FaUser className="text-blue-500" />
            <h2 className="font-semibold text-gray-800">اطلاعات مشتری</h2>
          </div>

          <div className="w-full flex flex-col space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-gray-500 w-16">نام:</span>
              <span className="font-medium">
                {orderData.Customer?.FullName || "-"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-500 w-16">شماره تماس:</span>

              <span className="font-mono">
                {orderData.Customer?.PhoneNumber || "-"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-500 w-16">شهر:</span>
              <span>{orderData.CityName || "-"}</span>
            </div>
          </div>

          {orderData.Address && (
            <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-start gap-2">
                <FaMapMarkerAlt className="text-blue-600 text-sm mt-0.5" />
                <div>
                  <span className="text-xs text-blue-600 font-medium">
                    آدرس:
                  </span>
                  <p className="text-sm text-blue-700 leading-relaxed mt-1">
                    {orderData.Address}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Order Items */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <FaBox className="text-green-500" />
            <h2 className="font-semibold text-gray-800">آیتم‌های سفارش</h2>
          </div>

          {orderData.RequestItems?.length ? (
            <div className="space-y-4">
              {orderData.RequestItems.map((item, index) => (
                <ItemCard
                  key={index}
                  item={item}
                  onUploadClick={handleUploadClick}
                  onCompleteClick={handleCompleteClick}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-6 text-gray-500">
              <FaBox className="text-2xl mx-auto mb-2" />
              <p className="text-sm">آیتمی وجود ندارد</p>
            </div>
          )}
        </div>

        {/* Cancel Button */}
        {orderData.Status?.Id === 4 && (
          <button
            onClick={() => setShowCancelForm(true)}
            className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-medium transition-colors"
          >
            عدم تکمیل سفارش
          </button>
        )}
      </div>

      {/* Modals */}
      <SuccessModal
        open={showSuccessModal}
        onClose={handleCloseModals}
        assignedItemId={selectedAssignedItemId}
      />

      {showUploadModal && (
        <UploadImagesModal
          installationId={selectedAssignedItemId}
          onClose={handleCloseModals}
          onSuccess={handleCloseModals}
        />
      )}

      {showCancelForm && (
        <FailedForm
          requestId={orderData.Id}
          onClose={() => setShowCancelForm(false)}
        />
      )}
    </div>
  );
};

// Item Card Component
const ItemCard = ({ item, onUploadClick, onCompleteClick }) => {
  return (
    <div className="border border-gray-200 rounded-lg p-3">
      <div className="flex items-center gap-2 mb-3">
        <FaTools className="text-indigo-600 text-sm" />
        <div>
          <h3 className="font-medium text-gray-800 text-sm">
            {item.CoolerUnit?.Title || "کولر"}
          </h3>
          <p className="text-xs text-gray-600">تعداد: {item.Quantity}</p>
        </div>
      </div>

      {/* Services */}
      {item.Services?.length > 0 && (
        <div className="mb-3">
          <div className="flex flex-wrap gap-1">
            {item.Services.map((service) => (
              <span
                key={String(service.Id)}
                className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs"
              >
                {service.Title}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Barcodes */}
      {item.AssignedItems?.length > 0 && (
        <div className="bg-indigo-50 rounded-lg p-3 border border-indigo-200">
          <div className="flex items-center gap-2 mb-2">
            <FaBarcode className="text-indigo-600 text-sm" />
            <span className="text-sm font-medium text-indigo-800">
              بارکدها ({item.AssignedItems.length})
            </span>
          </div>

          <div className="space-y-2">
            {item.AssignedItems.map((barcode) => (
              <BarcodeItem
                key={String(barcode.Id)}
                barcode={barcode}
                onUploadClick={onUploadClick}
                onCompleteClick={onCompleteClick}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Barcode Item Component
const BarcodeItem = ({ barcode, onUploadClick, onCompleteClick }) => {
  const detail = barcode.Detail;
  const isInstalled = barcode.Status === "مصرف شده (نصب شده)";
  const motorDone = detail?.HasMotorPhoto;
  const installDone = detail?.HasInstallationPhoto;
  const isFullyCompleted = motorDone && installDone;
  const showUploadButton = detail && (!motorDone || !installDone);

  return (
    <div className="bg-white rounded-lg p-3 border">
      <div className="flex items-center justify-between mb-2">
        <div className="flex-1 min-w-0">
          <p className="font-mono text-xs font-medium text-gray-800 truncate">
            {barcode.Barcode}
          </p>
          <p className="text-xs text-gray-500">{barcode.Status}</p>
        </div>

        {/* Status */}
        <div className="ml-2">
          {isFullyCompleted ? (
            <div className="flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 rounded text-xs">
              <FaCheckCircle className="text-xs" />
              <span>تکمیل</span>
            </div>
          ) : isInstalled ? (
            <div className="flex items-center gap-1 px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs">
              <FaExclamationTriangle className="text-xs" />
              <span>عکس</span>
            </div>
          ) : (
            <div className="flex items-center gap-1 px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs">
              <FaClock className="text-xs" />
              <span>انتظار</span>
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2">
        {showUploadButton && (
          <button
            onClick={() => onUploadClick(detail?.Id)}
            className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg text-xs transition-colors"
          >
            <FaCamera className="text-xs" />
            <span>آپلود</span>
          </button>
        )}

        {!isInstalled && (
          <button
            onClick={() => onCompleteClick(detail?.Id)}
            className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg text-xs transition-colors"
          >
            <FaCheck className="text-xs" />
            <span>تکمیل</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default OrderDetailsPage;
