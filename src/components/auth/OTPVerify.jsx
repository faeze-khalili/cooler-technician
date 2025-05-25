import React, { useState, useEffect, useRef } from "react";
import Button from "../button/ButtonCom";
import { useNavigate } from "react-router-dom";
import { sendOtpTech } from "../../services/Api";
import { useDispatch } from "react-redux";
import { loginTechnician } from "../../redux/auth/authThunks";
import { toast } from "react-toastify";


const OTPVerify = ({ phone, onSuccess, externalError }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const MAX_ATTEMPTS = 3;
  const OTP_LENGTH = 5;
  const INITIAL_TIMER = 180;

  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(""));
  const [loading, setLoading] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [timer, setTimer] = useState(INITIAL_TIMER);
    const [isTimerActive, setIsTimerActive] = useState(false);
  
  const [otpError, setOtpError] = useState("");
  const [inputsDisabled, setInputsDisabled] = useState(false);
  const [resendDisabled, setResendDisabled] = useState(true);

  const inputsRef = useRef([]);

  // مدیریت تایمر
  useEffect(() => {
    if (timer <= 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  // فعال‌سازی دکمه "ارسال مجدد"
  useEffect(() => {
    if (timer <= 0 || externalError || attempts >= MAX_ATTEMPTS) {
      setResendDisabled(false);
    }
  }, [timer, externalError, attempts]);

  // تنظیم ارورهای بیرونی
  useEffect(() => {
    if (externalError) {
      setOtpError(externalError);
      if (attempts >= MAX_ATTEMPTS) {
        setInputsDisabled(true);
      }
    }
  }, [externalError]);

  // فوکوس روی اولین فیلد
  useEffect(() => {
    inputsRef.current[0]?.focus();
  }, []);

  const handleOtpChange = (e, index) => {
    const value = e.target.value;
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < OTP_LENGTH - 1) {
      inputsRef.current[index + 1]?.focus();
    }

    if (newOtp.every((digit) => digit !== "")) {
      setTimeout(() => handleVerify(newOtp.join("")), 200);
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

    if (e.key === "Enter" && otp.every((d) => d !== "")) {
      handleVerify(otp.join(""));
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").trim();

    if (new RegExp(`^\\d{${OTP_LENGTH}}$`).test(pasted)) {
      setOtp(pasted.split(""));
      inputsRef.current[OTP_LENGTH - 1]?.focus();
      setTimeout(() => handleVerify(pasted), 200);
    }
  };

  const handleResendOtp = async () => {
    setOtpError("");
    setLoading(true);
    setInputsDisabled(false);
    setAttempts(0);
    setOtp(Array(OTP_LENGTH).fill(""));
    try {
      const res = await sendOtpTech(phone);
      toast.success(res.data.Message || "✅ کد با موفقیت ارسال شد");
      setTimer(INITIAL_TIMER);
      console.log("Reset!");
      setResendDisabled(true);
    } catch (err) {
      toast.error("❌ خطا در ارسال مجدد کد");
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (enteredOtp) => {
    if (attempts >= MAX_ATTEMPTS) {
      toast.error("⚠️ بیش از حد کد اشتباه وارد کرده‌اید.");
      setInputsDisabled(true);
      return;
    }

    if (timer <= 0) {
      toast.error("❌ کد منقضی شده است.");
      setInputsDisabled(true);
      return;
    }

    if (enteredOtp.length !== OTP_LENGTH) {
      toast.error("❌ کد باید دقیقاً ۵ رقمی باشد.");
      return;
    }

    setLoading(true);
    try {
      await dispatch(loginTechnician({ phone, otp: enteredOtp })).unwrap();
      toast.success("✅ ورود با موفقیت انجام شد");
      onSuccess?.();
    } catch (err) {
      const serverMsg = err?.response?.data?.message || "❌ کد نادرست است.";
      setOtp(["", "", "", "", ""]);
      toast.error(serverMsg);
      setAttempts((prev) => {
        const next = prev + 1;
        if (next >= MAX_ATTEMPTS) {
          setInputsDisabled(true);
        }
        return next;
      });
      setOtpError(serverMsg);
      inputsRef.current[0]?.focus();
    } finally {
      setLoading(false);
    }
  };

  const ErrorBox = ({ message }) => (
    <div className="bg-red-100 text-red-700 text-sm rounded px-4 py-2 text-center mt-4 shadow-sm">
      {message}
    </div>
  );

  return (
    <div className="flex flex-col items-center">
      <h2 className="text-xl text-right font-semibold mb-4 text-blue-800">
        کد تأیید را وارد کنید
      </h2>
     
      {timer > 0 && (
          <p className="text-blue-900 text-sm text-center mb-4">
          زمان باقی‌مانده: {String(Math.floor(timer / 60)).padStart(2, "0")}:
          {String(timer % 60).padStart(2, "0")}
        </p>
        
      )}

      <div className="flex gap-3 otp-container mb-6">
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
            className="w-14 h-14 text-center text-2xl border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-150 shadow-sm"
            inputMode="numeric"
            autoComplete="one-time-code"
            disabled={inputsDisabled || timer <= 0}
          />
        ))}
      </div>
     

      {otpError && (
        <p className="bg-red-100 text-red-700 text-sm rounded px-4 py-2 text-center my-4 mb-4 shadow-sm">
          {otpError}
        </p>
      )}

      {resendDisabled ? (
        <Button
          onClick={() => handleVerify(otp.join(""))}
          disabled={loading || otp.includes("") || inputsDisabled || timer <= 0}
          className="px-6 py-2 text-lg font-semibold"
        >
          {loading ? "در حال بررسی..." : "تأیید و ورود"}
        </Button>
      ) : (
        <Button
          onClick={handleResendOtp}
          disabled={loading || otp.includes("") || inputsDisabled || timer <= 0}
          className="px-6 py-2 text-lg font-semibold"
        >
          {loading ? "در حال ارسال مجدد..." : "ارسال مجدد کد"}
        </Button>
      )}

   

     
    </div>
  );
};

export default OTPVerify;
