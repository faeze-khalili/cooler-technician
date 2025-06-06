import React, { useEffect, useState } from "react";
import { Outlet, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import IncomeChart from "../../components/charts/chartDashboard/IncomChart";
import OrdersChart from "../../components/charts/chartDashboard/OrdersChart";
import OrdersLineChart from "../../components/charts/chartDashboard/OrdersLineChart";
import OrdersGauge from "../../components/charts/chartDashboard/OrdersGauge";
import DashboardSummary from "./DashboardSummary";
import AssignmentFetcher from "./AssignmentFetcher.jsx";

const DashboardHome = () => {
  const { data: user, loading, error } = useSelector((state) => state.profile);
  const [isActive, setIsActive] = useState(false);
  const token = localStorage.getItem("accessToken");

  

  useEffect(() => {
    if (user) setIsActive(user.IsActive);
  }, [user]);

  // const handleToggleActive = async () => {
  //   try {
  //     const updatedUser = { ...user, IsActive: !isActive };
  //     await dispatch(updateTechnician(updatedUser)).unwrap();
  //     setIsActive(!isActive);
  //   } catch (err) {
  //     console.error("❗خطا در بروزرسانی وضعیت:", err);
  //   }
  // };

  if (loading)
    return (
      <p className="text-center text-blue-500">در حال بارگذاری اطلاعات...</p>
    );
  if (error)
    return (
      <p className="text-center text-red-500">خطا در دریافت اطلاعات: {error}</p>
    );
  if (!user)
    return <p className="text-center text-red-500">شما لاگین نیستید!</p>;

  const linkClass = (enabled) =>
    `px-4 py-2 rounded-lg transition-all duration-200 ${
      enabled
        ? "bg-blue-600 text-white hover:bg-blue-500"
        : "bg-gray-300 text-gray-600 cursor-not-allowed"
    }`;

  return (
    <div className="p-6">
      {/* <h1 className="text-3xl font-bold text-blue-900 mb-6">
        داشبورد کاربری ({user?.FullName || "نام کاربری"} -{" "}
        {user?.PhoneNumber || "بدون شماره"})
      </h1> */}

      <DashboardSummary
        TotalCompletedRequests={user.TotalCompletedRequests}
        ActiveRequestCount={user.ActiveRequestCount}
        // AvailableInventoryCount={user.AvailableInventoryCount}
      />
<AssignmentFetcher />
      {/* دکمه وضعیت فعال بودن */}
      {/* <div className="flex items-center justify-between mb-6 bg-white p-4 shadow rounded-lg">
        <span className="text-xl font-semibold">وضعیت فعال بودن</span>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            className="sr-only peer"
            checked={isActive}
            onChange={handleToggleActive}
          />
          <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:bg-blue-600
            after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:h-5 after:w-5 after:transition-all
            after:rounded-full after:border-gray-300 peer-focus:ring-4 peer-focus:ring-blue-300 peer-checked:after:border-white"></div>
        </label>
      </div> */}

      {/* منوی ناوبری */}
      {/* <nav className="mb-4">
        <ul className="flex gap-4 flex-wrap">
          <li>
            <Link to="/dashboard/orders" className={linkClass(isActive)} aria-disabled={!isActive}>
              سفارشات
            </Link>
          </li>
          <li>
            <Link to="/dashboard/profile" className={linkClass(isActive)} aria-disabled={!isActive}>
              پروفایل
            </Link>
          </li>
          <li>
            <Link to="/dashboard/settings" className={linkClass(isActive)} aria-disabled={!isActive}>
              تنظیمات
            </Link>
          </li>
        </ul>
      </nav> */}

      {/* نمایش محتوا یا هشدار */}
      {/* {isActive ? (
        <Outlet />
      ) : (
        <p className="text-red-500 text-center mt-4">
          وضعیت فعال بودن خاموش است. لطفاً برای دریافت سفارشات این گزینه را فعال
          کنید.
        </p>
      )} */}

      {/* نمودارها */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 my-6">
      <OrdersGauge completedOrders={user.TotalCompletedRequests} />

        <IncomeChart />
        <OrdersChart />
        {/* <OrdersLineChart /> */}

      </div>
    </div>
  );
};

export default DashboardHome;
