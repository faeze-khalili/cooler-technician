// import React, { useEffect, useState, useMemo } from "react";
// import DataTable from "react-data-table-component";
// import { useDispatch } from "react-redux";
// import { fetchPastOrders } from "../../redux/courier/courierThunks";
// import OrderDetailsModal from "./OrderDetailsModal";
// import { FaSearch, FaListAlt } from "react-icons/fa";

// const PastOrdersTable = () => {
//   const dispatch = useDispatch();

//   const [data, setData] = useState([]);
//   const [totalRows, setTotalRows] = useState(0);
//   const [perPage, setPerPage] = useState(10);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [loading, setLoading] = useState(false);
//   const [selectedOrderId, setSelectedOrderId] = useState(null);
//   const [modalOpen, setModalOpen] = useState(false);
//   const [searchText, setSearchText] = useState("");

//   const fetchData = async (page, pageSize = perPage) => {
//     setLoading(true);
//     try {
//       const result = await dispatch(fetchPastOrders({ page, pageSize }));
//       const payload = result.payload;
//       setData(payload.items);
//       setTotalRows(payload.totalCount);
//     } catch (err) {
//       console.error("خطا در بارگیری سفارشات:", err);
//     }
//     setLoading(false);
//   };

//   useEffect(() => {
//     fetchData(currentPage, perPage);
//   }, [currentPage, perPage]);

//   const handlePageChange = (page) => setCurrentPage(page);
//   const handlePerRowsChange = (newPerPage, page) => {
//     setPerPage(newPerPage);
//     setCurrentPage(page);
//   };

//   const filteredData = useMemo(() => {
//     if (!searchText.trim()) return data;
//     return data.filter((item) =>
//       Object.values(item).some((val) =>
//         String(val).toLowerCase().includes(searchText.toLowerCase())
//       )
//     );
//   }, [searchText, data]);

//   const columns = [
//     { name: "کد سفارش", selector: (row) => row.Id, sortable: true, grow: 0.5 },
//     {
//       name: "نام مشتری",
//       selector: (row) => row.CustomerName,
//       sortable: true,
//       wrap: true,
//       grow: 1,
//     },
//     {
//       name: "آدرس",
//       selector: (row) => row.Address,
//       wrap: true,
//       sortable: true,
//       grow: 2,
//     },
//     {
//       name: "شماره تماس",
//       selector: (row) => row.CustomerPhone,
//       sortable: true,
//       wrap: true,
//       grow: 1,
//     },
//     {
//       name: "زمان تحویل",
//       selector: (row) => row.DeliveryTimeDisplay,
//       wrap: true,
//       sortable: true,
//       grow: 1,
//     },
//     {
//       name: "وضعیت",
//       selector: (row) => row.Status?.Title,
//       sortable: true,
//       grow: 1,
//       cell: (row) => (
//         <span
//           className={`px-2 py-1 rounded-full font-semibold text-xs tracking-wide ${
//             row.Status?.Title === "تحویل شده"
//               ? "bg-green-200 text-green-800"
//               : "bg-yellow-200 text-yellow-800"
//           }`}
//         >
//           {row.Status?.Title || "نامشخص"}
//         </span>
//       ),
//     },
//     {
//       name: "خلاصه خدمات",
//       grow: 2.5,
//       cell: (row) => (
//         <div className="text-[11px] text-gray-700 space-y-1 leading-5">
//           {(row.RequestSummery || []).map((item) => (
//             <div key={item.CoolerUnitId}>
//               <div className="font-semibold text-blue-800">
//                 {item.CoolerUnitTitle} × {item.CoolerUnitCount}
//               </div>
//               <ul className="list-disc pr-4">
//                 {item.Service?.map((s) => (
//                   <li key={s.Id}>
//                     {s.ServiceTitle} × {s.ServiceCount}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           ))}
//         </div>
//       ),
//     },
//     {
//       name: "جزئیات",
//       button: true,
//       grow: 0.5,
//       cell: (row) => (
//         <button
//           onClick={() => {
//             setSelectedOrderId(row.Id);
//             setModalOpen(true);
//           }}
//           className="text-xs px-2 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
//         >
//           مشاهده
//         </button>
//       ),
//     },
//   ];

//   const customStyles = {
//     table: {
//       style: {
//         borderRadius: "0.5rem",
//         overflow: "hidden",
//         boxShadow: "0 0 10px rgba(0,0,0,0.05)",
//       },
//     },
//     rows: {
//       style: {
//         fontSize: "12px",
//         minHeight: "48px",
//         borderBottom: "1px solid #e2e8f0",
//       },
//     },
//     headCells: {
//       style: {
//         backgroundColor: "#f8fafc",
//         fontWeight: "600",
//         fontSize: "11px",
//         color: "#1e293b",
//         borderBottom: "1px solid #e2e8f0",
//         borderRight: "1px solid #e2e8f0",
//       },
//     },
//     cells: {
//       style: {
//         borderRight: "1px solid #e2e8f0",
//         paddingTop: "0.75rem",
//         paddingBottom: "0.75rem",
//       },
//     },
//   };

//   return (
//     <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
//       <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
//         <div className="flex items-center gap-2 text-xl font-bold text-blue-800">
//           <FaListAlt className="text-blue-500" />
//           لیست سفارشات گذشته
//         </div>

