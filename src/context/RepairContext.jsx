import React, { createContext, useState, useContext } from "react";

// ایجاد کانتکست جدید
const RepairContext = createContext();

// ارائه‌دهنده کانتکست
export const RepairProvider = ({ children }) => {
  const [repairData, setRepairData] = useState({
    phone: "",          
    fullName: "",            
    location: { lat: 35.6892, lng: 51.389 }, 
    address: "",       
    zone: "",
    totalCost: 0,       
    paymentStatus: false,
    CityId: null,  // 🔹 مقدار شهر
    LocationId: null,  // 🔹 مقدار `LocationId`
    coolerSelection: [], 
    selectedTimeSlots: [],
    transactionId: null,  
    paymentMethod: "cash", 
    paymentStatus: null, 
  });

  // تابع برای به‌روزرسانی داده‌ها
  const updateRepairData = (key, value) => {
    if (!key) {
      console.error("کلید نامعتبر است!");
      return;
    }

    if (typeof key === "object") {
      setRepairData((prev) => ({ ...prev, ...key }));
    } else {
      setRepairData((prev) => ({ ...prev, [key]: value }));
    }
  };

  // مقدار پیش‌فرض کانتکست
  const value = { repairData, updateRepairData };

  return (
    <RepairContext.Provider value={value}>
      {children}
    </RepairContext.Provider>
  );
};

// هوک برای استفاده از کانتکست
export const useRepairContext = () => {
  const context = useContext(RepairContext);
  if (!context) {
    throw new Error("useRepairContext باید در RepairProvider استفاده شود.");
  }
  return context;
};
