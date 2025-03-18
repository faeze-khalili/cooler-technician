import React, { useState, useEffect } from "react";
import { sendOtpTech } from "../../services/Api"; // تابع ارسال کد
import { useFormContext } from "../../context/FormContext";
import Button from "../button/ButtonCom";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";

const FinalSubmitSummary = ({ onNext, onPrevious }) => {
  const { formData = {}, updateFormData } = useFormContext();
  const [accepted, setAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const [resendCooldown, setResendCooldown] = useState(30); // شمارش معکوس برای ارسال مجدد
  const [canResend, setCanResend] = useState(false); // وضعیت ارسال مجدد

  // ✅ نمایش اطلاعات فرم در کنسول برای بررسی
  useEffect(() => {
    console.log("📌 اطلاعات ذخیره شده در فرم کانتکست:", formData);
  }, [formData]);

  // ✅ شمارش معکوس برای ارسال مجدد کد
  useEffect(() => {
    if (resendCooldown > 0) {
      const timer = setTimeout(() => setResendCooldown(resendCooldown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true); // وقتی شمارش معکوس به ۰ برسد، دکمه ارسال مجدد فعال شود
    }
  }, [resendCooldown]);

  // ✅ ارسال کد تایید و مدیریت پاسخ API
  const handleSendOtp = async () => {
    if (!accepted) {
      setError("برای ارسال کد، قوانین و مقررات را باید بپذیرید.");
      return;
    }
    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      console.log("در حال ارسال OTP به:", formData.phone);
      const response = await sendOtpTech(formData.phone);
      console.log("✅ OTP response:", response.data);

      // ✅ نمایش پیام بازگشتی از API
      setMessage(response.data.Message);

      // 🔥 بررسی وضعیت `UserExist`
      if (!response.data.UserExist) {
        // ✅ اگر `UserExist: false` بود، برو به مرحله بعد
        updateFormData("otpSent", true);
        onNext();
      } else {
        // ❌ اگر `UserExist: true` باشد، پیام خطا نمایش داده شود
        setError("❌ این شماره قبلاً ثبت‌نام کرده است.");
      }

    } catch (err) {
      console.error("🚨 خطا در ارسال OTP:", err.response?.data || err.message);
      setError("❌ خطا در ارسال کد اعتبارسنجی.");
    }

    setLoading(false);
  };

  // ✅ ارسال مجدد کد (بعد از شمارش معکوس)
  const handleResendOtp = async () => {
    setResendCooldown(30);
    setCanResend(false);
    await handleSendOtp();
  };

  return (
    <div className="p-4 bg-white max-w-md mx-auto pb-20 shadow-md h-[80vh]">
      <table className="w-full border-collapse border border-gray-300">
        <tbody>
          <tr>
            <td className="border px-3 py-2 font-semibold">نام</td>
            <td className="border px-3 py-2">{formData.fullName}</td>
          </tr>
          <tr>
            <td className="border px-3 py-2 font-semibold">شماره تماس</td>
            <td className="border px-3 py-2">{formData.phone}</td>
          </tr>
          <tr>
            <td className="border px-3 py-2 font-semibold">مناطق کاری</td>
            <td className="border px-3 py-2">
              {formData.ServiceAreaIds && formData.ServiceAreaIds.length > 0
                ? formData.ServiceAreaIds.join(", ")
                : "انتخاب نشده"}
            </td>
          </tr>
          <tr>
            <td className="border px-3 py-2 font-semibold">آدرس</td>
            <td className="border px-3 py-2">{formData.address}</td>
          </tr>
        </tbody>
      </table>

      <div className="mt-6">
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={accepted}
            onChange={(e) => setAccepted(e.target.checked)}
            className="mr-2"
          />
          <span>من قوانین و مقررات را می‌پذیرم</span>
        </label>
      </div>

      {/* نمایش پیام موفقیت یا خطا */}
      {message && <p className="text-green-500 mt-2">{message}</p>}
      {error && <p className="text-red-500 mt-2">{error}</p>}

      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white p-4 flex justify-between gap-4">
      <Button className="rounded w-[45%]" onClick={onPrevious}>
          <FaArrowRight />
          مرحله قبل
        </Button>
      {/* دکمه ارسال کد */}
        <Button
          className="rounded w-[45%]"
          onClick={handleSendOtp}
          disabled={loading}
        >
          {loading ? "در حال ارسال..." : "ارسال کد"}
          <FaArrowLeft />
        </Button>

        {/* <Button
          className={`text-sm ${
            canResend ? "text-blue-500 hover:underline" : "text-gray-400"
          }`}
          onClick={handleResendOtp}
          disabled={!canResend}
        >
          {canResend ? "ارسال مجدد کد" : `ارسال مجدد کد در ${resendCooldown} ثانیه`}
        </Button> */}

        {/* دکمه مرحله قبل */}
        
      </div>
    </div>
  );
};

export default FinalSubmitSummary;
