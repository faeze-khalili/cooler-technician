import React, { useState } from "react";
import axios from "axios";
import { useFormContext } from "../../context/RepairContext";
import Button from "../button/ButtonCom";

const FinalSubmit = ({ onNext }) => {
  const { formData } = useFormContext();
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    setLoading(true);

    try {
      // 1️⃣ ارسال اطلاعات سفارش به بک‌اند و دریافت Order ID
      const orderResponse = await axios.post("http://localhost:8000/api/orders", {
        userId: formData.userId, // شناسه کاربر
        items: formData.items, // اطلاعات کولرها
        location: formData.location, // موقعیت مکانی
        address: formData.address, // آدرس
        amount: formData.totalPrice, // مبلغ کل
        status: "pending", // وضعیت پرداخت (در انتظار پرداخت)
      });

      const orderId = orderResponse.data.orderId;

      // 2️⃣ ارسال درخواست به بک‌اند برای دریافت لینک درگاه پرداخت
      const paymentResponse = await axios.post("http://localhost:8000/api/payment", {
        orderId: orderId, // ارسال orderId برای پیگیری پرداخت
        amount: formData.totalPrice,
      });

      if (paymentResponse.data.paymentUrl) {
        // ✅ هدایت به درگاه پرداخت
        window.location.href = paymentResponse.data.paymentUrl;
      } else {
        alert("خطا در ایجاد پرداخت.");
      }
    } catch (error) {
      console.error("خطا در پرداخت:", error);
      alert("مشکلی در پرداخت رخ داده است.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 bg-white rounded-lg max-w-lg mx-auto text-center">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">تایید و پرداخت</h2>

      <p className="text-gray-600">مبلغ نهایی: <strong>{formData.totalPrice} تومان</strong></p>

      <div className="flex justify-between mt-8">
        <Button onClick={handlePayment} disabled={loading} className="bg-green-500 text-white">
          {loading ? "در حال پردازش..." : "پرداخت و ادامه"}
        </Button>
      </div>
    </div>
  );
};

export default FinalSubmit;
