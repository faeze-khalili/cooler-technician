// import React, { useEffect, useState, useCallback } from "react";
// import DataGrid, {
//   Column,
//   SearchPanel,
//   Paging,
//   Pager,
//   ColumnChooser,
//   Selection,
//   HeaderFilter,
//   LoadPanel,
// } from "devextreme-react/data-grid";
// import Button from "devextreme-react/button";
// import { useDispatch, useSelector } from "react-redux";
// import { fetchPastOrders } from "../../redux/courier/courierThunks";
// import "devextreme/dist/css/dx.light.css";
// import OrderDetailsModal from "./OrderDetailsModal";
// import { BiHistory } from "react-icons/bi";
// import CustomStore from "devextreme/data/custom_store";

// const PastOrders = () => {
//   const dispatch = useDispatch();
//   const { past, totalCount, loadingStates } = useSelector((state) => state.courier);

//   const [pageIndex, setPageIndex] = useState(0);
//   const [pageSize, setPageSize] = useState(10);
//   const [selectedOrderId, setSelectedOrderId] = useState(null);
//   const [isModalVisible, setIsModalVisible] = useState(false);

//   // گرفتن داده از API با تغییر صفحه یا اندازه صفحه
//   const loadData = useCallback(() => {
//     dispatch(fetchPastOrders({ page: pageIndex + 1, pageSize }));
//   }, [dispatch, pageIndex, pageSize]);

//   useEffect(() => {
//     loadData();
//   }, [loadData]);

//   const handleViewDetails = (orderId) => {
//     setSelectedOrderId(orderId);
//     setIsModalVisible(true);
//   };
//   const dataSource = new CustomStore({
//   key: "Id",
//   load: () => {
//     return Promise.resolve({
//       data: past,
//       totalCount,
//     });
//   },
// });

//   return (
//     <div className="max-w-7xl min-w-fit mx-auto bg-white shadow-md rounded-lg p-6 space-y-6">
//       <h1 className="text-xl sm:text-2xl font-bold text-gray-800 flex items-center gap-2">
//         <BiHistory className="text-secondary" />
//         لیست سفارشات گذشته
//       </h1>

//       <DataGrid
//       dataSource={dataSource}
//         keyExpr="Id"
//         showBorders
//         rowAlternationEnabled
//         rtlEnabled
//         columnAutoWidth
//         wordWrapEnabled
//         hoverStateEnabled
//         allowColumnResizing
//         focusedRowEnabled
//         columnHidingEnabled
//         remoteOperations={{ paging: true }}
//         customPaging
//         height="auto"
//         noDataText="❗ سفارشی پیدا نشد"
//         onContentReady={(e) => {
//           if (e.component.pageIndex() !== pageIndex) {
//             e.component.pageIndex(pageIndex);
//           }
//         }}
//         onPagingChange={({ pageIndex: newPageIndex, pageSize: newPageSize }) => {
//           if (newPageSize !== pageSize) {
//             setPageSize(newPageSize);
//             setPageIndex(0); // بازگشت به صفحه اول
//           } else {
//             setPageIndex(newPageIndex);
//           }
//         }}
//         className="min-w-full text-sm sm:text-base"
//       >
//         <LoadPanel enabled={loadingStates.pastOrders === "pending"} />
//         <SearchPanel visible highlightCaseSensitive />
//         <HeaderFilter visible />
//         <ColumnChooser enabled mode="select" />
//         <Selection mode="single" />

//         <Paging enabled pageSize={pageSize} />
//         <Pager
//           visible
//           displayMode="full"
//           showPageSizeSelector
//           allowedPageSizes={[5, 10, 20, 50]}
//           showNavigationButtons
//           showInfo
//         />

