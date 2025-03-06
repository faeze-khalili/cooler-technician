// import React, { createContext, useContext, useEffect, useState } from "react";
// import Api from "../services/Api"; // 📌 از API موجود استفاده کن
// import { DashboardContext } from "./DashboardContext"; // اضافه کردن import
// import { useDashboard } from "./DashboardContext"; // ✅ این خط اضافه شد

// const OrdersContext = createContext();


// export const OrdersProvider = ({ children }) => {
//   const { setDashboardData } = useContext(DashboardContext); // استفاده از DashboardContext برای به‌روزرسانی داشبورد
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const { sendNotification, addCompletedOrder } = useDashboard();


//   const fetchOrders = async () => {
//     try {
//       setLoading(true);
//       // const response = await Api.get("/orders/active");
//       setOrders(response.data || []);
//       // به‌روزرسانی داده‌های داشبورد
//       setDashboardData({
//         totalOrders: response.data.length,
//         totalCompletedOrders: response.data.filter(order => order.status === "completed").length,
//       });
//     } catch (err) {
//       console.error("❌ خطا در دریافت سفارشات:", err);
//       setError("خطا در دریافت اطلاعات سفارشات.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchOrders();
//   }, []);

//    // ✅ اضافه کردن سفارش جدید
//    const addOrder = async (orderData) => {
//     try {
//       const response = await Api.post("/orders/new", orderData);
//       setOrders((prevOrders) => [response.data, ...prevOrders]);
//       sendNotification("🛎 شما یک سفارش جدید دارید!", "info");
//     } catch (err) {
//       console.error("❌ خطا در ثبت سفارش جدید:", err);
//     }
//   };

//   // 🚀 تابع برای به‌روزرسانی دستی سفارش‌ها
//   const refreshOrders = async () => {
//     await fetchOrders();
//   };

//   // 📌 **تابع برای تکمیل سفارش و حذف از لیست فعال**
//   const completeOrder = async (orderId) => {
//     try {
//       await Api.put(`/orders/complete/${orderId}`);
//       setOrders((prevOrders) => prevOrders.filter((order) => order.id !== orderId)); // حذف از لیست سفارشات فعال
//       addCompletedOrder(orderId);
//       sendNotification(`✅ سفارش ${orderId} تکمیل شد اما مستندات هنوز آپلود نشده است!`, "warning");
   
   
//     } catch (err) {
//       console.error("❌ خطا در تکمیل سفارش:", err);
//     }
//   };

//   return (
//     <OrdersContext.Provider value={{ orders, loading, error, addOrder, completeOrder }}>
//       {children}
//     </OrdersContext.Provider>
//   );
// };

// export const useOrders = () => useContext(OrdersContext);




import React, { createContext, useContext, useEffect, useState } from "react";
// فرض می‌کنیم Api به عنوان واسط فراخوانی API استفاده می‌شه؛ در اینجا فقط برای هماهنگی کد نگه داشته شده
import Api from "../services/Api";
import { DashboardContext } from "./DashboardContext"; // برای به‌روزرسانی داشبورد
import { useDashboard } from "./DashboardContext"; // استفاده از توابع داشبورد

const OrdersContext = createContext();

export const OrdersProvider = ({ children }) => {
  // فرض کنید DashboardContext دارای setDashboardData باشد تا داده‌های داشبورد رو بروز کند.
  const { setDashboardData } = useContext(DashboardContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { sendNotification, addCompletedOrder } = useDashboard();

  // تابع شبیه‌سازی دریافت سفارشات
  const fetchOrders = async () => {
    try {
      setLoading(true);
      // به جای فراخوانی واقعی API، داده‌های فیک تعریف می‌کنیم:
      // const response = await Api.get("/orders/active");
      const fakeOrders = [
        { id: 101, item: "سفارش ۱", status: "active" },
        { id: 102, item: "سفارش ۲", status: "active" },
        { id: 103, item: "سفارش ۳", status: "completed" },
      ];
      // شبیه‌سازی تاخیر دریافت داده
      await new Promise((resolve) => setTimeout(resolve, 500));
      const response = { data: fakeOrders };

      setOrders(response.data || []);
      // به‌روزرسانی داده‌های داشبورد با استفاده از داده‌های فیک
      setDashboardData({
        totalOrders: response.data.length,
        totalCompletedOrders: response.data.filter(
          (order) => order.status === "completed"
        ).length,
      });
    } catch (err) {
      console.error("❌ خطا در دریافت سفارشات:", err);
      setError("خطا در دریافت اطلاعات سفارشات.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // تابع اضافه کردن سفارش جدید (با داده فیک)
  const addOrder = async (orderData) => {
    try {
      // const response = await Api.post("/orders/new", orderData);
      // شبیه‌سازی پاسخ از API:
      const newOrder = { id: Date.now(), ...orderData, status: "active" };
      await new Promise((resolve) => setTimeout(resolve, 300));

      setOrders((prevOrders) => [newOrder, ...prevOrders]);
      sendNotification("🛎 شما یک سفارش جدید دارید!", "info");
    } catch (err) {
      console.error("❌ خطا در ثبت سفارش جدید:", err);
    }
  };

  // تابع برای به‌روزرسانی دستی سفارش‌ها
  const refreshOrders = async () => {
    await fetchOrders();
  };

  // تابع تکمیل سفارش؛ سفارش از لیست فعال حذف شده و به لیست سفارشات تکمیل‌شده اضافه می‌شود
  const completeOrder = async (orderId) => {
    try {
      // فراخوانی API برای تکمیل سفارش:
      // await Api.put(`/orders/complete/${orderId}`);
      await new Promise((resolve) => setTimeout(resolve, 300));

      // حذف سفارش از لیست سفارشات فعال
      setOrders((prevOrders) =>
        prevOrders.filter((order) => order.id !== orderId)
      );
      // ثبت سفارش تکمیل‌شده در داشبورد (به عنوان یک شیء سفارش)
      addCompletedOrder({ id: orderId, item: `سفارش ${orderId}`, status: "completed" });
      sendNotification(
        `✅ سفارش ${orderId} تکمیل شد اما مستندات هنوز آپلود نشده است!`,
        "warning"
      );
    } catch (err) {
      console.error("❌ خطا در تکمیل سفارش:", err);
    }
  };

  return (
    <OrdersContext.Provider
      value={{ orders, loading, error, addOrder, completeOrder, refreshOrders }}
    >
      {children}
    </OrdersContext.Provider>
  );
};

export const useOrders = () => useContext(OrdersContext);
