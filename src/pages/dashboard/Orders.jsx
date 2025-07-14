// // // import React, { useState, useEffect, useRef } from "react";
// // // import { useDispatch, useSelector } from "react-redux";
// // // import {
// // //   fetchTodayRequests,
// // //   fetchRequestById,
// // // } from "../../redux/slices/technicianRequestSlice";
// // // import DataGrid, {
// // //   Column,
// // //   SearchPanel,
// // //   FilterRow,
// // //   Paging,
// // //   Pager,
// // //   Export,
// // //   ColumnChooser,
// // // } from "devextreme-react/data-grid";

// // // import { FaInfoCircle, FaCheckCircle, FaUpload } from "react-icons/fa";
// // // import TechnicianConfirmModal from "./TechnicianConfirmModal";
// // // import UploadImagesModal from "./UploadImagesModal";
// // // import OrderDetailsModal from "./OrderDetailsModal";

// // // const getStatusBadge = (statusTitle) => {
// // //   const base = "text-xs font-medium px-2 py-1 rounded";
// // //   switch (statusTitle) {
// // //     case "تحویل شده":
// // //       return (
// // //         <span className={`${base} bg-green-100 text-green-800`}>
// // //           {statusTitle}
// // //         </span>
// // //       );
// // //     case "در حال بررسی":
// // //       return (
// // //         <span className={`${base} bg-yellow-100 text-yellow-800`}>
// // //           {statusTitle}
// // //         </span>
// // //       );
// // //     case "لغو شده":
// // //       return (
// // //         <span className={`${base} bg-red-100 text-red-700`}>{statusTitle}</span>
// // //       );
// // //     default:
// // //       return (
// // //         <span className={`${base} bg-gray-200 text-gray-700`}>
// // //           {statusTitle || "نامشخص"}
// // //         </span>
// // //       );
// // //   }
// // // };

// // // const Orders = () => {
// // //   const dispatch = useDispatch();
// // //   const gridRef = useRef(null);

// // //   const [selectedOrderId, setSelectedOrderId] = useState(null);
// // //   const [showConfirmModal, setShowConfirmModal] = useState(false);
// // //   const [showUploadModal, setShowUploadModal] = useState(false);
// // //   const [showDetailsModal, setShowDetailsModal] = useState(false);

// // //   const {
// // //     today: TodayOrders,
// // //     current: orderDetails,
// // //     loading,
// // //   } = useSelector((state) => state.technicianRequests);

// // //   useEffect(() => {
// // //     dispatch(fetchTodayRequests());
// // //   }, [dispatch]);

// // //   useEffect(() => {
// // //     const resizeHandler = () => {
// // //       gridRef.current?.instance()?.updateDimensions();
// // //     };
// // //     window.addEventListener("resize", resizeHandler);
// // //     return () => window.removeEventListener("resize", resizeHandler);
// // //   }, []);

// // //   const handleDetailsClick = (id) => {
// // //     setSelectedOrderId(id);
// // //     setShowDetailsModal(true);
// // //     dispatch(fetchRequestById(id));
// // //   };

// // //   const handleCompleteClick = (id) => {
// // //     setSelectedOrderId(id);
// // //     setShowConfirmModal(true);
// // //   };

// // //   const handleUploadClick = (id) => {
// // //     setSelectedOrderId(id);
// // //     setShowUploadModal(true);
// // //   };

// // //   const handleCloseModals = () => {
// // //     setSelectedOrderId(null);
// // //     setShowConfirmModal(false);
// // //     setShowUploadModal(false);
// // //     setShowDetailsModal(false);
// // //   };

// // //   return (
// // //     <div className="p-4 md:p-6 bg-gray-50 min-h-screen">
// // //       <h1 className="text-lg sm:text-xl md:text-2xl font-bold mb-4 text-right text-gray-800 border-b pb-2">
// // //         لیست سفارشات امروز
// // //       </h1>