//         {/* ستون‌ها */}
//         <Column dataField="Id" caption="کد سفارش" width={100} alignment="center" />
//         <Column dataField="CustomerName" caption="نام مشتری" />
//         <Column dataField="Address" caption="آدرس" />
//         <Column dataField="CustomerPhone" caption="شماره تماس مشتری" />
//         <Column dataField="DeliveryTimeDisplay" caption="زمان تحویل" alignment="center" />
//         <Column
//           dataField="Status.Title"
//           caption="وضعیت"
//           alignment="center"
//           cellRender={({ data }) => (
//             <span
//               className={`text-xs px-2 py-1 rounded-full font-medium ${
//                 data.Status?.Title === "تحویل پیک"
//                   ? "bg-green-100 text-green-700"
//                   : "bg-yellow-100 text-yellow-700"
//               }`}
//             >
//               {data.Status?.Title}
//             </span>
//           )}
//         />
//         <Column
//           caption="عملیات"
//           width={120}
//           cellRender={({ data }) => (
//             <Button
//               text="مشاهده جزئیات"
//               type="default"
//               stylingMode="contained"
//               onClick={() => handleViewDetails(data.Id)}
//             />
//           )}
//         />
//       </DataGrid>

//       {/* Modal */}
//       {isModalVisible && (
//         <OrderDetailsModal
//           orderId={selectedOrderId}
//           onClose={() => setIsModalVisible(false)}
//         />
//       )}
//     </div>
//   );
// };

// export default PastOrders;
// src/pages/PastOrdersTable.jsx
import React, { useEffect, useState, useMemo } from "react";
import DataTable from "react-data-table-component";
import { useDispatch } from "react-redux";
import { fetchPastOrders } from "../../redux/courier/courierThunks";
import OrderDetailsModal from "./OrderDetailsModal";
import { FaSearch, FaListAlt } from "react-icons/fa";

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

  const columns = [
  { name: "کد سفارش", selector: row => row.Id, sortable: true, width: '110px' },
  { name: "نام مشتری", selector: row => row.CustomerName, sortable: true, width: '140px' },
  { name: "آدرس", selector: row => row.Address, wrap: true, sortable: true, grow: 2 }, 
  { name: "شماره تماس", selector: row => row.CustomerPhone, sortable: true, width: '150px' },
  { name: "زمان تحویل", selector: row => row.DeliveryTimeDisplay, wrap: true, sortable: true, width: '160px', grow: 2  },
  {
    name: "وضعیت",
    selector: row => row.Status?.Title,
    sortable: true,
    width: '140px',
    cell: row => (
      <span className={`px-2 py-1 rounded-full font-semibold text-xs tracking-wide ${
        row.Status?.Title === "تحویل پیک"
          ? "bg-green-200 text-green-800"
          : "bg-yellow-200 text-yellow-800"
      }`}>
        {row.Status?.Title || "نامشخص"}
      </span>
    )
  },
  {
    name: "جزئیات",
    button: true,
    width: '120px',
    cell: row => (
      <button
        onClick={() => {
          setSelectedOrderId(row.Id);
          setModalOpen(true);
        }}
        className="text-sm px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow transition-all"
      >
        مشاهده
      </button>
    )
  }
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
        fontSize: "12px",
        minHeight: "48px",
        borderBottom: "1px solid #e2e8f0",
      },
    },
    headCells: {
      style: {
        backgroundColor: "#f8fafc",
        fontWeight: "600",
        fontSize: "11px",
        color: "#1e293b",
        borderBottom: "1px solid #e2e8f0",
        borderRight: "1px solid #e2e8f0",
      },
    },
    cells: {
      style: {
        borderRight: "1px solid #e2e8f0",
        paddingTop: "0.75rem",
        paddingBottom: "0.75rem",
      },
    },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xl font-bold text-blue-800">
          <FaListAlt className="text-blue-500" />
          لیست سفارشات گذشته
        </div>

        <div className="w-full sm:w-80 relative">
          <FaSearch className="absolute top-3 right-3 text-gray-400" />
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="جستجو در سفارشات..."
            className="w-full pr-10 py-2 pl-4 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          />
        </div>
      </div>
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-x-auto">
        <DataTable
          columns={columns}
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
          striped
          customStyles={customStyles}
          noDataComponent={
            <div className="text-sm text-gray-500 py-4">سفارشی پیدا نشد ❗</div>
          }
        />
      </div>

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
