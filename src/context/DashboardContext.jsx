// // import React, { createContext, useContext, useEffect, useState } from "react";
// // import Api from "../services/Api";
// // import { AuthContext } from "./AuthContext"; // اطلاعات لاگین

// // export const DashboardContext = createContext();

// // export const DashboardProvider = ({ children }) => {
// //   const { user, loading: authLoading } = useContext(AuthContext);
// //   const [orders, setOrders] = useState([]);
// //   const [completedOrders, setCompletedOrders] = useState([]);
// //   const [totalIncome, setTotalIncome] = useState(0);
// //   const [notifications, setNotifications] = useState([]); // اعلان‌ها
// //   const [loading, setLoading] = useState(true);
// //   const [seenNotifications, setSeenNotifications] = useState([]);


// //   const addCompletedOrder = (order) => {
// //     setCompletedOrders((prevOrders) => [...prevOrders, order]); // اضافه کردن سفارش تکمیل‌شده به لیست
// //     sendNotification(`✅ شما یک سفارش را تکمیل کرده‌اید: ${order.id}`); // ارسال نوتیفیکیشن
// //   };


// // // ✅ تابع برای آپلود مستندات یک سفارش
// // const uploadDocument = (orderId) => {
// //   sendNotification(`📤 مستندات برای سفارش شماره ${orderId} بارگذاری شد!`, "info");
// // };

// //   useEffect(() => {
// //     const user = { id: 1, fullName: "ویانا افسری", phone: "09123456789" };
// //     const authLoading = false;

// //     if (!user || authLoading) {
// //       setLoading(false);
// //       return;
// //     }



    
// //     const fetchData = async () => {
// //       try {
// //         const [ordersRes, completedRes, paymentsRes] = await Promise.all([
// //           Api.get("/formSubmit"),
// //           Api.get("/completedOrders"),
// //           Api.get("/payments"),
// //         ]);

// //         setOrders(ordersRes.data || []);
// //         setCompletedOrders(completedRes.data || []);
// //         setTotalIncome(
// //           paymentsRes.data.reduce((acc, payment) => acc + payment.totalPrice, 0)
// //         );

// //         // مقداردهی اعلان‌های تستی
// //         const fakeNotifications = [
// //           { id: 1, type: "success", message: "✅ سفارش شماره ۱۲۳۴ تکمیل شد!" },
// //           { id: 2, type: "info", message: "ℹ️ یک سفارش جدید اضافه شد." },
// //           {
// //             id: 3,
// //             type: "warning",
// //             message: "⚠️ مدارک سفارش ۹۸۷۶ ارسال نشده!",
// //           },
// //         ];

// //         setNotifications(fakeNotifications); // مقداردهی اعلان‌ها
// //       } catch (error) {
// //         console.error("خطا در دریافت اطلاعات داشبورد:", error);
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     fetchData(); // 🚀 اینجا اجرا بشه
// //   }, [user, authLoading]); // ✅ وابستگی به user و authLoading


// //   // ✅ تابع ارسال نوتیفیکیشن
// //   const sendNotification = (message, type = "info") => {
// //     const newNotification = { id: Date.now(), message, type, seen: false };
// //     setNotifications((prev) => [...prev, newNotification]);
// //   };

// //   const markAsSeen = (notificationId) => {
// //     // انتقال اعلان از "دیده نشده" به "دیده‌شده"
// //     setNotifications((prev) => prev.filter((notif) => notif.id !== notificationId));
// //     const notification = notifications.find((notif) => notif.id === notificationId);
// //     if (notification) {
// //       setSeenNotifications((prev) => [notification, ...prev]);
// //     }
// //   };

// //   return (
// //     <DashboardContext.Provider
// //     value={{ orders, completedOrders, totalIncome, notifications, seenNotifications, sendNotification, loading, addCompletedOrder, markAsSeen
// //     }}
// //     >
// //       {children}
// //     </DashboardContext.Provider>
// //   );
// // };

// // export const useDashboard = () => useContext(DashboardContext);
// import React, { createContext, useContext, useEffect, useState } from "react";
// import Api from "../services/Api";
// import { AuthContext } from "./AuthContext"; // اطلاعات لاگین

// export const DashboardContext = createContext();

