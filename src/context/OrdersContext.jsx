import React, { createContext, useContext, useEffect, useState } from "react";
import Api from "../services/Api"; // 📌 از API موجود استفاده کن

const OrdersContext = createContext();


export const OrdersProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await Api.get("/formSubmit");
      setOrders(response.data || []);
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

  // 🚀 تابع برای به‌روزرسانی دستی سفارش‌ها
  const refreshOrders = async () => {
    await fetchOrders();
  };

  // 📌 **تابع برای تکمیل سفارش و حذف از لیست فعال**
  const completeOrder = async (orderId) => {
    try {
      await Api.put(`/completeOrder/${orderId}`); // 📌 ارسال درخواست تکمیل به بک‌اند
      setOrders((prevOrders) => prevOrders.filter((order) => order.id !== orderId)); // حذف از لیست سفارشات فعال
    } catch (err) {
      console.error("❌ خطا در تکمیل سفارش:", err);
    }
  };

  return (
    <OrdersContext.Provider value={{ orders, loading, error, refreshOrders, completeOrder }}>
      {children}
    </OrdersContext.Provider>
  );
};

export const useOrders = () => useContext(OrdersContext);




