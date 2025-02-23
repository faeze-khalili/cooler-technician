// components/DashboardSummary.js
import { useDashboard } from "../../context/DashboardContext";
import {
  FaClipboardList,
  FaCheckCircle,
  FaMoneyBillWave,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const DashboardSummary = () => {
  const { orders, completedOrders, totalIncome, loading } = useDashboard();

  if (loading)
    return <p className="text-gray-600 text-center">در حال بارگذاری...</p>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
      {/* سفارش‌های باز */}
      <Link to="/dashboard/orders" className="block">
        <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-6 flex items-center gap-4 transition-transform transform hover:scale-105 cursor-pointer">
          <FaClipboardList className="text-blue-900 text-4xl" />
          <div>
            <h3 className="text-gray-700 text-lg font-semibold">
              سفارش‌های باز
            </h3>
            <p className="text-blue-800 text-2xl font-bold">{orders.length}</p>
          </div>
        </div>
      </Link>

      {/* سفارش‌های تکمیل‌شده */}
      <Link to="/dashboard/CompletedOrders" className="block">
        <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-6 flex items-center gap-4 transition-transform transform hover:scale-105 cursor-pointer">
          <FaCheckCircle className="text-blue-900 text-4xl" />
          <div>
            <h3 className="text-gray-700 text-lg font-semibold">
              سفارش‌های تکمیل‌شده
            </h3>
            <p className="text-blue-800 text-2xl font-bold">
              {completedOrders.length}
            </p>
          </div>
        </div>
      </Link>

      {/* درآمد کل */}
      <Link to="/dashboard/orders" className="block">
        <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-6 flex items-center gap-4">
          <FaMoneyBillWave className="text-blue-900 text-4xl" />
          <div>
            <h3 className="text-gray-700 text-lg font-semibold">درآمد کل</h3>
            <p className="text-blue-800 text-2xl font-bold">
              {totalIncome.toLocaleString()} تومان
            </p>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default DashboardSummary;