// export const DashboardProvider = ({ children }) => {
//   const { user, loading: authLoading } = useContext(AuthContext);
//   const [orders, setOrders] = useState([]);
//   const [completedOrders, setCompletedOrders] = useState([]);
//   const [totalIncome, setTotalIncome] = useState(0);
//   const [notifications, setNotifications] = useState([
//     { id: 1, type: "success", message: "✅ سفارش شماره ۱۲۳۴ تکمیل شد!" },
//     { id: 2, type: "info", message: "ℹ️ یک سفارش جدید اضافه شد." },
//     { id: 3, type: "warning", message: "⚠️ مدارک سفارش ۹۸۷۶ ارسال نشده!" },
//   ]);
//    const [seenNotifications, setSeenNotifications] = useState([]); // اعلانات دیده‌شده
//   const [loading, setLoading] = useState(true);

//   // ✅ دریافت اطلاعات از API
//   useEffect(() => {
//     const user = { id: 1, fullName: "ویانا افسری", phone: "09123456789" };
//     const authLoading = false;
//     if (!user || authLoading) {
//       setLoading(false);
//       return;
//     }

//     const fetchData = async () => {
//       try {
//         const [ordersRes, completedRes, paymentsRes, unseenNotifsRes, seenNotifsRes] = await Promise.all([
//           // Api.get("/formSubmit"),
//           // Api.get("/orders/completed"),
//           // Api.get("/payments"),
//           // Api.get("/notifications/unseen"), // 📌 دریافت اعلانات دیده‌نشده
//           // Api.get("/notifications/seen"), // 📌 دریافت اعلانات دیده‌شده
//         ]);

//         setOrders(ordersRes.data || []);
//         setCompletedOrders(completedRes.data || []);
//         setTotalIncome(
//           paymentsRes.data.reduce((acc, payment) => acc + payment.totalPrice, 0)
//         );

   

//         setNotifications(unseenNotifsRes.data.length ? unseenNotifsRes.data : notifications);

//         setNotifications(unseenNotifsRes.data || []); // اعلانات دیده‌نشده
//         setSeenNotifications(seenNotifsRes.data || []); // اعلانات دیده‌شده
//       } catch (error) {
//         console.error("❌ خطا در دریافت اطلاعات داشبورد:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData(); // 🚀 دریافت داده‌ها از API
//   }, [user, authLoading]); // ✅ هر وقت لاگین تغییر کرد، اطلاعات آپدیت بشه


//   // ✅ ارسال نوتیفیکیشن جدید به API و ذخیره در لیست
//   const sendNotification = async (message, type = "info") => {
//     try {
//       const newNotification = { message, type, seen: false };
//       const response = await Api.post("/notifications/new", newNotification); // ذخیره در سرور
//       setNotifications((prev) => [...prev, response.data]); // اضافه به لیست لوکال
//     } catch (error) {
//       console.error("❌ خطا در ارسال نوتیفیکیشن:", error);
//     }
//   };

//   // ✅ تغییر وضعیت اعلان به "دیده‌شده" و ارسال به API
//   const markAsSeen = async (notificationId) => {
//     try {
//       await Api.post("/notifications/mark-as-seen", { id: notificationId }); // ارسال به سرور

//       // انتقال اعلان از "دیده نشده" به "دیده شده"
//       setNotifications((prev) => prev.filter((notif) => notif.id !== notificationId));
//       const notification = notifications.find((notif) => notif.id === notificationId);
//       if (notification) {
//         setSeenNotifications((prev) => [notification, ...prev]);
//       }
//     } catch (error) {
//       console.error("❌ خطا در تغییر وضعیت اعلان:", error);
//     }
//   };

//   // ✅ ثبت سفارش تکمیل‌شده
//   const addCompletedOrder = (order) => {
//     setCompletedOrders((prevOrders) => [...prevOrders, order]); // اضافه کردن سفارش تکمیل‌شده به لیست
//     sendNotification(`✅ شما یک سفارش را تکمیل کرده‌اید: ${order.id}`); // ارسال نوتیفیکیشن
//   };

//   // ✅ تابع برای آپلود مستندات یک سفارش
//   const uploadDocument = (orderId) => {
//     sendNotification(`📤 مستندات برای سفارش شماره ${orderId} بارگذاری شد!`, "info");
//   };

