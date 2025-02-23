import React, { createContext, useContext, useEffect, useState } from "react";
import Api from "../services/Api";
import { AuthContext } from "./AuthContext"; // اطلاعات لاگین

export const DashboardContext = createContext();

export const DashboardProvider = ({ children }) => {
  const { user, loading: authLoading } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [completedOrders, setCompletedOrders] = useState([]);
  const [totalIncome, setTotalIncome] = useState(0);
  const [notifications, setNotifications] = useState([]); // اعلان‌ها
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = { id: 1, fullName: "ویانا افسری", phone: "09123456789" };
    const authLoading = false;

    if (!user || authLoading) {
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        const [ordersRes, completedRes, paymentsRes] = await Promise.all([
          Api.get("/formSubmit"),
          Api.get("/completedOrders"),
          Api.get("/payments"),
        ]);

        setOrders(ordersRes.data || []);
        setCompletedOrders(completedRes.data || []);
        setTotalIncome(
          paymentsRes.data.reduce((acc, payment) => acc + payment.totalPrice, 0)
        );

        // مقداردهی اعلان‌های تستی
        const fakeNotifications = [
          { id: 1, type: "success", message: "✅ سفارش شماره ۱۲۳۴ تکمیل شد!" },
          { id: 2, type: "info", message: "ℹ️ یک سفارش جدید اضافه شد." },
          {
            id: 3,
            type: "warning",
            message: "⚠️ مدارک سفارش ۹۸۷۶ ارسال نشده!",
          },
        ];

        setNotifications(fakeNotifications); // مقداردهی اعلان‌ها
      } catch (error) {
        console.error("خطا در دریافت اطلاعات داشبورد:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData(); // 🚀 اینجا اجرا بشه
  }, [user, authLoading]); // ✅ وابستگی به user و authLoading


  // ✅ تابع ارسال نوتیفیکیشن
  const sendNotification = (message, type = "info") => {
    const newNotification = { id: Date.now(), message, type };
    setNotifications((prev) => [...prev, newNotification]);
  };



  return (
    <DashboardContext.Provider
    value={{ orders, completedOrders, totalIncome, notifications, sendNotification, loading }}
    >
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => useContext(DashboardContext);
