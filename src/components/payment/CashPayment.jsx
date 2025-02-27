import React from "react";
import { FaMoneyBillWave, FaCheckCircle } from "react-icons/fa";

const CashPayment = () => {
  return (
    <div className="p-6 bg-white shadow-lg rounded-xl border border-gray-200 font-vazir">
      <h2 className="text-xl font-bold text-blue-900 mb-4 flex items-center gap-2">
        <FaMoneyBillWave className="text-[#F96E2A]" /> پرداخت نقدی
      </h2>
      <p className="text-gray-700 text-right mb-4 text-sm leading-relaxed">
        در روش پرداخت نقدی، کاربران می‌توانند مبلغ نهایی را به‌صورت کامل پرداخت کرده و فرآیند تعویض موتور کولر را بدون نیاز به دریافت اعتبار بانکی انجام دهند.
      </p>

      {/* مراحل پرداخت نقدی */}
      <ul className="text-sm text-gray-700 list-disc pl-5 space-y-2">
        <li className="flex items-center gap-2">
          <FaCheckCircle className="text-[#F96E2A]" />
          انتخاب نوع و تعداد موتور کولر موردنظر
        </li>
        <li className="flex items-center gap-2">
          <FaCheckCircle className="text-[#F96E2A]" />
          بررسی هزینه‌ها و تأیید مبلغ نهایی
        </li>
        <li className="flex items-center gap-2">
          <FaCheckCircle className="text-[#F96E2A]" />
          پرداخت آنلاین از طریق درگاه بانکی
        </li>
        <li className="flex items-center gap-2">
          <FaCheckCircle className="text-[#F96E2A]" />
          ثبت سفارش و هماهنگی برای نصب
        </li>
      </ul>
    </div>
  );
};

export default CashPayment;
