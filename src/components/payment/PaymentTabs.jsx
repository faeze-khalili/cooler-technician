
import React, { useState } from "react";
import CashPayment from "./CashPayment";
import InstallmentPayment from "./InstallmentPayment";
import { FaMoneyBillWave, FaUniversity } from "react-icons/fa";

const PaymentTabs = () => {
  const [activeTab, setActiveTab] = useState("cash"); // ✅ کنترل تب فعال

  return (
    <div className="mx-auto bg-white text-blue-900 rounded-xl overflow-hidden border border-gray-300 w-full max-w-3xl">
      {/* ✅ نوار تب‌ها */}
      <div className="flex border-b-2 border-gray-300">
        <button
          className={`flex-1 py-3 flex items-center justify-center gap-2 text-lg font-semibold transition-colors 
          ${activeTab === "cash" ? "bg-secondary text-white" : "bg-blue-50 text-gray-800 hover:bg-gray-200"}`}
          onClick={() => setActiveTab("cash")}
        >
          <FaMoneyBillWave className="text-xl" />
          پرداخت نقدی
        </button>

        <button
          className={`flex-1 py-3 flex items-center justify-center gap-2 text-lg font-semibold transition-colors 
          ${activeTab === "installment" ? "bg-secondary text-white" : "bg-blue-50 text-gray-800 hover:bg-gray-200"}`}
          onClick={() => setActiveTab("installment")}
        >
          <FaUniversity className="text-xl" />
          پرداخت اقساطی
        </button>
      </div>

      {/* ✅ محتوای تب‌ها */}
      <div className="p-4 min-h-[250px]">
        {activeTab === "cash" && <CashPayment />}
        {activeTab === "installment" && <InstallmentPayment />}
      </div>
    </div>
  );
};

export default PaymentTabs;
