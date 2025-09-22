
// import React, { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import { FaEye, FaCheckCircle, FaUpload } from "react-icons/fa";
// import { ClipLoader } from "react-spinners";
// import {
//   fetchTodayRequests,
// } from "../../redux/slices/technicianRequestSlice";

// import UploadImagesModal from "./UploadImagesModal";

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

// const Orders = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const [selectedOrderId, setSelectedOrderId] = useState(null);
//   const [showUploadModal, setShowUploadModal] = useState(false);

//   const { today, current, loading, error } = useSelector(
//     (state) => state.technicianRequests
//   );

//   useEffect(() => {
//     dispatch(fetchTodayRequests());
//   }, [dispatch]);

//   const handleViewDetails = (order) => {
//     const orderId = order.Id;
//     navigate(`/dashboard/orders/${orderId}`);
//   };

//   const handleCloseModals = () => {
//     setSelectedOrderId(null);
//     setShowConfirmModal(false);
//     setShowUploadModal(false);
//   };

//   const handleUploadClick = (id) => {
//     setSelectedOrderId(id);
//     setShowUploadModal(true);
//   };

//   return (
//     <div className="p-2 bg-blue-50 min-h-screen overflow-x-hidden">
//       <h1 className="text-2xl font-bold mb-6 text-gray-700">
//         لیست سفارشات در حال نصب
//       </h1>

//       {/* نمایش خطا در صورت وجود */}
//       {error && (
//         <div className="text-center text-red-600 bg-red-100 py-3 rounded mb-4">
//           خطا در دریافت اطلاعات: {error}
//         </div>
//       )}

//       <div className="bg-white shadow-lg rounded-2xl overflow-hidden border border-gray-200 relative">
//         {/* Custom Loading Overlay با react-spinners */}
//         {loading && (
//           <div className="absolute inset-0 bg-white/90 z-50 flex items-center justify-center">
//             <div className="flex flex-col items-center gap-4">
//               <ClipLoader
//                 color="#3b82f6"
//                 loading={loading}
//                 size={50}
//                 aria-label="Loading Spinner"
//                 speedMultiplier={0.8}
//               />
//               <p className="text-gray-600 font-medium">در حال بارگذاری سفارشات...</p>
//             </div>
//           </div>
//         )}

//         <div className="overflow-x-auto p-2">
//           <DataGrid
//             dataSource={today?.data || []}
//             keyExpr="Id"
//             showBorders
//             rtlEnabled
//             columnAutoWidth
//             allowColumnResizing
//             rowAlternationEnabled
//             hoverStateEnabled
//             noDataText="سفارشی یافت نشد"
//             columnHidingEnabled
//             onRowClick={(e) => handleViewDetails(e.data)}
//           >
//             <Toolbar>
//               <ToolbarItem name="searchPanel" />
//               <ToolbarItem name="columnChooser" />
//             </Toolbar>

//             <SearchPanel visible highlightCaseSensitive={false} width={250} />
//             <HeaderFilter visible />
//             <ColumnChooser enabled />
//             <Paging defaultPageSize={10} />
//             <Pager
//               showPageSizeSelector
//               allowedPageSizes={[10, 20, 50]}
//               showInfo
//             />
//             <Export enabled allowExportSelectedData />

//             <Column dataField="Id" caption="شناسه" width={90} />
//             <Column dataField="Customer.FullName" caption="نام مشتری" />
//             <Column dataField="Customer.PhoneNumber" caption="شماره موبایل" />
//             <Column
//               dataField="ItemsCount"
//               caption="تعداد آیتم‌ها"
//               width={90}
//             />
//             <Column
//               dataField="Status.Title"
//               caption="وضعیت"
//               cellRender={(c) => {
//                 const title = c.value;
//                 const colorClass =
//                   statusColors[title] || "bg-gray-100 text-gray-800";
//                 return (
//                   <span
//                     className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${colorClass}`}
//                   >
//                     {title || "نامشخص"}
//                   </span>
//                 );
//               }}
//             />
//             <Column
//               dataField="Address"
//               caption="آدرس"
//               cellRender={(c) => (
//                 <span className="whitespace-normal break-words">
//                   {c.value}
//                 </span>
//               )}
//               cssClass="wrap-cell"
//             />
//             <Column
//               caption="عملیات"
//               minWidth={200}
//               alignment="center"
//               cellRender={(c) => (
//                 <div className="flex flex-wrap justify-center gap-2">
//                   <button
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       handleViewDetails(c.data);
//                     }}
//                     className="inline-flex items-center gap-1 px-4 py-1.5 rounded-md text-[10px] font-medium border border-blue-600 text-blue-600 hover:bg-blue-50 transition-colors"
//                   >
//                     <FaEye className="text-base" />
//                     مشاهده
//                   </button>
//                 </div>
//               )}
//             />
//           </DataGrid>
//         </div>
//       </div>