// // //       <div className="bg-white rounded-xl shadow overflow-x-auto">
// // //         {loading ? (
// // //           <p className="text-center py-10 text-blue-600">در حال بارگذاری...</p>
// // //         ) : TodayOrders?.data?.length ? (
// // //           <div className="min-w-[950px]">
// // //             <DataGrid
// // //               ref={gridRef}
// // //               dataSource={TodayOrders.data}
// // //               keyExpr="Id"
// // //               rtlEnabled
// // //               showBorders
// // //               columnHidingEnabled
// // //               rowAlternationEnabled
// // //               columnResizingMode="widget"
// // //               className="text-xs sm:text-sm text-right"
// // //               height="auto"
// // //               columnAutoWidth={true}
// // //               allowColumnResizing={true}
// // //               hoverStateEnabledAdd
// // //               commentMore
// // //               actions
// // //               noDataText="سفارشی یافت نشد"
// // //               isLoading={loading}
// // //               onRowClick={(e) => openModal(e.data)}
// // //             >
// // //             <SearchPanel visible highlightCaseSensitive={false} width={250} />
// // //             <ColumnChooser enabled />
// // //             <Paging defaultPageSize={10} />
// // //             <Pager
// // //               showPageSizeSelector
// // //               allowedPageSizes={[10, 20, 50]}
// // //               showInfo
// // //             />

// // //               <Column dataField="Id" caption="شناسه" />
// // //               <Column dataField="Customer.FullName" caption="مشتری" />
// // //               <Column dataField="Customer.PhoneNumber" caption="موبایل" />
// // //               <Column
// // //                 dataField="Address"
// // //                 caption="آدرس"
// // //                 cellRender={({ data }) => (
// // //                   <div className="whitespace-pre-line text-xs text-gray-700">
// // //                     {data.Address}
// // //                   </div>
// // //                 )}
// // //               />
// // //               <Column dataField="ItemsCount" caption="تعداد آیتم‌ها" />
// // //               <Column
// // //                 dataField="Status.Title"
// // //                 caption="وضعیت"
// // //                 cellRender={({ data }) => getStatusBadge(data.Status?.Title)}
// // //               />

// // //               <Column
// // //                 caption="عملیات"
// // //                 width={240}
// // //                 cellRender={({ data }) => (
// // //                   <div className="flex flex-col sm:flex-row gap-2 justify-end">
// // //                     <button
// // //                       onClick={() => handleDetailsClick(data.Id)}
// // //                       className="flex items-center gap-1 bg-blue-100 text-blue-800 hover:bg-blue-200 px-2 py-1 rounded text-xs sm:text-sm"
// // //                     >
// // //                       <FaInfoCircle className="text-sm" />
// // //                       <span className="hidden sm:inline">جزئیات</span>
// // //                     </button>
// // //                     <button
// // //                       onClick={() => handleCompleteClick(data.Id)}
// // //                       className="flex items-center gap-1 bg-green-100 text-green-800 hover:bg-green-200 px-2 py-1 rounded text-xs sm:text-sm"
// // //                     >
// // //                       <FaCheckCircle className="text-sm" />
// // //                       <span className="hidden sm:inline">تکمیل</span>
// // //                     </button>
// // //                     <button
// // //                       onClick={() => handleUploadClick(data.Id)}
// // //                       className="flex items-center gap-1 bg-yellow-100 text-yellow-800 hover:bg-yellow-200 px-2 py-1 rounded text-xs sm:text-sm"
// // //                     >
// // //                       <FaUpload className="text-sm" />
// // //                       <span className="hidden sm:inline">آپلود</span>
// // //                     </button>
// // //                   </div>
// // //                 )}
// // //               />
// // //             </DataGrid>
// // //           </div>
// // //         ) : (
// // //           <p className="text-center py-10 text-gray-500">
// // //             سفارشی برای نمایش وجود ندارد.
// // //           </p>
// // //         )}
// // //       </div>

// // //       {/* Modals */}
// // //       {showDetailsModal && selectedOrderId && orderDetails?.data && (
// // //         <OrderDetailsModal
// // //           data={orderDetails.data}
// // //           onClose={handleCloseModals}
// // //         />
// // //       )}
// // //       {showConfirmModal && selectedOrderId && (
// // //         <TechnicianConfirmModal
// // //           requestId={selectedOrderId}
// // //           onClose={handleCloseModals}
// // //           onSuccess={() => {
// // //             handleCloseModals();
// // //             dispatch(fetchTodayRequests());
// // //           }}
// // //         />
// // //       )}
// // //       {showUploadModal && selectedOrderId && (
// // //         <UploadImagesModal
// // //           installationId={selectedOrderId}
// // //           onClose={handleCloseModals}
// // //           onSuccess={() => {
// // //             handleCloseModals();
// // //             dispatch(fetchTodayRequests());
// // //           }}
// // //         />
// // //       )}
// // //     </div>
// // //   );
// // // };

