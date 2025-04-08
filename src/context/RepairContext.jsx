import React, { createContext, useState, useContext } from "react";

// ایجاد کانتکست جدید
const RepairContext = createContext();

// ارائه‌دهنده کانتکست
export const RepairProvider = ({ children }) => {
  // مقدار پیش‌فرض کانتکست
const [repairData, setRepairData] = useState({
  phone: "",          
  fullName: "",            
  location: { lat: 35.6892, lng: 51.389 }, 
  fullAddress: "",       
  zone: "",
  totalCost: 0,       
  paymentStatus: false,
  CityId: null,  // مقدار شهر
  coolerSelection: [
    {
      Id: 1,
      Model: "5000 سپهران",
      Brand: "سپهران",
      count: 2,
      price: 100000000,
      selectedServices: [
        {
          Id: 3,
          Title: "پوشال نصاب",
          Price: 10000000,
          IsAutoAdd: true,
          IsSelected: true,
        }
      ]
    },
  ],
  Notes: "",
  selectedTimeSlots: [],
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
