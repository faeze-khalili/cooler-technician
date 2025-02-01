import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import Button from "../button/ButtonCom";

const PaymentSuccess = ({ formData, updateFormData, onNext }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  const [paymentStatus, setPaymentStatus] = useState(null);

  useEffect(() => {
    // گرفتن پارامترهای پرداخت از URL
    const queryParams = new URLSearchParams(location.search);
    const orderId = queryParams.get("orderId");
    const paymentToken = queryParams.get("token");

    if (!orderId || !paymentToken) {
      setPaymentStatus("error");
      setLoading(false);
      return;
    }

    // ارسال درخواست به بک‌اند برای بررسی وضعیت پرداخت
    const checkPaymentStatus = async () => {
      try {
        const response = await axios.get(`http://localhost:8000/api/payment/status`, {
          params: { orderId, token: paymentToken },
        });

        if (response.data.status === "success") {
          setPaymentStatus("success");

          // ذخیره وضعیت نهایی پرداخت در داده‌ها
          updateFormData("paymentStatus", "paid");

          // انتقال به مرحله انتخاب زمان پس از چند ثانیه
          setTimeout(() => {
            onNext(); // فراخوانی تابع انتقال به مرحله بعد
          }, 3000);
        } else {
          setPaymentStatus("failed");
        }
      } catch (error) {
        console.error("خطا در بررسی پرداخت:", error);
        setPaymentStatus("error");
      } finally {
        setLoading(false);
      }
    };

    checkPaymentStatus();
  }, [location, onNext, updateFormData]);

  return (
    <div className="p-6 bg-white rounded-lg max-w-lg mx-auto text-center">
      {loading ? (
        <p className="text-gray-600">در حال بررسی وضعیت پرداخت...</p>
      ) : paymentStatus === "success" ? (
        <div className="text-green-600">
          <h2 className="text-2xl font-semibold">پرداخت موفق بود! ✅</h2>
          <p className="mt-2">شما به مرحله بعدی منتقل خواهید شد...</p>
        </div>
      ) : paymentStatus === "failed" ? (
        <div className="text-red-600">
          <h2 className="text-2xl font-semibold">پرداخت ناموفق بود! ❌</h2>
          <p className="mt-2">لطفاً مجدداً تلاش کنید.</p>
          <Button
            onClick={() => navigate("/final-submit")}
            className="mt-4 bg-red-500 text-white"
          >
            بازگشت به پرداخت
          </Button>
        </div>
      ) : (
        <div className="text-red-600">
          <h2 className="text-2xl font-semibold">خطا در پردازش پرداخت! ❌</h2>
          <p className="mt-2">مشکلی پیش آمده است. لطفاً مجدداً امتحان کنید.</p>
          <Button
            onClick={() => navigate("/final-submit")}
            className="mt-4 bg-red-500 text-white"
          >
            بازگشت به پرداخت
          </Button>
        </div>
      )}
    </div>
  );
};

export default PaymentSuccess;
