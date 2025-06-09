import React, { useState } from "react";
import {
  FaMoneyBillWave,
  FaTools,
  FaShippingFast,
  FaPlus,
  FaMinus,
  FaWrench,
  FaSnowflake,
} from "react-icons/fa";
import { MdOutlineMiscellaneousServices } from "react-icons/md";
import { BsHammer } from "react-icons/bs";

const PaymentSummary = ({ coolers }) => {
  const [quantities, setQuantities] = useState({});

  const updateQuantity = (id, change) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + change),
    }));
  };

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
    <div className="max-w-3xl w-full p-6 font-vazir mb-8 bg-white rounded-2xl shadow-xl">

      <div className="space-y-6">
        {coolers.map((cooler) => {
          const count = quantities[cooler.Id] || 0;
          const autoServices = cooler.RelatedServices?.filter((s) => s.IsAutoAdd) || [];
          const autoServiceCost = autoServices.reduce((sAcc, s) => sAcc + s.Price, 0);
          return (
            <div
              key={cooler.Id}
              className="flex flex-col md:flex-row items-start md:items-center justify-between bg-blue-50 border border-blue-200 p-4 rounded-xl shadow-md gap-4"
            >
              <div className="space-y-1">
                <h3 className="text-blue-900 font-semibold text-lg flex items-center gap-2">
                  <FaSnowflake className="text-blue-400" />
                  {cooler.Title}
                </h3>
                <p className="text-sm text-gray-600">
                  <FaMoneyBillWave className="inline ml-1 text-secondary" />
                  قیمت: {cooler.Price.toLocaleString()} ریال
                </p>
                {autoServices.map((s) => (
                  <p key={s.Id} className="text-sm text-gray-500">
                    <MdOutlineMiscellaneousServices className="inline ml-1 text-blue-600" />
                    {s.Title}: {s.Price.toLocaleString()} ریال
                  </p>
                ))}
                <p className="text-sm text-green-600">
                  <FaWrench className="inline ml-1" /> هزینه نصب: رایگان
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => updateQuantity(cooler.Id, -1)}
                  className="w-9 h-9 flex items-center justify-center bg-secondary hover:bg-primary-blue text-white rounded-full shadow-lg transition-transform hover:scale-110"
                >
                  <FaMinus />
                </button>

                <span className="text-xl font-bold text-blue-800 min-w-[30px] text-center">{count}</span>

                <button
                  onClick={() => updateQuantity(cooler.Id, 1)}
                  className="w-9 h-9 flex items-center justify-center bg-primary-blue hover:bg text-white rounded-full shadow-lg transition-transform hover:scale-110"
                >
                  <FaPlus />
                </button>
              </div>
            </div>
          );
        })}

        <div className="mt-6 p-5 bg-blue-100 rounded-xl shadow-inner border border-blue-200">
          <div className="space-y-2 text-blue-900 text-sm">
            <div className="flex items-center gap-2">
              <FaMoneyBillWave className="text-green-700" />
              هزینه کولرها: {totalMotorCost.toLocaleString()} ریال
            </div>
            <div className="flex items-center gap-2">
              <FaTools className="text-indigo-600" />
              خدمات جانبی: {totalAutoServiceCost.toLocaleString()} ریال
            </div>
            <div className="flex items-center gap-2">
              <FaShippingFast className="text-orange-500" />
              هزینه ارسال: رایگان
            </div>
          </div>

          <hr className="my-4 border-blue-300" />

          <div className="text-xl font-bold text-secondary flex items-center gap-2">
            <FaMoneyBillWave />
            جمع کل: {totalCost.toLocaleString()} ریال
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentSummary;