// // // export default Orders;
// // import React, { useState, useEffect, useRef, useCallback } from "react";
// // import { useDispatch, useSelector } from "react-redux";
// // import {
// //   fetchTodayRequests,
// //   fetchRequestById,
// // } from "../../redux/slices/technicianRequestSlice";
// // import DataGrid, {
// //   Column,
// //   SearchPanel,
// //   FilterRow,
// //   Paging,
// //   Pager,
// //   ColumnChooser,
// // } from "devextreme-react/data-grid";
// // import { FaInfoCircle, FaCheckCircle, FaUpload } from "react-icons/fa";
// // import TechnicianConfirmModal from "./TechnicianConfirmModal";
// // import UploadImagesModal from "./UploadImagesModal";
// // import OrderDetailsModal from "./OrderDetailsModal";

// // const getStatusBadge = (statusTitle) => {
// //   const base = "text-xs font-medium px-2 py-1 rounded";
// //   switch (statusTitle) {
// //     case "تحویل شده":
// //       return <span className={`${base} bg-green-100 text-green-800`}>{statusTitle}</span>;
// //     case "در حال بررسی":
// //       return <span className={`${base} bg-yellow-100 text-yellow-800`}>{statusTitle}</span>;
// //     case "لغو شده":
// //       return <span className={`${base} bg-red-100 text-red-700`}>{statusTitle}</span>;
// //     default:
// //       return <span className={`${base} bg-gray-200 text-gray-700`}>{statusTitle || "نامشخص"}</span>;
// //   }
// // };

// // const Orders = () => {
// //   const dispatch = useDispatch();
// //   const gridRef = useRef(null);

// //   const [selectedOrderId, setSelectedOrderId] = useState(null);
// //   const [modalType, setModalType] = useState(null); // 'details' | 'confirm' | 'upload'

// //   const {
// //     today: TodayOrders,
// //     current: orderDetails,
// //     loading,
// //   } = useSelector((state) => state.technicianRequests);

// //   useEffect(() => {
// //     dispatch(fetchTodayRequests());
// //   }, [dispatch]);

// //   useEffect(() => {
// //     const resizeHandler = () => {
// //       gridRef.current?.instance()?.updateDimensions();
// //     };
// //     window.addEventListener("resize", resizeHandler);
// //     return () => window.removeEventListener("resize", resizeHandler);
// //   }, []);

// //   const handleOpenModal = useCallback((id, type) => {
// //     setSelectedOrderId(id);
// //     setModalType(type);
// //     if (type === "details") {
// //       dispatch(fetchRequestById(id));
// //     }
// //   }, [dispatch]);

// //   const handleCloseModals = () => {
// //     setSelectedOrderId(null);
// //     setModalType(null);
// //   };

// //   const handleSuccess = () => {
// //     handleCloseModals();
// //     dispatch(fetchTodayRequests());
// //   };

// //   return (
// //     <div className="p-4 md:p-6 bg-gray-50 min-h-screen">
// //       <h1 className="text-lg sm:text-xl md:text-2xl font-bold mb-4 text-right text-gray-800 border-b pb-2">
// //         لیست سفارشات امروز
// //       </h1>

// //       <div className="bg-white rounded-xl shadow overflow-x-auto">
// //         {loading ? (
// //           <p className="text-center py-10 text-blue-600">در حال بارگذاری...</p>
// //         ) : TodayOrders?.data?.length ? (
// //           <div className="min-w-[950px]">
// //             <DataGrid
// //               ref={gridRef}
// //               dataSource={TodayOrders.data}
// //               keyExpr="Id"
// //               showBorders
// //               rtlEnabled
// //               columnAutoWidth
// //               allowColumnResizing
// //               rowAlternationEnabled
// //               hoverStateEnabled
// //               noDataText="سفارشی یافت نشد"
// //               loading={loading}
// //               columnHidingEnabled
// //               onRowClick={(e) => openModal(e.data)}
// //             >
// //               <SearchPanel visible highlightCaseSensitive={false} width={250} />
// //               <ColumnChooser enabled />
// //               <FilterRow visible />
// //               <Paging defaultPageSize={10} />
// //               <Pager showPageSizeSelector allowedPageSizes={[10, 20, 50]} showInfo />

