import React, { useState } from "react";
import { FaMoneyBillWave, FaTools, FaShippingFast } from "react-icons/fa"; // آیکن‌های React

const PaymentSummary = () => {
  // قیمت موتورهای کولر
  const motorPrices = {
    "3500": 3500000, 
    "5500": 5000000, 
    "7500": 7000000
  };

  // هزینه نصب بر اساس نوع موتور
  const installationPrices = {
    "3500": 500000, 
    "5500": 700000, 
    "7500": 900000
  };

  const transportCost = 300000; // هزینه ارسال ثابت

  const [quantities, setQuantities] = useState({ "3500": 0, "5500": 0, "7500": 0 });

  // محاسبه هزینه‌ها
  const totalMotorCost = Object.keys(quantities).reduce(
    (acc, key) => acc + quantities[key] * motorPrices[key],
    0
  );

  const totalInstallationCost = Object.keys(quantities).reduce(
    (acc, key) => acc + quantities[key] * installationPrices[key],
    0
  );

  const totalCost = totalMotorCost + totalInstallationCost + transportCost;

  // تغییر مقدار شمارنده
  const updateQuantity = (key, change) => {
    setQuantities((prev) => ({
      ...prev,
      [key]: Math.max(0, prev[key] + change) // جلوگیری از مقادیر منفی
    }));
  };

  return (

    <div className="max-w-3xl w-full p-6 bg-white shadow-lg rounded-xl border border-gray-200 font-vazir mb-8">
      <h2 className="text-xl font-bold text-blue-900 mb-4">محاسبه هزینه</h2>

      {/* 🔹 فرم انتخاب موتور و تعداد */}
      <div className="space-y-4">
        {Object.keys(motorPrices).map((key) => (
          <div key={key} className="flex items-center justify-between bg-gray-100 p-3 rounded-lg shadow-sm">
            <div>
              <span className="text-gray-700 font-medium">موتور {key} BTU</span>
              <p className="text-xs text-gray-500">💰 قیمت: {motorPrices[key].toLocaleString()} تومان</p>
              <p className="text-xs text-gray-500">🔧 هزینه نصب: {installationPrices[key].toLocaleString()} تومان</p>
            </div>
            
            <div className="flex items-center space-x-2">
              {/* دکمه کم کردن */}
              <button 
                onClick={() => updateQuantity(key, -1)} 
                className="w-8 h-8 flex items-center justify-center bg-[#F96E2A] text-white rounded-full shadow-md hover:scale-110 transition"
              >−</button>

              {/* نمایش مقدار */}
              <span className="text-lg font-semibold text-blue-900 min-w-[30px] text-center">{quantities[key]}</span>

              {/* دکمه اضافه کردن */}
              <button 
                onClick={() => updateQuantity(key, 1)} 
                className="w-8 h-8 flex items-center justify-center bg-blue-900 text-white rounded-full shadow-md hover:scale-110 transition"
              >+</button>
            </div>
          </div>
        ))}

        {/* ✅ نمایش هزینه‌ها با آیکن‌های ریکت */}
        <div className="mt-4 p-4 bg-blue-50 rounded-lg shadow-sm border border-blue-200">
          <p className="text-sm text-blue-900 flex items-center gap-2">
            <FaMoneyBillWave className="text-[#F96E2A]" /> هزینه موتور کولر: {totalMotorCost.toLocaleString()} تومان
          </p>
          <p className="text-sm text-blue-900 flex items-center gap-2">
            <FaTools className="text-[#F96E2A]" /> هزینه نصب: {totalInstallationCost.toLocaleString()} تومان
          </p>
          <p className="text-sm text-blue-900 flex items-center gap-2">
            <FaShippingFast className="text-[#F96E2A]" /> هزینه ارسال: {transportCost.toLocaleString()} تومان
          </p>
          <p className="text-lg font-bold text-[#F96E2A] mt-4 flex items-center gap-2">
            <FaMoneyBillWave className="text-[#F96E2A]" /> هزینه نهایی: {totalCost.toLocaleString()} تومان
          </p>
        </div>
      </div>
    </div>
  );
};

export default PaymentSummary;
