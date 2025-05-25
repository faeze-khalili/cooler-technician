import React, { createContext, useState, useContext } from "react";

// ایجاد کانتکست جدید
const RepairContext = createContext();

// ارائه‌دهنده کانتکست
export const RepairProvider = ({ children }) => {
  // مقدار پیش‌فرض کانتکست
  const [repairData, setRepairData] = useState({
    phone: "",          
    fullName: "",            
    location: { lat: null, lng: null }, 
    fullAddress: "",       
    zone: "",
    totalCost: 0,       
    CityId: null,
    coolerSelection: [], 
    Notes: "",
    selectedTimeSlots: [], 
    deliveryTime: {
      "dayId": 2,
      "dayName": "شنبه",
      "timeSlotId": 5,
      "timeRange": "10:00-12:00"
    }, 
    paymentMethod: "", 
    paymentStatus: null, 
    DeliveryTimeSlotId:"",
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