// //               <Column dataField="Id" caption="شناسه" width={80} />
// //               <Column dataField="Customer.FullName" caption="مشتری" />
// //               <Column dataField="Customer.PhoneNumber" caption="موبایل" />
// //               <Column
// //                 dataField="Address"
// //                 caption="آدرس"
// //                 cellRender={({ data }) => (
// //                   <div className="whitespace-pre-line text-xs text-gray-700">{data.Address}</div>
// //                 )}
// //               />
// //               <Column dataField="ItemsCount" caption="تعداد آیتم‌ها" width={120} />
// //               <Column
// //                 dataField="Status.Title"
// //                 caption="وضعیت"
// //                 cellRender={({ data }) => getStatusBadge(data.Status?.Title)}
// //                 width={130}
// //               />
// //               <Column
// //                 caption="عملیات"
// //                 width={260}
// //                 cellRender={({ data }) => (
// //                   <div className="flex flex-col sm:flex-row gap-2 justify-end">
// //                     <button
// //                       onClick={() => handleOpenModal(data.Id, "details")}
// //                       className="flex items-center gap-1 bg-blue-100 text-blue-800 hover:bg-blue-200 px-2 py-1 rounded text-xs sm:text-sm"
// //                     >
// //                       <FaInfoCircle className="text-sm" />
// //                       <span className="hidden sm:inline">جزئیات</span>
// //                     </button>
// //                     <button
// //                       onClick={() => handleOpenModal(data.Id, "confirm")}
// //                       className="flex items-center gap-1 bg-green-100 text-green-800 hover:bg-green-200 px-2 py-1 rounded text-xs sm:text-sm"
// //                     >
// //                       <FaCheckCircle className="text-sm" />
// //                       <span className="hidden sm:inline">تکمیل</span>
// //                     </button>
// //                     <button
// //                       onClick={() => handleOpenModal(data.Id, "upload")}
// //                       className="flex items-center gap-1 bg-yellow-100 text-yellow-800 hover:bg-yellow-200 px-2 py-1 rounded text-xs sm:text-sm"
// //                     >
// //                       <FaUpload className="text-sm" />
// //                       <span className="hidden sm:inline">آپلود</span>
// //                     </button>
// //                   </div>
// //                 )}
// //               />
// //             </DataGrid>
// //           </div>
// //         ) : (
// //           <p className="text-center py-10 text-gray-500">سفارشی برای نمایش وجود ندارد.</p>
// //         )}
// //       </div>

// //       {/* Modals */}
// //       {modalType === "details" && selectedOrderId && orderDetails?.data && (
// //         <OrderDetailsModal data={orderDetails.data} onClose={handleCloseModals} />
// //       )}
// //       {modalType === "confirm" && selectedOrderId && (
// //         <TechnicianConfirmModal
// //           requestId={selectedOrderId}
// //           onClose={handleCloseModals}
// //           onSuccess={handleSuccess}
// //         />
// //       )}
// //       {modalType === "upload" && selectedOrderId && (
// //         <UploadImagesModal
// //           installationId={selectedOrderId}
// //           onClose={handleCloseModals}
// //           onSuccess={handleSuccess}
// //         />
// //       )}
// //     </div>
// //   );
// // };

// // export default Orders;
// import React, { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { FaEye, FaCheckCircle, FaUpload } from "react-icons/fa";
// import {
//   fetchRequestById,
//   fetchTodayRequests,
// } from "../../redux/slices/technicianRequestSlice";

// import TechnicianConfirmModal from "./OrderStatusModal";
// import UploadImagesModal from "./UploadImagesModal";
// import OrderDetailsModal from "./OrderDetailsModal";

// import DataGrid, {
//   Column,
//   Paging,
//   Pager,
//   SearchPanel,
//   HeaderFilter,
//   ColumnChooser,
//   Export,
//   Toolbar,
//   Item as ToolbarItem,
// } from "devextreme-react/data-grid";

