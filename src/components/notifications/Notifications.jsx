// import { useDashboard } from "../../context/DashboardContext";
// import { FiBell } from "react-icons/fi"; // آیکن اعلان
// import React from 'react';


// const Notifications = () => {
//   const { notifications, seenNotifications, markAsSeen, loading } = useDashboard();


//   if (loading) return <p>📡 در حال دریافت اعلان‌ها...</p>;

//   return (
//     <div className="bg-white p-6 mt-10 rounded-lg shadow-md border border-gray-200">
//       {/* هدر اعلان‌ها */}
//       <div className="flex items-center gap-2 text-blue-900 mb-4">
//         <FiBell className="text-2xl" />
//         <h3 className="px-6 text-lg font-semibold">اعلان‌ها</h3>
//       </div>

//       {/* لیست اعلان‌ها
//       <ul className="space-y-3">
//         {notifications.length > 0 ? (
//           notifications.map((notif) => (
//             <li
//               key={notif.id}
//               className={`p-3 rounded-lg border-l-4 text-sm ${
//                 notif.type === "success"
//                   ? "bg-green-50 border-green-500 text-green-700"
//                   : notif.type === "info"
//                   ? "bg-blue-50 border-blue-500 text-blue-700"
//                   : "bg-yellow-50 border-yellow-500 text-yellow-700"
//               }`}
//             >
//               {notif.message}
//             </li>
//           ))
//         ) : (
//           <p className="text-gray-500 text-center">📭 هیچ اعلانی موجود نیست</p>
//         )}
//       </ul>
//     </div>
//   );
// };

// export default Notifications; */}

// {/* اعلانات دیده نشده */}
// <div className="mt-4">
//         <h3 className="text-lg font-semibold text-blue-900">اعلانات دیده نشده</h3>
//         <ul className="mt-2">
//           {notifications.length === 0 ? (
//             <li className="text-gray-500">هیچ اعلان جدیدی ندارید.</li>
//           ) : (
//             notifications.map((notification) => (
//               <li
//                 key={notification.id}
//                 className={`p-6 flex justify-between items-center rounded-lg border-l-4 text-sm ${
//                   notification.type === "success"
//                     ? "bg-green-50 mt-4 border-green-500 text-green-700"
//                     : notification.type === "info"
//                     ? "bg-blue-50 mt-4 border-blue-500 text-blue-700"
//                     : "bg-yellow-50 mt-4 border-yellow-500 text-yellow-700"
//                 }`}
//               >
//                 <span>{notification.message}</span>
//                 <button
//                   onClick={() => markAsSeen(notification.id)}
//                   className="text-sm text-blue-900 hover:underline border-blue-900 rounded-lg px-2 py-1"
//                 >
//                   مشاهده
//                 </button>
//               </li>
//             ))
//           )}
//         </ul>
//       </div>

//       {/* اعلانات دیده شده */}
//       <div className="mt-6">
//         <h3 className="text-lg font-semibold text-gray-700">اعلانات دیده شده</h3>
//         <ul className="mt-2">
//           {seenNotifications.length === 0 ? (
//             <li className="text-gray-500">هیچ اعلان دیده‌شده‌ای ندارید.</li>
//           ) : (
//             seenNotifications.map((notification) => (
//               <li
//                 key={notification.id}
//                 className={`p-4 mt-4 rounded-lg border-l-4 text-sm ${
//                   notification.type === "success"
//                     ? "bg-green-50 mt-4 border-green-500 text-green-700"
//                     : notification.type === "info"
//                     ? "bg-blue-50 mt-4 border-blue-500 text-blue-700"
//                     : "bg-yellow-50 mt-4 border-yellow-500 text-yellow-700"
//                 }`}
//               >
//                 {notification.message}
//               </li>
//             ))
//           )}
//         </ul>
//       </div>
//     </div>
//   );
// };

// export default Notifications;
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FiBell } from "react-icons/fi";
import { fetchNotifications, markAsSeen } from "../../redux/slices/notificationsSlice";

const Notifications = () => {
  const dispatch = useDispatch();
  
  // گرفتن داده‌ها از ریداکس
  const { notifications, seenNotifications, loading } = useSelector(
    (state) => state.notifications
  );

  // دریافت ناتیفیکیشن‌ها از سرور (با استفاده از ریداکس)
  useEffect(() => {
    dispatch(fetchNotifications()); // اینجا باید توکن رو هم ارسال کنیم اگر لازم باشه
  }, [dispatch]);

  if (loading) return <p>📡 در حال دریافت اعلان‌ها...</p>;

  return (
    <div className="bg-white p-6 mt-10 rounded-lg shadow-md border border-gray-200">
      {/* هدر اعلان‌ها */}
      <div className="flex items-center gap-2 text-blue-900 mb-4">
        <FiBell className="text-2xl" />
        <h3 className="px-6 text-lg font-semibold">اعلان‌ها</h3>
      </div>

      {/* لیست اعلان‌ها */}
      <div className="mt-4">
        <h3 className="text-lg font-semibold text-blue-900">اعلانات دیده نشده</h3>
        <ul className="mt-2">
          {notifications.length === 0 ? (
            <li className="text-gray-500">هیچ اعلان جدیدی ندارید.</li>
          ) : (
            notifications.map((notification) => (
              <li
                key={notification.id}
                className={`p-6 flex justify-between items-center rounded-lg border-l-4 text-sm ${
                  notification.type === "success"
                    ? "bg-green-50 mt-4 border-green-500 text-green-700"
                    : notification.type === "info"
                    ? "bg-blue-50 mt-4 border-blue-500 text-blue-700"
                    : "bg-yellow-50 mt-4 border-yellow-500 text-yellow-700"
                }`}
              >
                <span>{notification.message}</span>
                <button
                  onClick={() => dispatch(markAsSeen(notification.id))}
                  className="text-sm text-blue-900 hover:underline border-blue-900 rounded-lg px-2 py-1"
                >
                  مشاهده
                </button>
              </li>
            ))
          )}
        </ul>
      </div>

      {/* اعلانات دیده شده */}
      <div className="mt-6">
        <h3 className="text-lg font-semibold text-gray-700">اعلانات دیده شده</h3>
        <ul className="mt-2">
          {seenNotifications.length === 0 ? (
            <li className="text-gray-500">هیچ اعلان دیده‌شده‌ای ندارید.</li>
          ) : (
            seenNotifications.map((notification) => (
              <li
                key={notification.id}
                className={`p-4 mt-4 rounded-lg border-l-4 text-sm ${
                  notification.type === "success"
                    ? "bg-green-50 mt-4 border-green-500 text-green-700"
                    : notification.type === "info"
                    ? "bg-blue-50 mt-4 border-blue-500 text-blue-700"
                    : "bg-yellow-50 mt-4 border-yellow-500 text-yellow-700"
                }`}
              >
                {notification.message}
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
};

export default Notifications;
