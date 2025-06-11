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
      wrap: true,
      sortable: true,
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

export default PastOrdersTable;
