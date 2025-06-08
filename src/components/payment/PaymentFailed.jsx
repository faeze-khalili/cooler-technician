import React from "react";
import { useNavigate } from "react-router-dom";
import { FaTimesCircle } from "react-icons/fa";

const PaymentFailed = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white to-red-50 px-4">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8 text-center border-t-4 border-red-500">
        <div className="w-full flex justify-center items-center mb-6">
          <FaTimesCircle className="text-red-500 text-7xl" />
        </div>

        <h2 className="text-2xl font-bold text-red-600 mb-2">
          پرداخت ناموفق بود!
        </h2>

        <p className="text-gray-700 text-sm mb-4 whitespace-pre-line">
          متأسفانه پرداخت شما با خطا مواجه شد یا توسط شما لغو شد. لطفاً مجدد تلاش کنید یا با پشتیبانی تماس بگیرید.
        </p>

        <button
          onClick={() => navigate("/")}
          className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded transition duration-300"
        >
          بازگشت به صفحه اصلی
        </button>
      </div>
    </div>
  );
};

export default PaymentFailed;