//       {/* مودال‌ها */}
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

// export default Orders;

import React, { useState, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  FaUser,
  FaPhone,
  FaBoxes,
  FaMapMarkerAlt,
  FaSearch,
  FaEye,
  FaUpload,
} from "react-icons/fa";
import { fetchTodayRequests } from "../../redux/slices/technicianRequestSlice";
import UploadImagesModal from "./UploadImagesModal";

const statusColors = {
  // انگلیسی
  "Pending": "bg-yellow-100 text-yellow-800 border-yellow-200",
  "Assigned": "bg-blue-100 text-blue-800 border-blue-200", 
  "InProgress": "bg-indigo-100 text-indigo-800 border-indigo-200",
  "Completed": "bg-green-100 text-green-800 border-green-200",
  "Cancelled": "bg-red-100 text-red-800 border-red-200",
  
  // فارسی
  "در انتظار": "bg-yellow-100 text-yellow-800 border-yellow-200",
  "تخصیص داده شده": "bg-blue-100 text-blue-800 border-blue-200",
  "در حال انجام": "bg-indigo-100 text-indigo-800 border-indigo-200", 
  "نصب شده": "bg-green-100 text-green-800 border-green-200",
  "تکمیل شده": "bg-green-100 text-green-800 border-green-200",
  "لغو شده": "bg-red-100 text-red-800 border-red-200",
};

