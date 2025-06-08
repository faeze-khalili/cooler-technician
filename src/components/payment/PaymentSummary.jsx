import React, { useState } from "react";
import { FaMoneyBillWave, FaTools, FaShippingFast } from "react-icons/fa";

const PaymentSummary = ({ coolers }) => {
  const [quantities, setQuantities] = useState({});

  const updateQuantity = (id, change) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + change),
    }));
  };

  // محاسبه مجموع هزینه‌ها
  const totalMotorCost = coolers.reduce((acc, cooler) => {
    const count = quantities[cooler.Id] || 0;
    return acc + count * cooler.Price;
  }, 0);

  const totalAutoServiceCost = coolers.reduce((acc, cooler) => {
    const count = quantities[cooler.Id] || 0;
    const autoServices = cooler.RelatedServices?.filter((s) => s.IsAutoAdd) || [];
    const autoServiceCost = autoServices.reduce((sAcc, s) => sAcc + s.Price, 0);
    return acc + count * autoServiceCost;
  }, 0);

  const totalCost = totalMotorCost + totalAutoServiceCost;

  return (
    <div className="max-w-3xl w-full p-6 font-vazir mb-8">
      <h2 className="text-xl font-bold text-blue-900 mb-4">محاسبه هزینه</h2>

      {/* لیست کولرها */}
      <div className="space-y-4">
        {coolers.map((cooler) => {
          const count = quantities[cooler.Id] || 0;
          const autoServices = cooler.RelatedServices?.filter((s) => s.IsAutoAdd) || [];
          const autoServiceCost = autoServices.reduce((sAcc, s) => sAcc + s.Price, 0);
          return (
            <div key={cooler.Id} className="flex items-center justify-between bg-blue-50 border border-blue-300 p-3 rounded-lg shadow-lg">
              <div>
                <span className="text-gray-700 font-medium">{cooler.Title}</span>
                <p className="text-xs text-gray-500">💰 قیمت: {cooler.Price.toLocaleString()} تومان</p>
                {autoServices.map((s) => (
                  <p key={s.Id} className="text-xs text-gray-500">➕ {s.Title}: {s.Price.toLocaleString()} تومان</p>
                ))}
                <p className="text-xs text-gray-500">🔧 هزینه نصب: رایگان</p>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => updateQuantity(cooler.Id, -1)}
                  className="w-8 h-8 flex items-center justify-center bg-secondary text-white rounded-full shadow-md hover:scale-110 transition"
                >−</button>

                <span className="text-lg font-semibold text-blue-900 min-w-[30px] text-center">{count}</span>

                <button
                  onClick={() => updateQuantity(cooler.Id, 1)}
                  className="w-8 h-8 flex items-center justify-center bg-blue-900 text-white rounded-full shadow-lg hover:scale-110 transition"
                >+</button>
              </div>
            </div>
          );
        })}

        {/* نمایش نهایی هزینه‌ها */}
        <div className="mt-4 p-4 bg-blue-50 rounded-lg shadow-lg border border-blue-300">
          <p className="text-sm text-blue-900 flex items-center gap-2">
            <FaMoneyBillWave className="text-secondary" /> هزینه کولر: {totalMotorCost.toLocaleString()} تومان
          </p>
          <p className="text-sm text-blue-900 flex items-center gap-2">
            <FaTools className="text-secondary" /> خدمات جانبی: {totalAutoServiceCost.toLocaleString()} تومان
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
