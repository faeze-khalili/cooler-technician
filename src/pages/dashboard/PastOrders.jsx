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
} from "react-icons/fa";
import { fetchPastRequests } from "../../redux/slices/technicianRequestSlice";

const statusColors = {
  // انگلیسی
  "Pending": "bg-yellow-100 text-yellow-800 border-yellow-200",
  "Assigned": "bg-blue-100 text-blue-800 border-blue-200", 
  "InProgress": "bg-indigo-100 text-indigo-800 border-indigo-200",
  "Completed": "bg-green-100 text-green-800 border-green-200",
  "Cancelled": "bg-red-100 text-red-800 border-red-200",
  
  // فارسی - مطابق بک‌اند
  "در انتظار": "bg-yellow-100 text-yellow-800 border-yellow-200",
  "تخصیص داده شده": "bg-blue-100 text-blue-800 border-blue-200",
  "در حال انجام": "bg-indigo-100 text-indigo-800 border-indigo-200", 
  "نصب شده": "bg-green-100 text-green-800 border-green-200",
  "تکمیل شده": "bg-green-100 text-green-800 border-green-200",
  "لغو شده": "bg-red-100 text-red-800 border-red-200",
};

const PastOrders = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { past, loading, error } = useSelector(
    (state) => state.technicianRequests
  );

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    dispatch(fetchPastRequests());
  }, [dispatch]);

  const handleViewDetails = (order) => {
    navigate(`/dashboard/orders/${order.Id}`);
  };

  const filteredOrders = useMemo(() => {
    return (
      past.data?.filter((order) => {
        const matchesSearch =
          order.Customer?.FullName?.toLowerCase().includes(
            searchTerm.toLowerCase()
          ) ||
          order.Customer?.PhoneNumber?.includes(searchTerm) ||
          order.Id?.toString().includes(searchTerm);

        const matchesStatus =
          statusFilter === "all" || order.Status?.Title === statusFilter;
        return matchesSearch && matchesStatus;
      }) || []
    );
  }, [past.data, searchTerm, statusFilter]);

  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  const paginatedOrders = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredOrders.slice(start, start + itemsPerPage);
  }, [filteredOrders, currentPage]);

  const OrderCard = ({ order }) => {
    const statusTitle = order.Status?.Title || "نامشخص";
    const colorClass =
      statusColors[statusTitle] || "bg-gray-100 text-gray-800 border-gray-200";

    return (
      <div className="p-2">
      <div className="bg-white rounded-2xl shadow-sm border p-4 hover:shadow-md transition-all -mt-6">
        <div className="flex justify-between items-center mb-3">
          <span className="font-bold text-gray-800">#{order.Id}</span>
          <span
            className={`px-2 py-1 text-xs rounded-full border ${colorClass}`}
          >
            {statusTitle}
          </span>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-gray-700">
            <FaUser className="text-blue-800 text-sm" />
            <span className="text-sm">
              {order.Customer?.FullName || "نام نامشخص"}
            </span>
          </div>

          <div className="flex items-center gap-2 text-gray-600">
            <FaPhone className="text-blue-800 text-sm" />
            <span className="text-sm font-mono">
              {order.Customer?.PhoneNumber || "-"}
            </span>
          </div>

          <div className="flex items-center gap-2 text-gray-600">
            <FaBoxes className="text-blue-800 text-sm" />
            <span className="text-sm">{order.ItemsCount || 0} آیتم</span>
          </div>

          {order.Address && (
            <div className="flex items-start gap-2 text-gray-600">
              <FaMapMarkerAlt className="text-blue-800 text-sm mt-0.5" />
              <span className="text-xs line-clamp-2">{order.Address}</span>
            </div>
          )}
        </div>

        <button
          onClick={() => handleViewDetails(order)}
          className="w-full mt-3 pt-3 border-t flex items-center justify-center gap-2 text-blue-600 hover:text-blue-800 transition-colors"
        >
          <FaEye className="text-sm" />
          <span className="text-sm">مشاهده</span>
        </button>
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
          onClick={() => setCurrentPage((p) => p - 1)}
          className="px-3 py-1 rounded-lg bg-white border disabled:opacity-50 text-sm"
        >
          قبلی
        </button>

        {getVisiblePages().map((page) => (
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
          onClick={() => setCurrentPage((p) => p + 1)}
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
            <div className="text-gray-600 text-sm">در حال بارگذاری...</div>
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
    <div className="bg-gray-50 min-h-screen mb-20">
      <div className="bg-gradient-to-br from-blue-700 via-blue-800 to-blue-900 px-6 py-8">
        {/* Header */}
        <h1 className="text-xl font-bold text-white mb-4">سفارشات گذشته</h1>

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

          {Object.keys(statusColors).map((status) => {
            const count =
              past.data?.filter((order) => order.Status?.Title === status)
                .length || 0;
            if (count === 0) return null;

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
              : "سفارشی وجود ندارد"}
          </p>
        </div>
      )}
    </div>
  );
};

export default PastOrders;
