// // import React, { useEffect } from "react";
// // import { Outlet, Link } from "react-router-dom";
// // import { useSelector, useDispatch } from "react-redux";
// // import { useAuth } from "../../context/AuthContext";
// // import { initializeDashboard } from "../../redux/actions/initializeDashboard";
// // import { updateReadiness } from "../../redux/slices/readinessSlice";
// // import { fetchOrders } from "../../redux/slices/ordersSlice";
// // import { fetchNotifications } from "../../redux/slices/notificationsSlice";
// // import usePolling from "../../hooks/usePolling";

// // import DashboardSummary from "./DashboardSummary";
// // import Notifications from "../../components/notifications/Notifications";
// // // import IncomeChart from "../../components/charts/chartDashboard/IncomChart";
// // // import OrdersChart from "../../components/charts/chartDashboard/OrdersChart";
// // // import OrdersLineChart from "../../components/charts/chartDashboard/OrdersLineChart";

// // const DashboardHome = () => {
// //   const dispatch = useDispatch();
// //   const { user: contextUser } = useAuth();
// //   const user =
// //     contextUser ||
// //     (() => {
// //       const cached = localStorage.getItem("userInfo");
// //       const token = localStorage.getItem("accessToken");
// //       if (cached && token && token.length > 20 && token !== "undefined") {
// //         return { ...JSON.parse(cached), token };
// //       }
// //       return null;
// //     })();

// //   const { isReady } = useSelector((state) => state.readiness);
// //   const { notifications, loading: notificationsLoading } = useSelector(
// //     (state) => state.notifications
// //   );

// //   // ۱. initializeDashboard فقط یکبار اجرا میشه برای همگام‌سازی اولیه
// //   useEffect(() => {
// //     if (user?.token) {
// //       dispatch(initializeDashboard(user.token));
// //     }
// //   }, [dispatch, user?.token]);

// //   // ۲. polling برای سفارشات و نوتیفیکیشن‌ها
// //   // usePolling(
// //   //   () => {
// //   //     dispatch(fetchOrders(user.token));
// //   //   },
// //   //   30000,
// //   //   { enabled: !!user?.token }
// //   // );

// //   // usePolling(
// //   //   () => {
// //   //     dispatch(fetchNotifications(user.token));
// //   //   },
// //   //   60000,
// //   //   { enabled: !!user?.token }
// //   // );

// //   // ۳. تغییر وضعیت آمادگی
// //   const toggleReadiness = () => {
// //     dispatch(updateReadiness({ token: user.token, isReady: !isReady }));
// //   };

// //   if (!user) return <p>شما لاگین نیستید!</p>;
// //   if (notificationsLoading) return <p>در حال بارگذاری اطلاعات...</p>;

// //   return (
// //     <div className="p-6">
// //       <h1 className="text-3xl mx-auto font-bold mb-6">داشبورد کاربری</h1>

// //       <DashboardSummary />

// //       {/* نمودارها */}
// //       {/* <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 my-6">
// //         <IncomeChart />
// //         <OrdersChart />
// //         <OrdersLineChart />
// //       </div> */}

// //       {/* نوتیفیکیشن‌ها */}
// //       <Notifications notifications={notifications} />

// //       {/* سوییچ آمادگی */}
// //       <div className="flex items-center justify-between mb-6 bg-white p-4 shadow rounded-lg">
// //         <span className="text-xl font-semibold">آمادگی جهت دریافت سفارش</span>
// //         <label className="relative inline-flex items-center cursor-pointer">
// //           <input
// //             type="checkbox"
// //             className="sr-only peer"
// //             checked={isReady}
// //             onChange={toggleReadiness}
// //           />
// //           <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
// //         </label>
// //       </div>

// //       {/* منوی ناوبری */}
// //       <nav className="mb-4">
// //         <ul className="flex gap-4">
// //           <li>
// //             <Link
// //               to="/dashboard/orders"
// //               className={`px-4 py-2 rounded-lg ${
// //                 isReady
// //                   ? "bg-blue-600 text-white hover:bg-blue-500"
// //                   : "bg-gray-300 text-gray-600 cursor-not-allowed"
// //               }`}
// //             >
// //               سفارشات
// //             </Link>
// //           </li>
// //           <li>
// //             <Link
// //               to="/dashboard/profile"
// //               className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-500"
// //             >
// //               پروفایل
// //             </Link>
// //           </li>
// //           <li>
// //             <Link
// //               to="/dashboard/settings"
// //               className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-500"
// //             >
// //               تنظیمات
// //             </Link>
// //           </li>
// //         </ul>
// //       </nav>

