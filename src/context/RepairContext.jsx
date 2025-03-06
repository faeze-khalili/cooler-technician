import React, { createContext, useState, useContext } from "react";

// ایجاد کانتکست جدید
const RepairContext = createContext();

// ارائه‌دهنده کانتکست
export const RepairProvider = ({ children }) => {
  const [repairData, setRepairData] = useState({
    phone: "",          // شماره موبایل
    otp: "",            // کد تأیید پیامکی
    firstName: "",      // نام
    lastName: "",       // نام خانوادگی
    nationalCode: "",   // کد ملی
    birthDate: "",      // تاریخ تولد
    location: { lat: 35.6892, lng: 51.389 }, // پیش‌فرض: تهران
    address: "",        // آدرس دقیق
    zone: "",
    coolerSelection: [], // نوع و تعداد کولرها
    totalCost: 0,       // هزینه نهایی
    paymentStatus: false, // وضعیت پرداخت
    selectedDate: null, // تاریخ سرویس
    selectedTime: null, // بازه زمانی سرویس
  });

  // تابع برای به‌روزرسانی داده‌ها
  const updateRepairData = (key, value) => {
    if (!key) {
      console.error("کلید نامعتبر است!");
      return;
    }

    setRepairData((prev) => ({ ...prev, [key]: value }));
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
