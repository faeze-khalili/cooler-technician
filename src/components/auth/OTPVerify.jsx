import React, { useState, useEffect, useRef, useContext } from "react";
import Button from "../button/ButtonCom";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { sendOtpTech } from "../../services/Api";

const OTPVerify = ({ phone, onSuccess }) => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [otp, setOtp] = useState(["", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [attempts, setAttempts] = useState(0);
  const [timer, setTimer] = useState(180);
  const [resendDisabled, setResendDisabled] = useState(true);
  const inputsRef = useRef([]);

  useEffect(() => {
    if (otp.every((digit) => digit !== "")) {
      setTimeout(() => handleVerify(otp.join("")), 500);
    }
  }, [otp]);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
      return () => clearInterval(interval);
    } else {
      setResendDisabled(false);
    }
  }, [timer]);

  // 📌 **مدیریت ورود اطلاعات در فیلد OTP**
  const handleOtpChange = (e, index) => {
    const value = e.target.value;
    if (!/^\d?$/.test(value)) return; // فقط عدد مجاز است

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 4) {
      inputsRef.current[index + 1]?.focus();
    }

    if (newOtp.every((digit) => digit !== "")) {
      setTimeout(() => handleVerify(newOtp.join("")), 500);
    }
  };

  // 📌 **مدیریت دکمه Backspace**
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      let newOtp = [...otp];

      if (newOtp[index]) {
        newOtp[index] = "";
      } else if (index > 0) {
        newOtp[index - 1] = "";
        inputsRef.current[index - 1]?.focus();
      }

      setOtp(newOtp);
    }
    if (e.key === "Enter" && !otp.includes("")) {
      handleVerify(otp.join("")); // ✅ ارسال OTP با دکمه Enter
    }
  };

  // 📌 **امکان Paste کردن کل OTP**
  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").trim();

    if (/^\d{5}$/.test(pastedData)) {
      setOtp(pastedData.split(""));
      inputsRef.current[4]?.focus();
      handleVerify(pastedData); // ارسال خودکار در صورت ورود از کلیپ‌بورد
    }
  };

  const handleResendOtp = async () => {
    setError(null); // پاک کردن ارور قبلی
    setLoading(true);

    try {
      const response = await sendOtpTech(phone);

      // فقط اگه موفق بود:
      setError(response.data.Message || "✅ کد با موفقیت ارسال شد");
      setTimer(180);
      setResendDisabled(true);
    } catch (err) {
      console.error(
        "❌ خطا در ارسال مجدد کد:",
        err.response?.data || err.message
      );
      setError("❌ خطا در ارسال مجدد کد. لطفاً بعداً دوباره تلاش کنید.");
      setResendDisabled(false); // کاربر بتونه مجدد تلاش کنه
    } finally {
      setLoading(false);
    }
  };

  // 📌 **تأیید OTP و ورود کاربر**
  const handleVerify = async (enteredOtp) => {
    if (attempts >= 3) {
      setError(
        "⚠️ شما بیش از حد کد اشتباه وارد کرده‌اید. لطفاً مجدداً درخواست ارسال کد دهید."
      );
      setResendDisabled(false);
      return;
    }
    if (timer <= 0) {
      setError("❌ کد منقضی شده است. لطفاً ارسال مجدد را بزنید.");
      return;
    }
    if (otp.join("").length !== 5) {
      setError("❌ کد باید دقیقاً ۵ رقمی باشد.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      console.log("📌 شماره ارسال‌شده به سرور:", phone);
      console.log("📌 otpارسال شده", enteredOtp);

      try {
        await login(phone, enteredOtp);
        onSuccess?.();
      } catch (err) {
        setAttempts(attempts + 1);
        setError("❌ کد اشتباه است.");
      }
    } catch (err) {
      setAttempts(attempts + 1);
      setError("❌ کد اشتباه است.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <h2 className="text-xl font-semibold mb-4">کد تأیید را وارد کنید</h2>

      {/* 📌 فیلدهای OTP */}
      <div className="flex gap-2 otp-container">
        {otp.map((digit, index) => (
          <input
            key={index}
            type="text"
            maxLength="1"
            dir="ltr"
            value={digit}
            onChange={(e) => handleOtpChange(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            onPaste={handlePaste}
            ref={(el) => (inputsRef.current[index] = el)}
            className="w-12 h-12 text-center text-lg border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
            inputMode="numeric"
            disabled={timer <= 0} // ❗ بعد از اتمام تایمر، این فیلدها غیرفعال می‌شوند
            autoComplete="one-time-code" // ✅ اضافه کردن ویژگی پر شدن خودکار
          />
        ))}
      </div>

      {timer > 0 ? (
        <Button
          onClick={handleVerify}
          disabled={loading || otp.includes("")}
          className="mt-4 px-6 py-2 rounded"
        >
          {loading ? "در حال بررسی..." : "تأیید و ورود"}
        </Button>
      ) : (
        <Button
          onClick={handleResendOtp}
          disabled={loading}
          className="mt-4 px-6 py-2 rounded"
        >
          {loading ? "در حال ارسال مجدد..." : "ارسال مجدد کد"}
        </Button>
      )}

      {error && <p className="mt-4 text-center text-red-500">{error}</p>}

      {/* تایمر */}
      {timer > 0 && (
        <p className="text-gray-700 mt-4 text-sm">
          ارسال مجدد کد تا <span className="font-bold">{timer}</span> ثانیه دیگر
        </p>
      )}
    </div>
  );
};

export default OTPVerify;
