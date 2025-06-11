import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";

const PaymentSuccess = () => {
  const navigate = useNavigate();
  const [redirectTime, setRedirectTime] = useState(10);

  // اطلاعات ذخیره‌شده از صفحه قبل
  const requestId = localStorage.getItem("requestId");
  const authority = localStorage.getItem("authority");
  const paymentStatus = localStorage.getItem("paymentStatus");
  const status = localStorage.getItem("status");
  const message =
    localStorage.getItem("paymentMessage") || "پرداخت با موفقیت انجام شد ✅";

  useEffect(() => {
    const timer = setInterval(() => {
      setRedirectTime((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          navigate("/user-dashboard");
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white to-green-50 px-4">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8 text-center border-t-4 border-green-500">
        <div className="flex justify-center mb-6">
          <FaCheckCircle className="text-green-500 text-7xl" />
        </div>

        <h2 className="text-2xl font-bold text-green-600 mb-2">
          پرداخت موفق بود!
        </h2>

        <p className="text-gray-700 text-sm mb-4 whitespace-pre-line">
          {message}
        </p>

        <div className="relative w-full bg-gray-200 h-3 rounded-full mb-3 overflow-hidden">
          <div
            className="bg-green-500 h-3 rounded-full transition-all"
            style={{
              width: `${((10 - redirectTime) / 10) * 100}%`,
              transition: "width 1s linear",
            }}
          />
        </div>
        <p className="text-xs text-gray-500 mb-4">
          در حال انتقال به داشبورد در {redirectTime} ثانیه...
        </p>

        <div className="mt-6 text-right text-sm bg-gray-50 border border-gray-200 rounded-md p-4 text-gray-800">
          <h4 className="font-semibold mb-2">اطلاعات پرداخت:</h4>
          <p>
            شماره سفارش: <b>{requestId}</b>
          </p>
          <p>
            کد رهگیری پرداخت: <b>{authority?.slice(-6)}</b>
          </p>{" "}
          <p>
            وضعیت سیستم: <b>{status}</b>
          </p>
          <p>
            وضعیت نهایی پرداخت: <b>{paymentStatus}</b>
          </p>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;
