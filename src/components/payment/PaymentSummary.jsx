import React, { useState } from "react";
import { FaMoneyBillWave, FaTools, FaShippingFast } from "react-icons/fa";

const PaymentSummary = () => {
  // قیمت ثابت برای موتورهای مجاز
  const motorPrices = {
    "5500": 12000000,
    "7500": 12000000
  };

  // هزینه نصب رایگان
  const installationPrices = {
    "5500": 0,
    "7500": 0
  };

  const transportCost = 0; // هزینه ارسال = رایگان

  const [quantities, setQuantities] = useState({ "5500": 0, "7500": 0 });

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
    <div className="max-w-3xl w-full p-6 font-vazir mb-8">
      <h2 className="text-xl font-bold text-blue-900 mb-4">محاسبه هزینه</h2>

      {/* فرم انتخاب موتور و تعداد */}
      <div className="space-y-4">
        {Object.keys(motorPrices).map((key) => (
          <div key={key} className="flex items-center justify-between bg-blue-50 border border-blue-300 p-3 rounded-lg shadow-lg">
            <div>
              <span className="text-gray-700 font-medium">موتور {key} BTU</span>
              <p className="text-xs text-gray-500">💰 قیمت: {motorPrices[key].toLocaleString()} تومان</p>
              <p className="text-xs text-gray-500">🔧 هزینه نصب: رایگان</p>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => updateQuantity(key, -1)}
                className="w-8 h-8 flex items-center justify-center bg-secondary text-white rounded-full shadow-md hover:scale-110 transition"
              >−</button>

              <span className="text-lg font-semibold text-blue-900 min-w-[30px] text-center">{quantities[key]}</span>

              <button
                onClick={() => updateQuantity(key, 1)}
                className="w-8 h-8 flex items-center justify-center bg-blue-900 text-white rounded-full shadow-lg hover:scale-110 transition"
              >+</button>
            </div>
          </div>
        ))}

        {/* نمایش هزینه‌ها */}
        <div className="mt-4 p-4 bg-blue-50 rounded-lg shadow-lg border border-blue-300">
          <p className="text-sm text-blue-900 flex items-center gap-2">
            <FaMoneyBillWave className="text-secondary" /> هزینه موتور کولر: {totalMotorCost.toLocaleString()} تومان
          </p>
          <p className="text-sm text-blue-900 flex items-center gap-2">
            <FaTools className="text-secondary" /> هزینه نصب: رایگان
          </p>
          <p className="text-sm text-blue-900 flex items-center gap-2">
            <FaShippingFast className="text-secondary" /> هزینه ارسال: رایگان
          </p>
          <p className="text-lg font-bold text-secondary mt-4 flex items-center gap-2">
            <FaMoneyBillWave className="text-secondary" /> هزینه نهایی: {totalCost.toLocaleString()} تومان
          </p>
        </div>
      </div>
    </div>
  );
};

export default PaymentSummary;