const Orders = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { today, loading, error } = useSelector((state) => state.technicianRequests);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  
  const itemsPerPage = 6;

  useEffect(() => {
    dispatch(fetchTodayRequests());
  }, [dispatch]);

  const handleViewDetails = (order) => {
    navigate(`/dashboard/orders/${order.Id}`);
  };

  const handleUploadClick = (id) => {
    setSelectedOrderId(id);
    setShowUploadModal(true);
  };

  const handleCloseModals = () => {
    setSelectedOrderId(null);
    setShowUploadModal(false);
  };

  const filteredOrders = useMemo(() => {
    return (
      today?.data?.filter((order) => {
        const matchesSearch =
          order.Customer?.FullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          order.Customer?.PhoneNumber?.includes(searchTerm) ||
          order.Id?.toString().includes(searchTerm);

        const matchesStatus = statusFilter === "all" || order.Status?.Title === statusFilter;
        return matchesSearch && matchesStatus;
      }) || []
    );
  }, [today?.data, searchTerm, statusFilter]);

  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  const paginatedOrders = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredOrders.slice(start, start + itemsPerPage);
  }, [filteredOrders, currentPage]);

  const OrderCard = ({ order }) => {
    const statusTitle = order.Status?.Title || "نامشخص";
    const colorClass = statusColors[statusTitle] || "bg-gray-100 text-gray-800 border-gray-200";
    const isCompleted = statusTitle === "نصب شده" || statusTitle === "تکمیل شده" || statusTitle === "Completed";

    return (
      <div className="bg-white rounded-xl shadow-sm border p-4 hover:shadow-md transition-all">
        <div className="flex justify-between items-center mb-3">
          <span className="font-bold text-gray-800">#{order.Id}</span>
          <span className={`px-2 py-1 text-xs rounded-full border ${colorClass}`}>
            {statusTitle}
          </span>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-gray-700">
            <FaUser className="text-blue-500 text-sm" />
            <span className="text-sm font-medium">{order.Customer?.FullName || "نام نامشخص"}</span>
          </div>

          <div className="flex items-center gap-2 text-gray-600">
            <FaPhone className="text-green-500 text-sm" />
            <span className="text-sm font-mono">{order.Customer?.PhoneNumber || "-"}</span>
          </div>

          <div className="flex items-center gap-2 text-gray-600">
            <FaBoxes className="text-orange-500 text-sm" />
            <span className="text-sm">{order.ItemsCount || 0} آیتم</span>
          </div>

          {order.Address && (
            <div className="flex items-start gap-2 text-gray-600">
              <FaMapMarkerAlt className="text-red-500 text-sm mt-0.5" />
              <span className="text-xs line-clamp-2">{order.Address}</span>
            </div>
          )}
        </div>

        <div className="flex gap-2 mt-3 pt-3 border-t">
          <button
            onClick={() => handleViewDetails(order)}
            className="flex-1 flex items-center justify-center gap-2 py-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-colors"
          >
            <FaEye className="text-sm" />
            <span className="text-sm">مشاهده</span>
          </button>

          {isCompleted && (
            <button
              onClick={() => handleUploadClick(order.Id)}
              className="flex-1 flex items-center justify-center gap-2 py-2 text-green-600 hover:text-green-800 hover:bg-green-50 rounded-lg transition-colors"
            >
              <FaUpload className="text-sm" />
              <span className="text-sm">آپلود</span>
            </button>
          )}
        </div>
      </div>
    );
  };

  const Pagination = () => {
    if (totalPages <= 1) return null;

    const getVisiblePages = () => {
      const pages = [];
      const showPages = 3;
      
      if (totalPages <= showPages) {
        for (let i = 1; i <= totalPages; i++) pages.push(i);
      } else {
        if (currentPage <= 2) {
          pages.push(1, 2, 3);
        } else if (currentPage >= totalPages - 1) {
          pages.push(totalPages - 2, totalPages - 1, totalPages);
        } else {
          pages.push(currentPage - 1, currentPage, currentPage + 1);
        }
      }
      return pages;
    };

    return (
      <div className="flex justify-center gap-2 mt-6">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(p => p - 1)}
          className="px-3 py-1 rounded-lg bg-white border disabled:opacity-50 text-sm"
        >
          قبلی
        </button>

        {getVisiblePages().map(page => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`px-3 py-1 rounded-lg border text-sm ${
              page === currentPage
                ? "bg-blue-500 text-white"
                : "bg-white hover:bg-gray-50"
            }`}
          >
            {page}
          </button>
        ))}

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(p => p + 1)}
          className="px-3 py-1 rounded-lg bg-white border disabled:opacity-50 text-sm"
        >
          بعدی
        </button>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="p-4 bg-gray-50 min-h-screen">
        <div className="flex justify-center items-center py-20">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="animate-spin rounded-full h-8 w-8 border-2 border-blue-500 border-t-transparent mx-auto mb-4"></div>
            <div className="text-gray-600 text-sm">در حال بارگذاری سفارشات...</div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-gray-50 min-h-screen">
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-center">
          <div className="text-red-800">خطا در دریافت اطلاعات: {error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 bg-gray-50 min-h-screen">
      {/* Header */}
      <h1 className="text-xl font-bold text-gray-800 mb-4">سفارشات امروز</h1>

      {/* Search */}
      <div className="relative mb-3">
        <FaSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="جستجو..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
          className="w-full pr-10 pl-4 py-2.5 rounded-xl border focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* Filter Chips */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
        <button
          onClick={() => {
            setStatusFilter("all");
            setCurrentPage(1);
          }}
          className={`px-3 py-1.5 rounded-full text-xs whitespace-nowrap ${
            statusFilter === "all"
              ? "bg-blue-500 text-white"
              : "bg-white border text-gray-600"
          }`}
        >
          همه ({filteredOrders.length})
        </button>
        
        {today?.data && [...new Set(today.data.map(order => order.Status?.Title).filter(Boolean))].map((status) => {
          const count = today.data.filter(order => order.Status?.Title === status).length;
          
          return (
            <button
              key={status}
              onClick={() => {
                setStatusFilter(status);
                setCurrentPage(1);
              }}
              className={`px-3 py-1.5 rounded-full text-xs whitespace-nowrap ${
                statusFilter === status
                  ? "bg-blue-500 text-white"
                  : "bg-white border text-gray-600"
              }`}
            >
              {status} ({count})
            </button>
          );
        })}
      </div>

      {/* Content */}
      {paginatedOrders.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            {paginatedOrders.map((order) => (
              <OrderCard key={order.Id} order={order} />
            ))}
          </div>
          <Pagination />
        </>
      ) : (
        <div className="bg-white rounded-xl p-8 text-center shadow-sm">
          <FaBoxes className="text-3xl text-gray-400 mx-auto mb-3" />
          <h3 className="font-medium text-gray-600 mb-2">سفارشی یافت نشد</h3>
          <p className="text-sm text-gray-500">
            {searchTerm || statusFilter !== "all"
              ? "فیلتر را تغییر دهید"
              : "سفارش امروزی وجود ندارد"}
          </p>
        </div>
      )}

      {/* Upload Modal */}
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

export default Orders;