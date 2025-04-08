import React from "react";
import { Outlet, Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import DashboardSummary from "./DashboardSummary";
import { useDashboard } from "../../context/DashboardContext";
import Notifications from "../../components/notifications/Notifications";
import TechnicianStats from "./TechnicianStats";
import IncomeChart from "../../components/charts/chartDashboard/IncomChart";
import OrdersChart from "../../components/charts/chartDashboard/OrdersChart";
import OrdersLineChart from "../../components/charts/chartDashboard/OrdersLineChart";
// import NewOrders from "../components/NewOrders";


const DashboardHome = () => {
  // const { user, loading } = useContext(AuthContext);

  // if (loading) return <p>در حال بارگذاری...</p>;
  // if (!user) return <p>شما لاگین نیستید!</p>;
  // const { isReady, setIsReady } = useReadiness(); // دسترسی به کانتکست

  // const toggleReadiness = () => {
  //   setIsReady((prevState) => !prevState);
  // };
  const { notifications } = useDashboard();

  console.log("📢 اعلان‌ها در داشبورد:", notifications); // ✅ باید مقدار داشته باشه

  return (
    <div className="p-6">
      <h1 className="text-3xl mx-auto font-bold mb-6">داشبورد کاربری</h1>
      <DashboardSummary />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6"> {/* 📊 چیدمان دو ستونه */}
        <IncomeChart />
        <OrdersChart />
        <OrdersLineChart />

      </div>
      <Notifications />

      
      

      {/* <NewOrders /> */}

      {/* گزینه آمادگی
      <div className="flex items-center justify-between mb-6 bg-white p-4 shadow rounded-lg">
        <span className="text-xl font-semibold">آمادگی جهت دریافت سفارش</span>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            className="sr-only peer"
            checked={isReady}
            onChange={toggleReadiness}
          />
          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
        </label>
      </div> */}

      {/* لینک به صفحات */}
      {/* <nav className="mb-4">
        <ul className="flex gap-4">
          <li>
            <Link
              to="/dashboard/orders"
              className={`px-4 py-2 rounded-lg ${
                isReady
                  ? "bg-blue-600 text-white hover:bg-blue-500"
                  : "bg-gray-300 text-gray-600 cursor-not-allowed"
              }`}
            >
              سفارشات
            </Link>
          </li>
          <li>
            <Link
              to="/dashboard/profile"
              className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-500"
            >
              پروفایل
            </Link>
          </li>
          <li>
            <Link
              to="/dashboard/settings"
              className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-500"
            >
              تنظیمات
            </Link>
          </li>
        </ul>
      </nav> */}

      {/* محتوای صفحات */}
      {/* {isReady ? (
        <Outlet />
      ) : (
        <p className="text-red-500 text-center">
          وضعیت آمادگی خاموش است. لطفاً برای دریافت سفارشات این گزینه را فعال
          کنید.
        </p>
      )} */}
    </div>
  );
};

export default DashboardHome;
