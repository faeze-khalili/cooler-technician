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
// import { fetchFutureOrders } from "../../redux/courier/courierThunks";
// import "devextreme/dist/css/dx.light.css";
// import OrderDetailsModal from "./OrderDetailsModal";
// import { BiHistory } from "react-icons/bi";

// const FutureOrders = () => {
//   const dispatch = useDispatch();
//   const { future, totalCount, loadingStates } = useSelector(
//     (state) => state.courier
//   );

//   const [pageIndex, setPageIndex] = useState(0);
//   const [pageSize, setPageSize] = useState(10);
//   const [selectedOrderId, setSelectedOrderId] = useState(null);
//   const [isModalVisible, setIsModalVisible] = useState(false);

//   const loadData = useCallback(() => {
//     dispatch(fetchFutureOrders({ page: pageIndex + 1, pageSize }));
//   }, [dispatch, pageIndex, pageSize]);

//   useEffect(() => {
//     loadData();
//   }, [loadData]);

//   const handleViewDetails = (orderId) => {
//     setSelectedOrderId(orderId);
//     setIsModalVisible(true);
//   };

//   return (
//     <div className="max-w-7xl min-w-fit mx-auto bg-white shadow-md rounded-lg p-6 space-y-6">
//       <h1 className="text-xl sm:text-2xl font-bold text-gray-800 flex items-center gap-2">
//         <BiHistory className="text-secondary" />
//         لیست سفارشات آینده
//       </h1>

//       <DataGrid
//         dataSource={future}
//         keyExpr="Id"
//         showBorders
//         rowAlternationEnabled
//         rtlEnabled
//         columnAutoWidth
//         remoteOperations={{ paging: true }}
//         wordWrapEnabled
//         hoverStateEnabled
//         allowColumnResizing
//         focusedRowEnabled
//         className="min-w-full text-sm sm:text-base"
//         columnHidingEnabled
//         paging={{ enabled: true, pageIndex, pageSize }}
//         customPaging={true}
//         onOptionChanged={(e) => {
//           if (e.fullName === "paging.pageIndex") setPageIndex(e.value);
//           if (e.fullName === "paging.pageSize") {
//             setPageSize(e.value);
//             setPageIndex(0);
//           }
//         }}
//         height="auto"
//         noDataText="❗ سفارشی پیدا نشد"
//       >
//         <LoadPanel enabled={loadingStates.pastOrders === "pending"} />
//         <SearchPanel visible highlightCaseSensitive />
//         <HeaderFilter visible />
//         <ColumnChooser enabled mode="select" />
//         <Selection mode="single" />
//         <Paging enabled />
//         <Pager
//           showPageSizeSelector
//           allowedPageSizes={[5, 10, 20, 50]}
//           showInfo
//           showNavigationButtons
//         />

//         <Column
//           dataField="Id"
//           caption="کد سفارش"
//           width={100}
//           alignment="center"
//         />
//         <Column dataField="CustomerName" caption="نام مشتری" />
//         <Column dataField="Address" caption="آدرس" />
//         <Column dataField="CustomerPhone" caption="شماره تماس مشتری" />
//         <Column
//           dataField="DeliveryTimeDisplay"
//           caption="زمان تحویل"
//           alignment="center"
//         />
//         <Column
//           dataField="Status.Title"
//           caption="وضعیت"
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
//           alignment="center"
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

//       {/* Modal for order details */}
//       {isModalVisible && (
//         <OrderDetailsModal
//           orderId={selectedOrderId}
//           onClose={() => setIsModalVisible(false)}
//         />
//       )}
//     </div>
//   );
// };

// export default FutureOrders;
import React, { useEffect, useState, useMemo } from "react";
import DataTable from "react-data-table-component";
import { useDispatch } from "react-redux";
import { fetchFutureOrders } from "../../redux/courier/courierThunks";
import OrderDetailsModal from "./OrderDetailsModal";
import { FaSearch, FaClock } from "react-icons/fa";

const FutureOrdersTable = () => {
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
      const result = await dispatch(fetchFutureOrders({ page, pageSize }));
      const payload = result.payload;
      setData(payload.items);
      setTotalRows(payload.totalCount);
    } catch (err) {
      console.error("خطا در دریافت سفارشات آینده", err);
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
    { name: "کد سفارش", selector: (row) => row.Id, sortable: true, grow: 0.5 },
    {
      name: "نام مشتری",
      selector: (row) => row.CustomerName,
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "آدرس",
      selector: (row) => row.Address,
      wrap: true,
      sortable: true,
      grow: 2,
    },
    {
      name: "شماره تماس",
      selector: (row) => row.CustomerPhone,
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "زمان تحویل",
      selector: (row) => row.DeliveryTimeDisplay,
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "وضعیت",
      selector: (row) => row.Status?.Title,
      sortable: true,
      grow: 1,
      cell: (row) => (
        <span
          className={`px-2 py-1 rounded-full font-semibold text-xs tracking-wide ${
            row.Status?.Title === "تحویل پیک"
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
      grow: 2.5,
      cell: (row) => (
        <div className="text-[11px] text-gray-700 space-y-1 leading-5">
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
      grow: 0.5,
      cell: (row) => (
        <button
          onClick={() => {
            setSelectedOrderId(row.Id);
            setModalOpen(true);
          }}
          className="text-xs px-2 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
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
        fontSize: "14px",
        minHeight: "48px",
        borderBottom: "1px solid #e2e8f0",
      },
    },
    headCells: {
      style: {
        backgroundColor: "#f8fafc",
        fontWeight: "600",
        fontSize: "13px",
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
          <FaClock className="text-blue-500" />
          لیست سفارشات آینده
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

      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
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

export default FutureOrdersTable;