// //       {/* نمایش محتوا یا هشدار بر اساس وضعیت آمادگی */}
// //       {isReady ? (
// //         <Outlet />
// //       ) : (
// //         <p className="text-red-500 text-center mt-4">
// //           وضعیت آمادگی خاموش است. لطفاً برای دریافت سفارشات این گزینه را فعال
// //           کنید.
// //         </p>
// //       )}
// //     </div>
// //   );
// // };

// // export default DashboardHome;
// // ای پی آی آماده شد پایین پاک بشه و بالا از کامنت در بیاد
import React, { useEffect, useState } from "react";
import { Outlet, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchTechnicianProfile, updateTechnician } from "../../redux/slices/profileSlice";
import IncomeChart from "../../components/charts/chartDashboard/IncomChart";
import OrdersChart from "../../components/charts/chartDashboard/OrdersChart";
import OrdersLineChart from "../../components/charts/chartDashboard/OrdersLineChart";

import DashboardSummary from "./DashboardSummary";

const DashboardHome = () => {
  const dispatch = useDispatch();
  const { data: user, loading, error } = useSelector((state) => state.profile);

  // گرفتن توکن از localStorage
  const token = localStorage.getItem("accessToken");

  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    if (token) {
      dispatch(fetchTechnicianProfile(token));
    }
  }, [dispatch, token]);

  useEffect(() => {
    if (user) {
      setIsActive(user.IsActive); // به‌روزرسانی وضعیت isActive از API
    }
  }, [user]);

  const handleToggleActive = async () => {
    try {
      const updatedUser = { ...user, IsActive: !isActive };
      await dispatch(updateTechnician(updatedUser)); // ارسال وضعیت جدید به سرور
      setIsActive(!isActive); // به‌روزرسانی وضعیت در کامپوننت
    } catch (error) {
      console.error("Error updating IsActive status:", error);
    }
  };

  if (loading) return <p className="text-center text-blue-500">در حال بارگذاری اطلاعات...</p>;
  if (error) return <p className="text-center text-red-500">خطا در دریافت اطلاعات: {error}</p>;
  if (!user) return <p className="text-center text-red-500">شما لاگین نیستید!</p>;
  const { TotalCompletedRequests, ActiveRequestCount, AvailableInventoryCount, FullName } = user;


  return (
    <>
    <div className="p-6">
      <h1 className="text-3xl mx-auto font-bold text-blue-900 mb-6">
      داشبورد کاربری ({user?.FullName ? user.FullName : "نام کاربری یافت نشد"} - {user?.PhoneNumber || "بدون شماره تماس"})
      </h1>

      <DashboardSummary
        TotalCompletedRequests={TotalCompletedRequests}
        ActiveRequestCount={ActiveRequestCount}
        AvailableInventoryCount={AvailableInventoryCount}
      />
      {/* دکمه تغییر وضعیت IsActive */}
      <div className="flex items-center justify-between mb-6 bg-white p-4 shadow rounded-lg">
        <span className="text-xl font-semibold">وضعیت فعال بودن</span>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            className="sr-only peer"
            checked={isActive}
            onChange={handleToggleActive} // تغییر وضعیت فعال بودن
          />
          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
        </label>
      </div>

      {/* منوی ناوبری */}
      <nav className="mb-4">
        <ul className="flex gap-4">
          <li>
            <Link
              to="/dashboard/orders"
              className={`px-4 py-2 rounded-lg ${isActive ? "bg-blue-600 text-white hover:bg-blue-500" : "bg-gray-300 text-gray-600 cursor-not-allowed"}`}
              aria-disabled={!isActive}
            >
              سفارشات
            </Link>
          </li>
          <li>
            <Link
              to="/dashboard/profile"
              className={`px-4 py-2 rounded-lg ${isActive ? "bg-blue-600 text-white hover:bg-blue-500" : "bg-gray-300 text-gray-600 cursor-not-allowed"}`}
              aria-disabled={!isActive}
            >
              پروفایل
            </Link>
          </li>
          <li>
            <Link
              to="/dashboard/settings"
              className={`px-4 py-2 rounded-lg ${isActive ? "bg-blue-600 text-white hover:bg-blue-500" : "bg-gray-300 text-gray-600 cursor-not-allowed"}`}
              aria-disabled={!isActive}
            >
              تنظیمات
            </Link>
          </li>
        </ul>
      </nav>

      {/* نمایش محتوا یا هشدار بر اساس وضعیت فعال بودن */}
      {isActive ? (
        <Outlet />
      ) : (
        <p className="text-red-500 text-center mt-4">
          وضعیت فعال بودن خاموش است. لطفاً برای دریافت سفارشات این گزینه را فعال کنید.
        </p>
      )}
    </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 my-6">
         <IncomeChart />
         <OrdersChart />
         <OrdersLineChart />
       </div> 
       </>
  );
};

export default DashboardHome;