// const statusColors = {
//   Pending: "bg-yellow-100 text-yellow-800",
//   Assigned: "bg-blue-100 text-blue-800",
//   InProgress: "bg-indigo-100 text-indigo-800",
//   Completed: "bg-green-100 text-green-800",
//   Cancelled: "bg-red-100 text-red-800",
// };

// const PastOrders = () => {
//   const dispatch = useDispatch();
//   const [selectedOrderId, setSelectedOrderId] = useState(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [showConfirmModal, setShowConfirmModal] = useState(false);
//   const [showUploadModal, setShowUploadModal] = useState(false);

//   const { today, current, loading, error } = useSelector(
//     (state) => state.technicianRequests
//   );

//   useEffect(() => {
//     dispatch(fetchTodayRequests());
//   }, [dispatch]);

//   const openModal = (order) => {
//     const orderId = order.Id;
//     setSelectedOrderId(orderId);
//     dispatch(fetchRequestById(orderId));
//     setIsModalOpen(true);
//   };

//   const closeModal = () => {
//     setSelectedOrderId(null);
//     setIsModalOpen(false);
//   };

//   const handleCloseModals = () => {
//     setSelectedOrderId(null);
//     setShowConfirmModal(false);
//     setShowUploadModal(false);
//   };

//   const handleCompleteClick = (id) => {
//     setSelectedOrderId(id);
//     setShowConfirmModal(true);
//   };

//   const handleUploadClick = (id) => {
//     setSelectedOrderId(id);
//     setShowUploadModal(true);
//   };

//   const selectedOrder = today?.data?.find((o) => o.Id === selectedOrderId);

//   return (
//     <div className="p-2 bg-blue-50 min-h-screen overflow-x-hidden">
//       <h1 className="text-2xl font-bold mb-6 text-gray-700">
// لیست سفارشات در حال نصب      </h1>

//       {loading && (
//         <div className="text-center text-blue-500 py-4">در حال بارگذاری...</div>
//       )}

//       {error && (
//         <div className="text-center text-red-600 bg-red-100 py-3 rounded mb-4">
//           خطا در دریافت اطلاعات: {error}
//         </div>
//       )}

//       {!loading && !error && (
//         <div className="bg-white shadow-2xl rounded-2xl overflow-hidden border border-gray-200">
//           <div className="overflow-x-auto p-2">
//             <DataGrid
//               dataSource={today.data}
//               keyExpr="Id"
//               showBorders
//               rtlEnabled
//               columnAutoWidth
//               allowColumnResizing
//               rowAlternationEnabled
//               hoverStateEnabled
//               noDataText="سفارشی یافت نشد"
//               loading={loading}
//               columnHidingEnabled
//               onRowClick={(e) => openModal(e.data)}
//             >
//               <Toolbar>
//                 <ToolbarItem name="searchPanel" />
//                 {/* <ToolbarItem name="exportButton" /> */}
//                 <ToolbarItem name="columnChooser" />
//               </Toolbar>

//               <SearchPanel visible highlightCaseSensitive={false} width={250} />
//               <HeaderFilter visible />
//               <ColumnChooser enabled />
//               <Paging defaultPageSize={10} />
//               <Pager
//                 showPageSizeSelector
//                 allowedPageSizes={[10, 20, 50]}
//                 showInfo
//               />
//               <Export enabled allowExportSelectedData />

//               <Column dataField="Id" caption="شناسه" width={90} />
//               <Column dataField="Customer.FullName" caption="نام مشتری" />
//               <Column dataField="Customer.PhoneNumber" caption="شماره موبایل" />
//               <Column
//                 dataField="ItemsCount"
//                 caption="تعداد آیتم‌ها"
//                 width={90}
//               />
//               <Column
//                 dataField="Status.Title"
//                 caption="وضعیت"
//                 cellRender={(c) => {
//                   const title = c.value;
//                   const colorClass =
//                     statusColors[title] || "bg-gray-100 text-gray-800";
//                   return (
//                     <span
//                       className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${colorClass}`}
//                     >
//                       {title || "نامشخص"}
//                     </span>
//                   );
//                 }}
//               />
//               <Column
//                 dataField="Address"
//                 caption="آدرس"
//                 cellRender={(c) => (
//                   <span className="whitespace-normal break-words">
//                     {c.value}
//                   </span>
//                 )}
//                 cssClass="wrap-cell"
//               />
//               <Column
//                 caption="عملیات"
//                 minWidth={200}
//                 alignment="center"
//                 cellRender={(c) => (
//                   <div className="flex flex-wrap justify-center gap-2">
//                     <button
//                       onClick={(e) => {
//                         e.stopPropagation();
//                         openModal(c.data);
//                       }}
//                       className="inline-flex items-center gap-1 px-4 py-1.5 rounded-md text-[10px] font-medium text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition-all"
//                     >
//                       <FaEye className="text-base" />
//                       مشاهده
//                     </button>

