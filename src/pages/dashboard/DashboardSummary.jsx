// components/DashboardSummary.js
import { useDashboard } from "../../context/DashboardContext";
import {
  FaClipboardList,
  FaCheckCircle,
  FaMoneyBillWave,
  FaTimesCircle,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const DashboardSummary = () => {
  const {
    orders = [],
    completedOrders = [],
    canceledOrders = [],
    totalIncome = 0,
    loading,
  } = useDashboard();

  if (loading)
    return (
      <p className="text-gray-600 text-center">در حال بارگذاری...</p>
    );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-4">
      {/* 💼 سفارش‌های باز */}
      <Link to="/dashboard/orders" className="block">
        <div className="bg-white shadow-md hover:shadow-lg transition rounded-lg p-5 flex items-center gap-4 border-l-4 border-[#1662a3] hover:bg-[#f0f8ff]">
          <FaClipboardList className="text-3xl text-[#1662a3]" />
          <div>
            <h3 className="text-gray-800 text-base font-semibold">
              سفارش‌های باز
            </h3>
            <p className="text-[#1662a3] text-xl font-bold">{orders.length}</p>
          </div>
        </div>
      </Link>

      {/* ✅ سفارش‌های تکمیل‌شده */}
      <Link to="/dashboard/completed-orders" className="block">
        <div className="bg-white shadow-md hover:shadow-lg transition rounded-lg p-5 flex items-center gap-4 border-l-4 border-[#00a491] hover:bg-[#e6f7f4]">
          <FaCheckCircle className="text-3xl text-[#00a491]" />
          <div>
            <h3 className="text-gray-800 text-base font-semibold">
              تکمیل‌شده
            </h3>
            <p className="text-[#00a491] text-xl font-bold">
              {completedOrders.length}
            </p>
          </div>
        </div>
      </Link>

      {/* 💰 درآمد کل */}
      <Link to="/dashboard/orders" className="block">
        <div className="bg-white shadow-md hover:shadow-lg transition rounded-lg p-5 flex items-center gap-4 border-l-4 border-[#1662a3] hover:bg-[#f0f8ff]">
          <FaMoneyBillWave className="text-3xl text-[#1662a3]" />
          <div>
            <h3 className="text-gray-800 text-base font-semibold">
              درآمد کل
            </h3>
            <p className="text-[#1662a3] text-xl font-bold">
              {totalIncome.toLocaleString()} تومان
            </p>
          </div>
        </div>
      </Link>

      {/* ❌ سفارش‌های لغو شده */}
      <Link to="/dashboard/canceled-orders" className="block">
        <div className="bg-white shadow-md hover:shadow-lg transition rounded-lg p-5 flex items-center gap-4 border-l-4 border-[#00a491] hover:bg-[#fde8e8]">
          <FaTimesCircle className="text-3xl text-[#00a491]" />
          <div>
            <h3 className="text-gray-800 text-base font-semibold">
              لغو شده
            </h3>
            <p className="text-[#00a491] text-xl font-bold">
              {canceledOrders.length}
            </p>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default DashboardSummary;