//   return (
//     <DashboardContext.Provider
//       value={{
//         orders,
//         completedOrders,
//         totalIncome,
//         notifications,
//         seenNotifications,
//         sendNotification,
//         markAsSeen,
//         loading,
//         addCompletedOrder,
//         uploadDocument,
//       }}
//     >
//       {children}
//     </DashboardContext.Provider>
//   );
// };

// export const useDashboard = () => useContext(DashboardContext);
import React, { createContext, useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthContext"; // اطلاعات لاگین

export const DashboardContext = createContext();

export const DashboardProvider = ({ children }) => {
  const { user, loading: authLoading } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [completedOrders, setCompletedOrders] = useState([]);
  const [totalIncome, setTotalIncome] = useState(0);
  const [notifications, setNotifications] = useState([
    { id: 1, type: "success", message: "✅ سفارش شماره ۱۲۳۴ تکمیل شد!" },
    { id: 2, type: "info", message: "ℹ️ یک سفارش جدید اضافه شد." },
    { id: 3, type: "warning", message: "⚠️ مدارک سفارش ۹۸۷۶ ارسال نشده!" },
  ]);
  const [seenNotifications, setSeenNotifications] = useState([]); // اعلان‌های دیده‌شده
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // اگر کاربر یا وضعیت لاگین در حال بارگذاری هست، از ادامه جلوگیری کن
    if (!user || authLoading) {
      setLoading(false);
      return;
    }

    // داده‌های فیک برای شبیه‌سازی API
    const fakeOrders = [
      { id: 101, item: "سفارش ۱", status: "در حال پردازش" },
      { id: 102, item: "سفارش ۲", status: "در حال پردازش" },
    ];
    const fakeCompletedOrders = [
      { id: 103, item: "سفارش ۳", status: "تکمیل شده" },
    ];
    const fakePayments = [
      { id: 1, totalPrice: 1000 },
      { id: 2, totalPrice: 2000 },
    ];
    const fakeUnseenNotifications = [
      { id: 4, type: "info", message: "ℹ️ سفارش جدیدی دریافت شده است." },
      { id: 5, type: "success", message: "✅ سفارش ۱۰۵ تکمیل شد." },
    ];
    const fakeSeenNotifications = [
      { id: 1, type: "success", message: "✅ سفارش شماره ۱۲۳۴ تکمیل شد!" },
      { id: 2, type: "info", message: "ℹ️ یک سفارش جدید اضافه شد." },
      { id: 3, type: "warning", message: "⚠️ مدارک سفارش ۹۸۷۶ ارسال نشده!" },
    ];

    // شبیه‌سازی تاخیر برای دریافت داده‌ها
    setTimeout(() => {
      setOrders(fakeOrders);
      setCompletedOrders(fakeCompletedOrders);
      setTotalIncome(fakePayments.reduce((acc, payment) => acc + payment.totalPrice, 0));
      setNotifications(fakeUnseenNotifications);
      setSeenNotifications(fakeSeenNotifications);
      setLoading(false);
    }, 1000); // ۱ ثانیه تاخیر
  }, [user, authLoading]);

  // تابع ارسال نوتیفیکیشن
  const sendNotification = async (message, type = "info") => {
    const newNotification = { id: Date.now(), message, type, seen: false };
    setNotifications((prev) => [...prev, newNotification]);
  };

  // تابع تغییر وضعیت اعلان به دیده‌شده
  const markAsSeen = async (notificationId) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== notificationId));
    const notification = notifications.find((notif) => notif.id === notificationId);
    if (notification) {
      setSeenNotifications((prev) => [notification, ...prev]);
    }
  };

  // ثبت سفارش تکمیل‌شده و ارسال نوتیفیکیشن
  const addCompletedOrder = (order) => {
    setCompletedOrders((prevOrders) => [...prevOrders, order]);
    sendNotification(`✅ شما یک سفارش را تکمیل کرده‌اید: ${order.id}`);
  };

  // تابع آپلود مستندات سفارش
  const uploadDocument = (orderId) => {
    sendNotification(`📤 مستندات برای سفارش شماره ${orderId} بارگذاری شد!`, "info");
  };

  return (
    <DashboardContext.Provider
      value={{
        orders,
        completedOrders,
        totalIncome,
        notifications,
        seenNotifications,
        sendNotification,
        markAsSeen,
        loading,
        addCompletedOrder,
        uploadDocument,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => useContext(DashboardContext);
