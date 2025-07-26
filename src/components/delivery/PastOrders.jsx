import React, { useEffect, useState, useMemo } from "react";
import DataTable from "react-data-table-component";
import { useDispatch } from "react-redux";
import { fetchPastOrders } from "../../redux/courier/courierThunks";
import OrderDetailsModal from "./OrderDetailsModal";
import { FaSearch, FaListAlt, FaEye } from "react-icons/fa";

const PastOrdersTable = () => {
  const dispatch = useDispatch();

  const [data, setData] = useState([]);
  const [totalRows, setTotalRows] = useState(0);
  const [perPage, setPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [isMobile, setIsMobile] = useState(false);

  // تشخیص اندازه صفحه - threshold کمتر برای تشخیص بهتر موبایل
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768); // تغییر از 1028 به 768
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);

    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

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
  }, [currentPage, perPage]);

  const handlePageChange = (page) => setCurrentPage(page);
  const handlePerRowsChange = (newPerPage, page) => {
    setPerPage(newPerPage);
    setCurrentPage(page);
  };

  const filteredData = useMemo(() => {
    if (!searchText.trim()) return data;
    return data.filter((item) =>
      Object.values(item).some((val) =>
        String(val).toLowerCase().includes(searchText.toLowerCase())
      )
    );
  }, [searchText, data]);

  const maskPhoneNumber = (phone) => {
    if (!phone || phone.length < 7) return phone;
    return phone.slice(0, 3) + "****" + phone.slice(-3);
  };

  // ستون‌های موبایل (بهبود یافته)
  const mobileColumns = [
    {
      name: "اطلاعات سفارش",
      grow: 1,
      cell: (row) => (
        <div className="py-3 w-full min-w-0"> {/* min-w-0 اضافه شد */}
          <div className="flex justify-between items-start mb-2 gap-2">
            <div className="flex-1 min-w-0"> {/* min-w-0 و flex-1 اضافه شد */}
              <div className="font-bold text-sm text-blue-800 mb-1">#{row.Id}</div>
              <div className="text-xs text-gray-600 truncate">{row.CustomerName}</div>
            </div>
            <span
              className={`px-2 py-1 rounded-full font-semibold text-xs whitespace-nowrap flex-shrink-0 ${
                row.Status?.Title === "تحویل شده"
                  ? "bg-green-200 text-green-800"
                  : "bg-yellow-200 text-yellow-800"
              }`}
            >
              {row.Status?.Title || "نامشخص"}
            </span>
          </div>

          <div className="text-xs text-gray-600 mb-3 space-y-1">
            <div className="truncate pr-2 border-r-2 border-gray-200 text-wrap">{row.Address}</div>
            <div 
              className="truncate pr-2" 
              style={{ direction: "ltr", textAlign: "left" }}
            >
               {maskPhoneNumber(row.CustomerPhone)}
            </div>
            <div className="truncate pr-2"> {row.DeliveryTimeDisplay}</div>
          </div>

          <div className="flex justify-between items-center pt-2 border-t border-gray-100">
            {/* <div className="text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded">
              {(row.RequestSummery || []).length} خدمت
            </div> */}
            <button
              onClick={() => {
                setSelectedOrderId(row.Id);
                setModalOpen(true);
              }}
              className="text-xs px-3 py-1.5 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition flex items-center gap-1 flex-shrink-0"
            >
              <FaEye className="text-xs" />
              مشاهده
            </button>
          </div>
        </div>
      ),
    },
  ];

  // ستون‌های تبلت (متوسط)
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
          <div className="text-gray-500 truncate" style={{ direction: "ltr", textAlign: "left" }}>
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
            row.Status?.Title === "تحویل شده"
              ? "bg-green-200 text-green-800"
              : "bg-yellow-200 text-yellow-800"
          }`}
        >
          {row.Status?.Title || "نامشخص"}
        </span>
      ),
    },
    {
      name: "عملیات",
      button: true,
      width: "80px",
      center: true,
      cell: (row) => (
        <button
          onClick={() => {
            setSelectedOrderId(row.Id);
            setModalOpen(true);
          }}
          className="text-xs p-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          title="مشاهده جزئیات"
        >
          <FaEye />
        </button>
      ),
    },
  ];

  // ستون‌های دسکتاپ (کامل)
  const desktopColumns = [
    {
      name: "کد سفارش",
      selector: (row) => row.Id,
      sortable: true,
      width: "100px",
      center: true,
    },
    {
      name: "نام مشتری",
      selector: (row) => row.CustomerName,
      sortable: true,
      wrap: true,
      minWidth: "120px",
    },
    {
      name: "آدرس",
      selector: (row) => row.Address,
      wrap: true,
      sortable: true,
      minWidth: "220px",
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
      width: "120px",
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
          className={`px-2 py-1 rounded-full font-semibold text-xs tracking-wide whitespace-nowrap ${
            row.Status?.Title === "تحویل شده"
              ? "bg-green-200 text-green-800"
              : "bg-yellow-200 text-yellow-800"
          }`}
        >
          {row.Status?.Title || "نامشخص"}
        </span>
      ),
    },
    {
      name: "جزئیات",
      button: true,
      width: "150px",
      center: true,
      cell: (row) => (
        <button
          onClick={() => {
            setSelectedOrderId(row.Id);
            setModalOpen(true);
          }}
          className="text-xs px-2 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition flex items-center gap-1"
        >
          <FaEye />
          مشاهده
        </button>
      ),
    },
  ];

  // انتخاب ستون بر اساس اندازه صفحه
  const getColumns = () => {
    if (isMobile) return mobileColumns;
    if (window.innerWidth < 1024) return tabletColumns; // تبلت
    return desktopColumns; // دسکتاپ
  };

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
        fontSize: isMobile ? "13px" : "12px",
        minHeight: isMobile ? "auto" : "48px",
        borderBottom: "1px solid #e2e8f0",
        width: "100%", 
        "&:hover": {
          backgroundColor: "#f8fafc",
        },
      },
    },
    headCells: {
      style: {
        backgroundColor: "#f8fafc",
        fontWeight: "600",
        fontSize: isMobile ? "12px" : "11px",
        color: "#1e293b",
        borderBottom: "2px solid #e2e8f0",
        borderRight: "1px solid #e2e8f0",
        padding: isMobile ? "8px 4px" : "12px",
      },
    },
    cells: {
      style: {
        borderRight: "1px solid #e2e8f0",
        padding: isMobile ? "8px 4px" : "12px", 
        wordBreak: "break-word", 
        
      },
    },
    pagination: {
      style: {
        borderTop: "1px solid #e2e8f0",
        fontSize: "12px",
        padding: isMobile ? "8px 4px" : "16px", 
      },
    },
  };

  return (
    <div className="w-full max-w-full mx-auto px-2 sm:px-4 py-4 sm:py-6 space-y-4 sm:space-y-6 overflow-hidden"> {/* max-w-full و overflow-hidden اضافه شد */}
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <div className="flex items-center gap-2 text-lg sm:text-xl font-bold text-blue-800">
          <FaListAlt className="text-blue-500 flex-shrink-0" />
          <span className="hidden sm:inline">لیست سفارشات پیشین</span>
          <span className="sm:hidden truncate">سفارشات پیشین</span>
        </div>

        <div className="w-full sm:w-80 relative">
          <FaSearch className="absolute top-2.5 sm:top-3 right-3 text-gray-400 text-sm" />
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="جستجو در سفارشات..."
            className="w-full pr-8 sm:pr-10 py-2 pl-4 text-sm border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          />
        </div>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden w-full"> {/* w-full اضافه شد */}
        <div className="overflow-x-auto"> {/* wrapper برای اسکرول افقی اضافه شد */}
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
              <div className="text-sm text-gray-500 py-8 text-center">
                <div className="text-4xl mb-2">📋</div>
                <div>سفارشی پیدا نشد</div>
              </div>
            }
            progressComponent={
              <div className="flex justify-center items-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              </div>
            }
          />
        </div>
      </div>

      {/* Modal */}
      {modalOpen && (
        <OrderDetailsModal
          orderId={selectedOrderId}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
};

export default PastOrdersTable;