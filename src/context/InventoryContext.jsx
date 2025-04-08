// src/contexts/InventoryContext.js

import React, { createContext, useContext, useState, useEffect } from "react";
import Api from "../services/Api";

export const InventoryContext = createContext();

export const InventoryProvider = ({ children }) => {
  const [requests, setRequests] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null); // ✅ پیغام وضعیت

  // 🚀 دریافت تاریخچه درخواست‌ها
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await Api.get("/inventory/requests/history");
        setHistory(response.data);
      } catch (error) {
        console.error("❌ خطا در دریافت تاریخچه:", error);
      }
    };
    fetchHistory();
  }, []);

  // ✅ افزودن درخواست کالا
  const addRequest = async (requestItems) => {
    try {
      await Api.post("/inventory/requests", { items: requestItems });
      setRequests((prev) => [...prev, ...requestItems]);
      setMessage({ type: "success", text: "درخواست با موفقیت ثبت شد!" });
    } catch (error) {
      console.error("❌ خطا در ارسال درخواست:", error);
      setMessage({ type: "error", text: "خطا در ثبت درخواست!" });
    }
  };

  // ✅ تغییر وضعیت درخواست
  const updateRequestStatus = async (requestId, newStatus) => {
    try {
      await Api.put(`/inventory/requests/${requestId}`, { status: newStatus });
      setRequests((prev) =>
        prev.map((req) => (req.id === requestId ? { ...req, status: newStatus } : req))
      );
      setMessage({ type: "success", text: `وضعیت به "${newStatus}" تغییر یافت!` });
    } catch (error) {
      console.error("❌ خطا در بروزرسانی وضعیت:", error);
      setMessage({ type: "error", text: "خطا در تغییر وضعیت!" });
    }
  };

  return (
    <InventoryContext.Provider
      value={{ requests, history, addRequest, updateRequestStatus, loading, message, setMessage }}
    >
      {children}
    </InventoryContext.Provider>
  );
};

export const useInventory = () => useContext(InventoryContext);