//                     <button
//                       onClick={(e) => {
//                         e.stopPropagation();
//                         handleCompleteClick(c.data.Id);
//                       }}
//                       className="inline-flex items-center gap-1 px-4 py-1.5 rounded-md text-[10px] font-medium text-white bg-green-600 hover:bg-green-700 shadow-sm transition-all"
//                     >
//                       <FaCheckCircle className="text-base" />
//                       تکمیل
//                     </button>

//                     {/* <button
//                       onClick={(e) => {
//                         e.stopPropagation();
//                         handleUploadClick(c.data.Id);
//                       }}
//                       className="inline-flex items-center gap-1 px-4 py-1.5 rounded-md text-sm font-medium text-white bg-yellow-500 hover:bg-yellow-600 shadow-sm transition-all"
//                     >
//                       <FaUpload className="text-base" />
//                       آپلود
//                     </button> */}
//                   </div>
//                 )}
//               />
//             </DataGrid>
//           </div>
//         </div>
//       )}

//       {isModalOpen && selectedOrder && current.data && (
//         <OrderDetailsModal
//           data={current.data}
//           order={selectedOrder}
//           isOpen={isModalOpen}
//           onRequestClose={closeModal}
//         />
//       )}

//       {showConfirmModal && selectedOrderId && (
//         <TechnicianConfirmModal
//           requestId={selectedOrderId}
//           onClose={handleCloseModals}
//           onSuccess={() => {
//             setShowConfirmModal(false);
//             setShowUploadModal(true);
//             dispatch(fetchTodayRequests());
//           }}
//         />
//       )}

//       {showUploadModal && selectedOrderId && (
//         <UploadImagesModal
//           installationId={selectedOrderId}
//           onClose={handleCloseModals}
//           onSuccess={() => {
//             handleCloseModals();
//             dispatch(fetchTodayRequests());
//           }}
//         />
//       )}
//     </div>
//   );
// };

// export default PastOrders;

import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { FaEye, FaCheckCircle, FaUpload } from "react-icons/fa";
import {
  fetchPastRequests,
  fetchTodayRequests,
} from "../../redux/slices/technicianRequestSlice";

import TechnicianConfirmModal from "./OrderStatusModal";
import UploadImagesModal from "./UploadImagesModal";

import DataGrid, {
  Column,
  Paging,
  Pager,
  SearchPanel,
  HeaderFilter,
  ColumnChooser,
  Export,
  Toolbar,
  Item as ToolbarItem,
} from "devextreme-react/data-grid";

const statusColors = {
  Pending: "bg-yellow-100 text-yellow-800",
  Assigned: "bg-blue-100 text-blue-800",
  InProgress: "bg-indigo-100 text-indigo-800",
  Completed: "bg-green-100 text-green-800",
  Cancelled: "bg-red-100 text-red-800",
};

