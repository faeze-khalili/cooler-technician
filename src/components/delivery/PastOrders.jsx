import React, { useEffect, useState, useMemo, useCallback } from "react";
import DataTable from "react-data-table-component";
import { useDispatch } from "react-redux";
import { fetchPastOrders } from "../../redux/courier/courierThunks";
import OrderDetailsModal from "./OrderDetailsModal";
import DeliveryConfirmModal from "./DeliveryStatusModal";
import { FaSearch, FaListAlt, FaEye, FaCheck, FaTruck } from "react-icons/fa";

const PastOrdersTable = () => {
  const dispatch = useDispatch();

  // States اصلی
  const [data, setData] = useState([]);
  const [totalRows, setTotalRows] = useState(0);
  const [perPage, setPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [isMobile, setIsMobile] = useState(false);

  // States برای مودال‌ها
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [showDeliveryModal, setShowDeliveryModal] = useState(false);
  
  // State برای تحویل‌شده‌ها
  const [deliveredIds, setDeliveredIds] = useState([]);

  // Constants برای localStorage
  const STORAGE_KEYS = {
    DELIVERED_IDS: "delivered_order_ids"
  };

  const TOAST_IDS = {
    SUCCESS: "delivery_success"
  };

  // تشخیص اندازه صفحه
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);

    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  // بارگیری IDs تحویل‌شده از localStorage
  useEffect(() => {
    const savedIds = localStorage.getItem(STORAGE_KEYS.DELIVERED_IDS);
    if (savedIds) {
      setDeliveredIds(JSON.parse(savedIds));
    }
  }, []);

  // تابع دریافت داده‌ها
  const fetchData = async (page, pageSize = perPage) => {
    setLoading(true);
    try {
      const result = await dispatch(fetchPastOrders({ page, pageSize }));
      const payload = result.payload;
      setData(payload.items);
      setTotalRows(payload.totalCount);
    } catch (err) {
      console.error("خطا در بارگیری سفارشات:", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData(currentPage, perPage);
  }, [currentPage, perPage, dispatch]);

  // Handlers
  const handlePageChange = (page) => setCurrentPage(page);
  const handlePerRowsChange = (newPerPage, page) => {
    setPerPage(newPerPage);
    setCurrentPage(page);
  };

  // فیلتر داده‌ها
  const filteredData = useMemo(() => {
    if (!searchText.trim()) return data;
    return data.filter((item) =>
      Object.values(item).some((val) =>
        String(val).toLowerCase().includes(searchText.toLowerCase())
      )
    );
  }, [searchText, data]);

  // ماسک کردن شماره تلفن
  const maskPhoneNumber = (phone) => {
    if (!phone || phone.length < 7) return phone;
    return phone.slice(0, 3) + "****" + phone.slice(-3);
  };

  // تابع نمایش toast (فرضی)
  const showToastOnce = (message, type, id) => {
    // پیاده‌سازی toast notification
    console.log(`Toast: ${message} (${type})`);
  };

  // Handle تحویل موفق
  const handleDeliverSuccess = useCallback((id) => {
    // حذف از استیت تحویل‌شده‌ها
    setDeliveredIds((prev) => {
      const updated = [...prev, id];
      localStorage.setItem(STORAGE_KEYS.DELIVERED_IDS, JSON.stringify(updated));
      return updated;
    });

    // تایید نهایی و بستن مودال
    setShowDeliveryModal(false);
    showToastOnce("✅ تحویل با موفقیت ثبت شد", "success", TOAST_IDS.SUCCESS);
  }, []);

  // تابع باز کردن مودال جزئیات
  const openDetailsModal = (orderId) => {
    setSelectedOrderId(orderId);
    setModalOpen(true);
  };

  // تابع باز کردن مودال تغییر وضعیت
  const openDeliveryModal = (orderId) => {
    setSelectedOrderId(orderId);
    setShowDeliveryModal(true);
  };

  // تشخیص وضعیت تحویل
  const isDelivered = (row) => {
    return row.Status?.Title === "تحویل شده" || deliveredIds.includes(row.Id);
  };

  // ستون‌های موبایل
  const mobileColumns = [
    {
      name: "اطلاعات سفارش",
      grow: 1,
      cell: (row) => (
        <div className="py-3 w-full min-w-0">
          <div className="flex justify-between items-start mb-2 gap-2">
            <div className="flex-1 min-w-0">
              <div className="font-bold text-sm text-blue-800 mb-1">#{row.Id}</div>
              <div className="text-xs text-gray-600 truncate">{row.CustomerName}</div>
            </div>
            <span
              className={`px-2 py-1 rounded-full font-semibold text-xs whitespace-nowrap flex-shrink-0 ${
                isDelivered(row)
                  ? "bg-green-200 text-green-800"
                  : "bg-yellow-200 text-yellow-800"
              }`}
            >
              {isDelivered(row) ? "تحویل شده" : row.Status?.Title || "در انتظار"}
            </span>
          </div>

          <div className="text-xs text-gray-600 mb-3 space-y-1">
            <div className="truncate pr-2 border-r-2 border-gray-200 text-wrap">
              {row.Address}
            </div>
            <div 
              className="truncate pr-2" 
              style={{ direction: "ltr", textAlign: "left" }}
            >
               {maskPhoneNumber(row.CustomerPhone)}
            </div>
            <div className="truncate pr-2">{row.DeliveryTimeDisplay}</div>
          </div>

          <div className="flex justify-between items-center pt-2 border-t border-gray-100 gap-2">
            <div className="flex gap-1">
              {!isDelivered(row) && (
                <button
                  onClick={() => openDeliveryModal(row.Id)}
                  className="text-xs px-2 py-1.5 bg-green-600 text-white rounded-full hover:bg-green-700 transition flex items-center gap-1 flex-shrink-0"
                  title="تغییر وضعیت به تحویل شده"
                >
                  <FaCheck className="text-xs" />
                  <span className="hidden xs:inline">تحویل</span>
                </button>
              )}
              <button
                onClick={() => openDetailsModal(row.Id)}
                className="text-xs px-2 py-1.5 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition flex items-center gap-1 flex-shrink-0"
              >
                <FaEye className="text-xs" />
                <span className="hidden xs:inline">مشاهده</span>
              </button>
            </div>
          </div>
        </div>
      ),
    },
  ];

  // ستون‌های تبلت
  const tabletColumns = [
    {
      name: "سفارش",
      selector: (row) => row.Id,
      sortable: true,
      width: "80px",
      center: true,
      cell: (row) => (
        <div className="text-sm font-bold text-blue-800">#{row.Id}</div>
      ),
    },
    {
      name: "مشتری",
      selector: (row) => row.CustomerName,
      sortable: true,
      wrap: true,
      minWidth: "120px",
      cell: (row) => (
        <div className="text-xs">
          <div className="font-semibold truncate">{row.CustomerName}</div>
          <div 
            className="text-gray-500 truncate" 
            style={{ direction: "ltr", textAlign: "left" }}
          >
            {maskPhoneNumber(row.CustomerPhone)}
          </div>
        </div>
      ),
    },
    {
      name: "آدرس و زمان",
      wrap: true,
      sortable: true,
      minWidth: "180px",
      cell: (row) => (
        <div className="text-xs space-y-1">
          <div className="truncate">{row.Address}</div>
          <div className="text-gray-500 truncate">{row.DeliveryTimeDisplay}</div>
        </div>
      ),
    },
    {
      name: "وضعیت",
      selector: (row) => row.Status?.Title,
      sortable: true,
      width: "100px",
      center: true,
      cell: (row) => (
        <span
          className={`px-2 py-1 rounded-full font-semibold text-xs whitespace-nowrap ${
            isDelivered(row)
              ? "bg-green-200 text-green-800"
              : "bg-yellow-200 text-yellow-800"
          }`}
        >
          {isDelivered(row) ? "تحویل شده" : row.Status?.Title || "در انتظار"}
        </span>
      ),
    },
    {
      name: "عملیات",
      button: true,
      width: "120px",
      center: true,
      cell: (row) => (
        <div className="flex gap-1">
          {!isDelivered(row) && (
            <button
              onClick={() => openDeliveryModal(row.Id)}
              className="text-xs p-1.5 bg-green-600 text-white rounded hover:bg-green-700 transition"
              title="تغییر وضعیت"
            >
              <FaCheck />
            </button>
          )}
          <button
            onClick={() => openDetailsModal(row.Id)}
            className="text-xs p-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            title="مشاهده جزئیات"
          >
            <FaEye />
          </button>
        </div>
      ),
    },
  ];

  // ستون‌های دسکتاپ
  const desktopColumns = [
    {
      name: "کد سفارش",
      selector: (row) => row.Id,
      sortable: true,
      width: "100px",
      center: true,
      cell: (row) => (
        <div className="font-bold text-blue-800">#{row.Id}</div>
      ),
    },
    {
      name: "نام مشتری",
      selector: (row) => row.CustomerName,
      sortable: true,
      wrap: true,
      minWidth: "140px",
    },
    {
      name: "آدرس",
      selector: (row) => row.Address,
      wrap: true,
      sortable: true,
      minWidth: "200px",
    },
    {
      name: "شماره تماس",
      cell: (row) => (
        <div style={{ direction: "ltr", textAlign: "left", width: "100%" }}>
          {maskPhoneNumber(row.CustomerPhone)}
        </div>
      ),
      sortable: true,
      wrap: true,
      width: "130px",
    },
    {
      name: "زمان تحویل",
      selector: (row) => row.DeliveryTimeDisplay,
      wrap: true,
      sortable: true,
      width: "140px",
    },
    {
      name: "وضعیت",
      selector: (row) => row.Status?.Title,
      sortable: true,
      width: "120px",
      center: true,
      cell: (row) => (
        <span
          className={`px-3 py-1 rounded-full font-semibold text-xs tracking-wide whitespace-nowrap ${
            isDelivered(row)
              ? "bg-green-200 text-green-800"
              : "bg-yellow-200 text-yellow-800"
          }`}
        >
          {isDelivered(row) ? "تحویل شده" : row.Status?.Title || "در انتظار"}
        </span>
      ),
    },
    {
      name: "عملیات",
      button: true,
      width: "180px",
      center: true,
      cell: (row) => (
        <div className="flex gap-2 justify-center">
          {!isDelivered(row) && (
            <button
              onClick={() => openDeliveryModal(row.Id)}
              className="text-xs px-3 py-1.5 bg-green-600 text-white rounded hover:bg-green-700 transition flex items-center gap-1"
              title="تغییر وضعیت به تحویل شده"
            >
              <FaCheck />
              تحویل
            </button>
          )}
          <button
            onClick={() => openDetailsModal(row.Id)}
            className="text-xs px-3 py-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 transition flex items-center gap-1"
          >
            <FaEye />
            مشاهده
          </button>
        </div>
      ),
    },
  ];

  // انتخاب ستون بر اساس اندازه صفحه
  const getColumns = () => {
    if (isMobile) return mobileColumns;
    if (window.innerWidth < 1024) return tabletColumns;
    return desktopColumns;
  };

  // استایل‌های سفارشی
  const customStyles = {
    table: {
      style: {
        borderRadius: "0.5rem",
        overflow: "hidden",
        boxShadow: "0 0 10px rgba(0,0,0,0.05)",
        width: "100%",
      },
    },
    tableWrapper: {
      style: {
        display: 'table',
        width: "100%",
      },
    },
    rows: {
      style: {
        fontSize: isMobile ? "13px" : "14px",
        minHeight: isMobile ? "auto" : "52px",
        borderBottom: "1px solid #e2e8f0",
        width: "100%",
        "&:hover": {
          backgroundColor: "#f8fafc",
        },
      },
    },
    headCells: {
      style: {
        backgroundColor: "#f1f5f9",
        fontWeight: "600",
        fontSize: isMobile ? "12px" : "13px",
        color: "#1e293b",
        borderBottom: "2px solid #e2e8f0",
        borderRight: "1px solid #e2e8f0",
        padding: isMobile ? "12px 8px" : "16px 12px",
      },
    },
    cells: {
      style: {
        borderRight: "1px solid #e2e8f0",
        padding: isMobile ? "12px 8px" : "16px 12px",
        wordBreak: "break-word",
      },
    },
    pagination: {
      style: {
        borderTop: "1px solid #e2e8f0",
        fontSize: "13px",
        padding: isMobile ? "12px 8px" : "16px 12px",
      },
    },
  };

  return (
    <div className="w-full max-w-full mx-auto px-2 sm:px-4 lg:px-6 py-4 sm:py-6 space-y-6 overflow-hidden bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 min-h-screen">
      {/* Header - بهبود یافته */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div className="flex items-center gap-3 text-xl sm:text-2xl font-bold text-gray-800">
          <div className="p-2 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl shadow-lg">
            <FaTruck className="text-white text-lg sm:text-xl" />
          </div>
          <div>
            <div className="hidden sm:inline bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              لیست سفارشات پیشین
            </div>
            <div className="sm:hidden bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent truncate">
              سفارشات پیشین
            </div>
            <div className="text-xs text-gray-500 font-normal mt-1">
              مدیریت و پیگیری سفارشات
            </div>
          </div>
        </div>

        <div className="w-full sm:w-80 lg:w-96 relative group">
          <FaSearch className="absolute top-2.5 sm:top-3 right-3 text-gray-400 text-sm group-focus-within:text-blue-500 transition-colors" />
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="جستجو در سفارشات..."
            className="w-full pr-8 sm:pr-10 py-2.5 pl-4 text-sm border-2 border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:border-gray-300 bg-gray-50 focus:bg-white"
          />
          {searchText && (
            <button
              onClick={() => setSearchText("")}
              className="absolute top-2.5 sm:top-3 left-3 text-gray-400 hover:text-red-500 transition-colors"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Stats Cards - بهبود یافته */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* کل سفارشات */}
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-3 sm:p-4 rounded-xl border border-blue-200 shadow-sm hover:shadow-md transition-all duration-300 group">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs sm:text-sm text-blue-700 font-medium">کل سفارشات</div>
            <div className="p-2 bg-blue-600 rounded-lg group-hover:scale-110 transition-transform duration-300">
              <FaListAlt className="text-white text-sm sm:text-base" />
            </div>
          </div>
          <div className="text-lg sm:text-2xl font-bold text-blue-800">{totalRows.toLocaleString()}</div>
          <div className="text-xs text-blue-600 mt-1">مجموع کل</div>
        </div>

        {/* تحویل شده */}
        <div className="bg-gradient-to-r from-green-50 to-green-100 p-3 sm:p-4 rounded-xl border border-green-200 shadow-sm hover:shadow-md transition-all duration-300 group">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs sm:text-sm text-green-700 font-medium">تحویل شده</div>
            <div className="p-2 bg-green-600 rounded-lg group-hover:scale-110 transition-transform duration-300">
              <FaCheck className="text-white text-sm sm:text-base" />
            </div>
          </div>
          <div className="text-lg sm:text-2xl font-bold text-green-800">
            {data.filter(row => isDelivered(row)).length.toLocaleString()}
          </div>
          <div className="text-xs text-green-600 mt-1">تکمیل شده</div>
        </div>

        {/* در انتظار */}
        <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 p-3 sm:p-4 rounded-xl border border-yellow-200 shadow-sm hover:shadow-md transition-all duration-300 group">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs sm:text-sm text-yellow-700 font-medium">در انتظار</div>
            <div className="p-2 bg-yellow-600 rounded-lg group-hover:scale-110 transition-transform duration-300">
              <FaTruck className="text-white text-sm sm:text-base" />
            </div>
          </div>
          <div className="text-lg sm:text-2xl font-bold text-yellow-800">
            {data.filter(row => !isDelivered(row)).length.toLocaleString()}
          </div>
          <div className="text-xs text-yellow-600 mt-1">باقیمانده</div>
        </div>

        {/* صفحه فعلی */}
        <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-3 sm:p-4 rounded-xl border border-purple-200 shadow-sm hover:shadow-md transition-all duration-300 group">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs sm:text-sm text-purple-700 font-medium">صفحه فعلی</div>
            <div className="p-2 bg-purple-600 rounded-lg group-hover:scale-110 transition-transform duration-300">
              <FaSearch className="text-white text-sm sm:text-base" />
            </div>
          </div>
          <div className="text-lg sm:text-2xl font-bold text-purple-800">{currentPage}</div>
          <div className="text-xs text-purple-600 mt-1">از {Math.ceil(totalRows / perPage)}</div>
        </div>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden w-full">
        <div className="overflow-x-auto">
          <DataTable
            columns={getColumns()}
            data={filteredData}
            progressPending={loading}
            pagination
            paginationServer
            paginationTotalRows={totalRows}
            paginationDefaultPage={currentPage}
            onChangePage={handlePageChange}
            onChangeRowsPerPage={handlePerRowsChange}
            responsive={true}
            highlightOnHover
            striped={!isMobile}
            customStyles={customStyles}
            paginationPerPage={isMobile ? 5 : 10}
            paginationRowsPerPageOptions={
              isMobile ? [5, 10, 15] : [10, 20, 30, 50]
            }
            noDataComponent={
              <div className="text-center py-16">
                <div className="flex justify-center mb-6">
                  <div className="p-4 bg-gray-100 rounded-full">
                    <FaListAlt className="text-4xl text-gray-400" />
                  </div>
                </div>
                <div className="text-xl font-semibold text-gray-700 mb-2">سفارشی پیدا نشد</div>
                <div className="text-sm text-gray-500 max-w-md mx-auto">
                  {searchText 
                    ? `نتیجه‌ای برای "${searchText}" پیدا نشد. جستجوی دیگری امتحان کنید.`
                    : "هنوز سفارشی در این بخش ثبت نشده است. سفارشات جدید به صورت خودکار اینجا نمایش داده می‌شوند."
                  }
                </div>
                {searchText && (
                  <button
                    onClick={() => setSearchText("")}
                    className="mt-4 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center gap-2"
                  >
                    <FaSearch className="text-xs" />
                    پاک کردن جستجو
                  </button>
                )}
              </div>
            }
            progressComponent={
              <div className="flex justify-center items-center py-16">
                <div className="flex flex-col items-center gap-4">
                  <div className="relative">
                    <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-200"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                      <FaTruck className="text-blue-600 text-lg animate-pulse" />
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-base font-medium text-gray-700 mb-1">در حال بارگیری سفارشات...</div>
                    <div className="text-sm text-gray-500">لطفا صبر کنید</div>
                  </div>
                </div>
              </div>
            }
          />
        </div>
      </div>

      {/* Modal for Order Details */}
      {modalOpen && selectedOrderId && (
        <OrderDetailsModal
          orderId={selectedOrderId}
          onClose={() => {
            setModalOpen(false);
            setSelectedOrderId(null);
          }}
        />
      )}

      {/* Modal for Delivery Status Change */}
      {showDeliveryModal && selectedOrderId && (
        <DeliveryConfirmModal
          requestId={selectedOrderId}
          onClose={() => {
            setShowDeliveryModal(false);
            setSelectedOrderId(null);
          }}
          onSuccess={() => handleDeliverSuccess(selectedOrderId)}
        />
      )}
    </div>
  );
};

export default PastOrdersTable;