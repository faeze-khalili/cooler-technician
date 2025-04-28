import React from "react";
import { FaUniversity, FaCheckCircle } from "react-icons/fa";

const InstallmentPayment = () => {
  return (
    <div className="p-6 bg-white shadow-lg rounded-xl border border-gray-200 font-vazir">
      <h2 className="text-xl font-bold text-blue-900 mb-4 flex items-center gap-2">
        <FaUniversity className="text-secondary" /> پرداخت اقساطی
      </h2>
      <p className="text-gray-700 text-right mb-4 text-sm leading-relaxed">
        در روش پرداخت اقساطی، کاربران می‌توانند با دریافت اعتبار از بانک‌های طرف قرارداد، هزینه تعویض موتور کولر را به‌صورت اقساطی پرداخت کنند.
      </p>

      {/* مراحل پرداخت اقساطی */}
      <ul className="text-sm text-gray-700 list-disc pl-5 space-y-2">
        <li className="flex items-center gap-2">
          <FaCheckCircle className="text-secondary" />
          انتخاب نوع و تعداد موتور کولر موردنظر
        </li>
        <li className="flex items-center gap-2">
          <FaCheckCircle className="text-secondary" />
          مراجعه به بانک‌های طرف قرارداد و دریافت اعتبار
        </li>
        <li className="flex items-center gap-2">
          <FaCheckCircle className="text-secondary" />
          ثبت کد اعتبار دریافتی در سیستم
        </li>
        <li className="flex items-center gap-2">
          <FaCheckCircle className="text-secondary" />
          ثبت سفارش و هماهنگی برای نصب
        </li>
      </ul>
    </div>
  );
};

export default InstallmentPayment;