const PastOrders = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);

   const { today, current, loading, error } = useSelector(
     (state) => state.technicianRequests
   );

  useEffect(() => {
    dispatch(fetchTodayRequests());
  }, [dispatch]);

  // حذف کردن تابع openModal و closeModal
  const handleViewDetails = (order) => {
    const orderId = order.Id;
    navigate(`/dashboard/orders/${orderId}`); 
  };

  const handleCloseModals = () => {
    setSelectedOrderId(null);
    setShowConfirmModal(false);
    setShowUploadModal(false);
  };

  const handleCompleteClick = (id) => {
    setSelectedOrderId(id);
    setShowConfirmModal(true);
  };

  const handleUploadClick = (id) => {
    setSelectedOrderId(id);
    setShowUploadModal(true);
  };

  return (
    <div className="p-2 bg-blue-50 min-h-screen overflow-x-hidden">
      <h1 className="text-2xl font-bold mb-6 text-gray-700">
        لیست سفارشات در حال نصب
      </h1>

      {loading && (
        <div className="text-center text-blue-500 py-4">در حال بارگذاری...</div>
      )}

      {error && (
        <div className="text-center text-red-600 bg-red-100 py-3 rounded mb-4">
          خطا در دریافت اطلاعات: {error}
        </div>
      )}

      {!loading && !error && (
        <div className="bg-white shadow-2xl rounded-2xl overflow-hidden border border-gray-200">
          <div className="overflow-x-auto p-2">
            <DataGrid
              dataSource={today.data}
              keyExpr="Id"
              showBorders
              rtlEnabled
              columnAutoWidth
              allowColumnResizing
              rowAlternationEnabled
              hoverStateEnabled
              noDataText="سفارشی یافت نشد"
              loading={loading}
              columnHidingEnabled
              onRowClick={(e) => handleViewDetails(e.data)}
            >
              <Toolbar>
                <ToolbarItem name="searchPanel" />
                <ToolbarItem name="columnChooser" />
              </Toolbar>

              <SearchPanel visible highlightCaseSensitive={false} width={250} />
              <HeaderFilter visible />
              <ColumnChooser enabled />
              <Paging defaultPageSize={10} />
              <Pager
                showPageSizeSelector
                allowedPageSizes={[10, 20, 50]}
                showInfo
              />
              <Export enabled allowExportSelectedData />

              <Column dataField="Id" caption="شناسه" width={90} />
              <Column dataField="Customer.FullName" caption="نام مشتری" />
              <Column dataField="Customer.PhoneNumber" caption="شماره موبایل" />
              <Column
                dataField="ItemsCount"
                caption="تعداد آیتم‌ها"
                width={90}
              />
              <Column
                dataField="Status.Title"
                caption="وضعیت"
                cellRender={(c) => {
                  const title = c.value;
                  const colorClass =
                    statusColors[title] || "bg-gray-100 text-gray-800";
                  return (
                    <span
                      className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${colorClass}`}
                    >
                      {title || "نامشخص"}
                    </span>
                  );
                }}
              />
              <Column
                dataField="Address"
                caption="آدرس"
                cellRender={(c) => (
                  <span className="whitespace-normal break-words">
                    {c.value}
                  </span>
                )}
                cssClass="wrap-cell"
              />
              <Column
                caption="عملیات"
                minWidth={200}
                alignment="center"
                cellRender={(c) => (
                  <div className="flex flex-wrap justify-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleViewDetails(c.data);
                      }}
                      className="inline-flex items-center gap-1 px-4 py-1.5 rounded-md text-[10px] font-medium border border-blue-600 text-blue-600 hover:bg-blue-50 transition-colors"
                    >
                      <FaEye className="text-base" />
                      مشاهده
                    </button>

                    {/* <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCompleteClick(c.data.Id);
                      }}
                      className="inline-flex items-center gap-1 px-4 py-1.5 rounded-md text-[10px] font-medium border border-green-600 text-green-600 hover:bg-green-50 transition-colors"
                    >
                      <FaCheckCircle className="text-base" />
                      تکمیل
                    </button> */}
                  </div>
                )}
              />
            </DataGrid>
          </div>
        </div>
      )}

      {/* مودال‌ها - فقط برای تکمیل و آپلود */}
      {/* {showConfirmModal && selectedOrderId && (
        <TechnicianConfirmModal
          requestId={selectedOrderId}
          onClose={handleCloseModals}
          onSuccess={() => {
            setShowConfirmModal(false);
            setShowUploadModal(true);
            dispatch(fetchTodayRequests());
          }}
        />
      )} */}

      {showUploadModal && selectedOrderId && (
        <UploadImagesModal
          installationId={selectedOrderId}
          onClose={handleCloseModals}
          onSuccess={() => {
            handleCloseModals();
            dispatch(fetchTodayRequests());
          }}
        />
      )}
    </div>
  );
};

export default PastOrders;