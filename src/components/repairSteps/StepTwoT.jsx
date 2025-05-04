import React, { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { registerCustomer } from "../../redux/auth/authThunks";
import { toast } from "react-toastify";
import Button from "../button/ButtonCom";
import { ClipLoader } from "react-spinners";
import { sendOtp } from "../../services/Api";

const StepTwoT = ({ formData, updateFormData, onNext }) => {
  const dispatch = useDispatch();
  const [otp, setOtp] = useState(["", "", "", "", ""]);
  const [timer, setTimer] = useState(180);
  const [loading, setLoading] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [resendDisabled, setResendDisabled] = useState(true);
  const [otpError, setOtpError] = useState("");

  const inputsRef = useRef([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setResendDisabled(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleOtpChange = (e, index) => {
    const value = e.target.value;
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < otp.length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      const newOtp = [...otp];
      if (newOtp[index]) {
        newOtp[index] = "";
      } else if (index > 0) {
        newOtp[index - 1] = "";
        inputsRef.current[index - 1]?.focus();
      }
      setOtp(newOtp);
    }
  };

  const handleVerify = async () => {
    const enteredOtp = otp.join("");

    if (attempts >= 5) {
      toast.error("⚠️ تعداد دفعات ورود کد اشتباه بیش از حد مجاز است.");
      return;
    }

    if (timer <= 0) {
      toast.error("⏱ زمان اعتبار کد به پایان رسیده است.");
      return;
    }

    if (enteredOtp.length !== 5) {
      toast.error("❌ لطفاً کد ۵ رقمی وارد کنید.");
      return;
    }

    const { phone, fullName } = formData;
    if (!phone || !fullName) {
      toast.error("❌ اطلاعات ناقص است.");
      return;
    }

    setLoading(true);

    try {
      const res = await dispatch(registerCustomer({ phone, otp: enteredOtp, name: fullName })).unwrap();
      toast.success("✅ ورود موفقیت‌آمیز بود");
      onNext();
    } catch (error) {
      setAttempts((prev) => prev + 1);
      toast.error("❌ کد نادرست است.");
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    const { phone } = formData;
    if (!phone) {
      toast.error("❌ شماره موبایل موجود نیست.");
      return;
    }

    try {
      const res = await sendOtp(phone);
      toast.success("📤 کد مجدد ارسال شد");
      setOtp(["", "", "", "", ""]);
      setTimer(180);
      setResendDisabled(true);
    } catch (err) {
      toast.error("❌ خطا در ارسال مجدد کد");
    }
  };

  return (
    <div className="p-4 max-w-xl mx-auto shadow bg-white flex flex-col h-[70vh]">
      <div className="my-6">
        <p className="text-sm text-center text-gray-600">
          زمان باقی‌مانده: {String(Math.floor(timer / 60)).padStart(2, "0")}:{String(timer % 60).padStart(2, "0")}
        </p>

        <div className="flex justify-center gap-3 mt-8">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputsRef.current[index] = el)}
              type="text"
              maxLength={1}
              value={digit}
              onChange={(e) => handleOtpChange(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className="w-12 h-12 text-center text-lg border border-gray-300 rounded"
              disabled={timer <= 0}
            />
          ))}
        </div>

        {otpError && (
          <p className="text-red-500 text-sm mt-2 text-center">{otpError}</p>
        )}
      </div>

      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-md px-4">
        <div className="bg-white p-4 flex flex-col gap-3">
          <Button
            onClick={handleVerify}
            disabled={loading || timer <= 0 || otp.some((d) => d === "")}
          >
            {loading ? <ClipLoader size={20} color="#1e3a8a" /> : "تأیید کد"}
          </Button>

          {!resendDisabled && (
            <Button onClick={handleResendOtp} className="text-blue-500 underline" disabled={loading}>
              ارسال مجدد کد
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default StepTwoT;