//         <div className="w-full sm:w-80 relative">
//           <FaSearch className="absolute top-3 right-3 text-gray-400" />
//           <input
//             type="text"
//             value={searchText}
//             onChange={(e) => setSearchText(e.target.value)}
//             placeholder="جستجو در سفارشات..."
//             className="w-full pr-10 py-2 pl-4 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
//           />
//         </div>
//       </div>

//       <div className="bg-white rounded-lg shadow-sm border border-gray-200">
//         <DataTable
//           columns={columns}
//           data={filteredData}
//           progressPending={loading}
//           pagination
//           paginationServer
//           paginationTotalRows={totalRows}
//           paginationDefaultPage={currentPage}
//           onChangePage={handlePageChange}
//           onChangeRowsPerPage={handlePerRowsChange}
//           responsive
//           highlightOnHover
//           striped
//           customStyles={customStyles}
//           noDataComponent={
//             <div className="text-sm text-gray-500 py-4">سفارشی پیدا نشد ❗</div>
//           }
//         />
//       </div>

//       {modalOpen && (
//         <OrderDetailsModal
//           orderId={selectedOrderId}
//           onClose={() => setModalOpen(false)}
//         />
//       )}
//     </div>
//   );
// };

// export default PastOrdersTable;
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

  // تشخیص اندازه صفحه
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 1028);
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    
    return () => window.removeEventListener('resize', checkScreenSize);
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

  // ستون‌های موبایل (ساده شده)
  const mobileColumns = [
    {
      name: "اطلاعات سفارش",
      grow: 1,
      cell: (row) => (
        <div className="py-2 w-full">
          <div className="flex justify-between items-start mb-2">
            <div>
              <div className="font-bold text-sm text-blue-800">#{row.Id}</div>
              <div className="text-xs text-gray-600">{row.CustomerName}</div>
            </div>
            <span
              className={`px-2 py-1 rounded-full font-semibold text-xs ${
                row.Status?.Title === "تحویل شده"
                  ? "bg-green-200 text-green-800"
                  : "bg-yellow-200 text-yellow-800"
              }`}
            >
              {row.Status?.Title || "نامشخص"}
            </span>
          </div>
          
          <div className="text-xs text-gray-600 mb-2">
            <div className="truncate">{row.Address}</div>
            <div>{row.CustomerPhone}</div>
            <div>{row.DeliveryTimeDisplay}</div>
          </div>

          <div className="flex justify-between items-center">
            <div className="text-xs text-gray-500">
              {(row.RequestSummery || []).length} خدمت
            </div>
            <button
              onClick={() => {
                setSelectedOrderId(row.Id);
                setModalOpen(true);
              }}
              className="text-xs px-3 py-1 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition flex items-center gap-1"
            >
              <FaEye className="text-xs" />
              مشاهده
            </button>
          </div>
        </div>
      ),
    },
  ];

  // ستون‌های دسکتاپ (کامل)
  const desktopColumns = [
    { 
      name: "کد سفارش", 
      selector: (row) => row.Id, 
      sortable: true, 
      width: "80px",
      center: true 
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
      minWidth: "200px",
    },
    {
      name: "شماره تماس",
      selector: (row) => row.CustomerPhone,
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
      name: "خلاصه خدمات",
      minWidth: "250px",
      cell: (row) => (
        <div className="text-xs text-gray-700 space-y-1 leading-4 py-2">
          {(row.RequestSummery || []).map((item) => (
            <div key={item.CoolerUnitId}>
              <div className="font-semibold text-blue-800">
                {item.CoolerUnitTitle} × {item.CoolerUnitCount}
              </div>
              <ul className="list-disc pr-4">
                {item.Service?.map((s) => (
                  <li key={s.Id}>
                    {s.ServiceTitle} × {s.ServiceCount}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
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

  const customStyles = {
    table: {
      style: {
        borderRadius: "0.5rem",
        overflow: "hidden",
        boxShadow: "0 0 10px rgba(0,0,0,0.05)",
      },
    },
    rows: {
      style: {
        fontSize: isMobile ? "13px" : "12px",
        minHeight: isMobile ? "auto" : "48px",
        borderBottom: "1px solid #e2e8f0",
        '&:hover': {
          backgroundColor: '#f8fafc',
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
        padding: isMobile ? "8px" : "12px",
      },
    },
    cells: {
      style: {
        borderRight: "1px solid #e2e8f0",
        padding: isMobile ? "8px" : "12px",
      },
    },
    pagination: {
      style: {
        borderTop: "1px solid #e2e8f0",
        fontSize: "12px",
      },
    },
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-2 sm:px-4 py-4 sm:py-6 space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-lg sm:text-xl font-bold text-blue-800">
          <FaListAlt className="text-blue-500" />
          <span className="hidden sm:inline">لیست سفارشات گذشته</span>
          <span className="sm:hidden">سفارشات گذشته</span>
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
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <DataTable
          columns={isMobile ? mobileColumns : desktopColumns}
          data={filteredData}
          progressPending={loading}
          pagination
          paginationServer
          paginationTotalRows={totalRows}
          paginationDefaultPage={currentPage}
          onChangePage={handlePageChange}
          onChangeRowsPerPage={handlePerRowsChange}
          responsive
          highlightOnHover
          striped={!isMobile}
          customStyles={customStyles}
          paginationPerPage={isMobile ? 5 : 10}
          paginationRowsPerPageOptions={isMobile ? [5, 10, 15] : [10, 20, 30, 50]}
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