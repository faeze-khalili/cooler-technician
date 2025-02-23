import React, { useState, useEffect, useRef, useContext } from "react";

import { AuthContext } from "../../context/AuthContext";
import { sendOtp } from "../../services/Api";

const OTPVerify = ({ phone }) => {
  const { login } = useContext(AuthContext);
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [attempts, setAttempts] = useState(0);
  const [timer, setTimer] = useState(90);
  const [resendDisabled, setResendDisabled] = useState(true);
  const inputsRef = useRef([]);

  // 📌 **مدیریت تایمر ارسال مجدد OTP**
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

    let newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 3) {
      inputsRef.current[index + 1]?.focus();
    }

    if (newOtp.every((digit) => digit !== "")) {
      handleVerify(newOtp.join(""));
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
  };

  // 📌 **امکان Paste کردن کل OTP**
  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").trim();

    if (/^\d{4}$/.test(pastedData)) {
      setOtp(pastedData.split(""));
      inputsRef.current[3]?.focus();
      handleVerify(pastedData); // ارسال خودکار در صورت ورود از کلیپ‌بورد
    }
  };

  // 📌 **ارسال مجدد OTP**
  const handleResendOtp = async () => {
    setResendDisabled(true);
    setTimer(90);
    try {
      await sendOtp(phone);
    } catch {
      setError("❌ خطا در ارسال مجدد کد.");
    }
  };

  // 📌 **تأیید OTP و ورود کاربر**
  const handleVerify = async (enteredOtp) => {
    if (attempts >= 3) {
      setError("⚠️ شما بیش از حد کد اشتباه وارد کرده‌اید. لطفاً مجدداً درخواست ارسال کد دهید.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await login(phone, enteredOtp);
    } catch {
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
      <div className="flex gap-2">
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
            className="w-12 h-12 text-center text-xl border border-gray-300 rounded focus:border-blue-500"
          />
        ))}
      </div>

      <button onClick={() => handleVerify(otp.join(""))} disabled={loading || otp.includes("")} className="mt-4 bg-green-500 text-white px-6 py-2 rounded">
        {loading ? "در حال بررسی..." : "تأیید و ورود"}
      </button>

      {error && <p className="mt-4 text-center text-red-500">{error}</p>}

      <p className="text-gray-700 mt-4 text-sm">
        ارسال مجدد کد تا <span className="font-bold">{timer}</span> ثانیه دیگر
      </p>

      <button onClick={handleResendOtp} disabled={resendDisabled} className={`mt-2 px-4 py-2 rounded ${resendDisabled ? "bg-gray-400 cursor-not-allowed" : "bg-blue-500 text-white hover:bg-blue-600"}`}>
        ارسال مجدد کد
      </button>
    </div>
  );
};

export default OTPVerify;
