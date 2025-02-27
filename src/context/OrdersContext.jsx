import React, { createContext, useContext, useEffect, useState } from "react";
import Api from "../services/Api"; // 📌 از API موجود استفاده کن
import { DashboardContext } from "./DashboardContext"; // اضافه کردن import
import { useDashboard } from "./DashboardContext"; // ✅ این خط اضافه شد

const OrdersContext = createContext();


export const OrdersProvider = ({ children }) => {
  const { setDashboardData } = useContext(DashboardContext); // استفاده از DashboardContext برای به‌روزرسانی داشبورد
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { sendNotification, addCompletedOrder } = useDashboard();


  const fetchOrders = async () => {
    try {
      setLoading(true);
      // const response = await Api.get("/orders/active");
      setOrders(response.data || []);
      // به‌روزرسانی داده‌های داشبورد
      setDashboardData({
        totalOrders: response.data.length,
        totalCompletedOrders: response.data.filter(order => order.status === "completed").length,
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

   // ✅ اضافه کردن سفارش جدید
   const addOrder = async (orderData) => {
    try {
      const response = await Api.post("/orders/new", orderData);
      setOrders((prevOrders) => [response.data, ...prevOrders]);
      sendNotification("🛎 شما یک سفارش جدید دارید!", "info");
    } catch (err) {
      console.error("❌ خطا در ثبت سفارش جدید:", err);
    }
  };

  // 🚀 تابع برای به‌روزرسانی دستی سفارش‌ها
  const refreshOrders = async () => {
    await fetchOrders();
  };

  // 📌 **تابع برای تکمیل سفارش و حذف از لیست فعال**
  const completeOrder = async (orderId) => {
    try {
      await Api.put(`/orders/complete/${orderId}`);
      setOrders((prevOrders) => prevOrders.filter((order) => order.id !== orderId)); // حذف از لیست سفارشات فعال
      addCompletedOrder(orderId);
      sendNotification(`✅ سفارش ${orderId} تکمیل شد اما مستندات هنوز آپلود نشده است!`, "warning");
   
   
    } catch (err) {
      console.error("❌ خطا در تکمیل سفارش:", err);
    }
  };

  return (
    <OrdersContext.Provider value={{ orders, loading, error, addOrder, completeOrder }}>
      {children}
    </OrdersContext.Provider>
  );
};

export const useOrders = () => useContext(OrdersContext);




