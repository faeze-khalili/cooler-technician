import React, { useState, useEffect } from "react";
import { sendOtpTech } from "../../services/Api";
import { useFormContext } from "../../context/FormContext";
import Button from "../button/ButtonCom";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import RulesModal from "../../pages/rules/RulesModal";

const FinalSubmitSummary = ({ onNext, onPrevious }) => {
  const { formData = {}, updateFormData } = useFormContext();
  const [accepted, setAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const [resendCooldown, setResendCooldown] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showRules, setShowRules] = useState(false);

  useEffect(() => {
    console.log("📌 اطلاعات ذخیره شده در فرم کانتکست:", formData);
  }, [formData]);

  useEffect(() => {
    if (resendCooldown > 0) {
      const timer = setTimeout(
        () => setResendCooldown(resendCooldown - 1),
        1000
      );
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [resendCooldown]);

  const handleSendOtp = async () => {
    if (!accepted) {
      toast.error("❗ لطفاً قوانین و مقررات را بپذیرید.");
      return;
    }
    setLoading(true);
    setError(null);
    setMessage(null);

    // if (process.env.NODE_ENV === "development") {
    //   toast.info("حالت توسعه فعال است - ارسال OTP شبیه‌سازی شد");
    //   updateFormData("otpSent", true);
    //   onNext();
    //   setLoading(false);
    //   return;
    // }

    try {
      console.log("📲 در حال ارسال OTP به:", formData.phone);
      const response = await sendOtpTech(formData.phone);
      console.log("✅ OTP response:", response.data);
      if (response?.Message || response?.data?.Message) {
        toast.success(response.Message || response.data.Message);
      }

      if (!response.data.UserExist) {
        updateFormData("otpSent", true);
        onNext();
      } else {
        toast.error("❌ این شماره قبلاً ثبت‌نام کرده است.");
      }
    } catch (err) {
      console.error("🚨 خطا در ارسال OTP:", err.response?.data || err.message);
      toast.error("❌ خطا در ارسال کد اعتبارسنجی.");
    }
    setLoading(false);
  };

  const handleResendOtp = async () => {
    setResendCooldown(30);
    setCanResend(false);
    await handleSendOtp();
  };

  return (
    <div className="p-4 bg-white max-w-xl mx-auto shadow-md flex flex-col h-screen">
      <div className="flex-grow overflow-y-auto">
        <h3 className="text-center text-lg font-bold mb-4">خلاصه اطلاعات</h3>

        <table className="w-full border border-gray-200 rounded-lg">
          <tbody>
            <tr>
              <td className="border px-4 py-2 font-semibold">نام</td>
              <td className="border px-4 py-2">{formData.fullName}</td>
            </tr>
            <tr>
              <td className="border px-4 py-2 font-semibold">شماره تماس</td>
              <td className="border px-4 py-2">{formData.phone}</td>
            </tr>
            <tr>
              <td className="border px-4 py-2 font-semibold">مناطق کاری</td>
              <td className="border px-4 py-2">
                {formData.ServiceAreaNames &&
                formData.ServiceAreaNames.length > 0
                  ? formData.ServiceAreaNames.join(", ")
                  : "انتخاب نشده"}
              </td>
            </tr>
            <tr>
              <td className="border px-4 py-2 font-semibold">آدرس</td>
              <td className="border px-4 py-2">{formData.address}</td>
            </tr>
          </tbody>
        </table>

        {message && <p className="text-green-500 mt-2">{message}</p>}
        {error && <p className="text-red-500 mt-2">{error}</p>}

        <div className="flex items-center gap-2 mt-10">
          <input
            type="checkbox"
            checked={accepted}
            onChange={() => setAccepted(!accepted)}
            className="w-5 h-5 text-blue-600 focus:ring-2 focus:ring-blue-400"
          />
          <div className="text-center text-sm text-gray-600">
            <p>
              با ثبت‌نام، شما با{" "}
              <button
                className="text-blue-600 underline hover:text-blue-800"
                onClick={() => setShowRules(true)}
              >
                قوانین و مقررات
              </button>{" "}
              موافقت می‌کنید.
            </p>

            <RulesModal
              isOpen={showRules}
              onClose={() => setShowRules(false)}
            />
          </div>
        </div>
      </div>

      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-lg p-4 bg-white flex flex-col gap-3">
        <Button
          className="rounded w-full"
          onClick={handleSendOtp}
          disabled={loading}
        >
          {loading ? "در حال ارسال..." : "ارسال کد"}
          <FaArrowLeft />
        </Button>
        <a
          onClick={onPrevious}
          role="button"
          className="rounded w-full text-gray-500 flex items-center justify-center gap-2 transition-all cursor-pointer text-sm"
        >
          <FaArrowRight />
          مرحله قبل
        </a>
      </div>
    </div>
  );
};

export default FinalSubmitSummary;
