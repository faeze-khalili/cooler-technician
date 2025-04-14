import { FaClipboardList, FaCheckCircle, FaMoneyBillWave, FaTimesCircle } from "react-icons/fa";
import { Link } from "react-router-dom";

const DashboardSummary = ({ TotalCompletedRequests, ActiveRequestCount, AvailableInventoryCount }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
      {/* سفارش‌های فعال */}
      <Link to="/dashboard/orders" className="block">
        <div className="bg-white shadow-md hover:shadow-lg transition rounded-lg p-5 flex items-center gap-4 border-l-4 border-[#1662a3] hover:bg-[#f0f8ff]">
          <FaClipboardList className="text-3xl text-[#1662a3]" />
          <div>
            <h3 className="text-gray-800 text-base font-semibold">سفارش‌های فعال</h3>
            <p className="text-[#1662a3] text-xl font-bold">{ActiveRequestCount}</p>
          </div>
        </div>
      </Link>

      {/* سفارش‌های تکمیل‌شده */}
      <Link to="/dashboard/completed-orders" className="block">
        <div className="bg-white shadow-md hover:shadow-lg transition rounded-lg p-5 flex items-center gap-4 border-l-4 border-[#00a491] hover:bg-[#e6f7f4]">
          <FaCheckCircle className="text-3xl text-[#00a491]" />
          <div>
            <h3 className="text-gray-800 text-base font-semibold">تکمیل‌شده</h3>
            <p className="text-[#00a491] text-xl font-bold">{TotalCompletedRequests}</p>
          </div>
        </div>
      </Link>

      {/* موجودی انبار */}
      <Link to="/dashboard/inventory" className="block">
        <div className="bg-white shadow-md hover:shadow-lg transition rounded-lg p-5 flex items-center gap-4 border-l-4 border-[#1662a3] hover:bg-[#f0f8ff]">
          <FaMoneyBillWave className="text-3xl text-[#1662a3]" />
          <div>
            <h3 className="text-gray-800 text-base font-semibold">موجودی انبار</h3>
            <p className="text-[#1662a3] text-xl font-bold">{AvailableInventoryCount}</p>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default DashboardSummary;
