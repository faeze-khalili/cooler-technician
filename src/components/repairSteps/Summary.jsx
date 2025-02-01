import React, { useState, useEffect } from "react";
import axios from "axios";

const Summary = ({ onPrevious, formData }) => {
  const [loading, setLoading] = useState(false); // وضعیت بارگذاری
  const [successMessage, setSuccessMessage] = useState(""); // پیام موفقیت‌آمیز

  // تابع ارسال داده‌ها به بک‌اند
  const handleSubmit = async () => {
    setLoading(true);
    setSuccessMessage("");

    try {
      // ارسال اطلاعات نهایی به بک‌اند
      const response = await axios.post(
        "http://localhost:8000/api/submit",
        formData
      );

      if (response.status === 200) {
        setSuccessMessage("اطلاعات با موفقیت ارسال شد!");
        // هدایت به صفحه نهایی یا هر عملیات دیگر
        setTimeout(() => {
          window.location.href = "/dashboard"; // هدایت به داشبورد یا صفحه اصلی
        }, 2000);
      }
    } catch (error) {
      console.error("خطا در ارسال اطلاعات:", error);
      alert("ارسال اطلاعات با خطا مواجه شد. لطفاً دوباره تلاش کنید.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md max-w-xl mx-auto">
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-4">
        خلاصه اطلاعات
      </h2>
      <p className="text-gray-600 text-center mb-6">
        لطفاً اطلاعات وارد شده را بررسی و تایید کنید.
      </p>

      {/* نمایش اطلاعات */}
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-700">اطلاعات شخصی:</h3>
          <p className="text-gray-600">نام: {formData.firstName || "نامشخص"}</p>
          <p className="text-gray-600">
            نام خانوادگی: {formData.lastName || "نامشخص"}
          </p>
          <p className="text-gray-600">
            کد ملی: {formData.nationalCode || "نامشخص"}
          </p>
          <p className="text-gray-600">
            تاریخ تولد: {formData.birthDate || "نامشخص"}
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-700">اطلاعات تماس:</h3>
          <p className="text-gray-600">
            شماره موبایل: {formData.phone || "نامشخص"}
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-700">لوکیشن:</h3>
          <p className="text-gray-600">
            آدرس: {formData.address || "آدرس وارد نشده"}
          </p>
          <p className="text-gray-600">
            مختصات:{" "}
            {formData.location
              ? `${formData.location.lat}, ${formData.location.lng}`
              : "مختصات وارد نشده"}
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-700">اطلاعات کولر:</h3>
          <p className="text-gray-600">
            نوع کولر: {formData.coolerType || "مشخص نشده"}
          </p>
          <p className="text-gray-600">
            تعداد کولر: {formData.coolerCount || "مشخص نشده"}
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-700">
            اطلاعات پرداخت:
          </h3>
          <p className="text-gray-600">
            مبلغ پرداختی: {formData.totalPrice || 0} تومان
          </p>
          <p className="text-gray-600">
            وضعیت پرداخت:{" "}
            {formData.paymentStatus ? "موفق" : "ناموفق یا ثبت نشده"}
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-700">بازه زمانی:</h3>
          <p className="text-gray-600">
            تاریخ انتخاب شده: {formData.selectedDate || "تاریخ وارد نشده"}
          </p>
          <p className="text-gray-600">
            بازه زمانی: {formData.selectedTimeSlot || "بازه وارد نشده"}
          </p>
        </div>
      </div>

      {/* دکمه‌ها */}
      <div className="flex justify-between mt-6">
        <button
          onClick={onPrevious}
          className="bg-gray-300 text-gray-700 px-6 py-2 rounded hover:bg-gray-400"
        >
          بازگشت
        </button>
        <button
          onClick={handleSubmit}
          className={`px-6 py-2 rounded text-white ${
            loading
              ? "bg-blue-300 cursor-not-allowed"
              : "bg-blue-500 hover:bg-blue-600"
          }`}
          disabled={loading}
        >
          {loading ? "در حال ارسال..." : "تایید و ارسال"}
        </button>
      </div>

      {/* پیام موفقیت‌آمیز */}
      {successMessage && (
        <p className="text-green-500 text-center mt-4">{successMessage}</p>
      )}
    </div>
  );
};

export default Summary;
