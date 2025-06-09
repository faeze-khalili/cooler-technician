import React, { useState, useEffect, useRef } from "react";
import Button from "../button/ButtonCom";
import { useNavigate } from "react-router-dom";
import { sendOtpTech } from "../../services/Api";
import { useDispatch } from "react-redux";
import { loginTechnician } from "../../redux/auth/authThunks";
import { notifyError } from "../../utils/toastHelper";
import { toast } from "react-toastify";
import { showToastOnce, TOAST_IDS } from "../../services/toastService";

const OTP_LENGTH = 5;
const MAX_ATTEMPTS = 3;
const INITIAL_TIMER = 180;

const OTPVerify = ({ phone, onSuccess, externalError }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(""));
  const [loading, setLoading] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [timer, setTimer] = useState(INITIAL_TIMER);
  const [inputsDisabled, setInputsDisabled] = useState(false);
  const [resendDisabled, setResendDisabled] = useState(true);
  const [otpError, setOtpError] = useState("");
  const [expired, setExpired] = useState(false);
  const [shake, setShake] = useState(false);

  const inputsRef = useRef([]);

  // ⏱ تایمر
  useEffect(() => {
    if (timer <= 0) {
      setExpired(true);
      return;
    }
    const interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    return () => clearInterval(interval);
  }, [timer]);

  // ❌ ارور بیرونی
  useEffect(() => {
    if (externalError) {
      setOtpError(externalError);
      if (attempts >= MAX_ATTEMPTS) setInputsDisabled(true);
    }
  }, [externalError]);

  // ✅ وضعیت ارسال مجدد
  useEffect(() => {
    if (timer <= 0 || attempts >= MAX_ATTEMPTS || externalError) {
      setResendDisabled(false);
    } else {
      setResendDisabled(true);
    }
  }, [timer, attempts, externalError]);

  useEffect(() => {
    inputsRef.current[0]?.focus();
  }, []);

  const handleOtpChange = (e, index) => {
    const val = e.target.value;
    if (!/^\d?$/.test(val)) return;

    const updated = [...otp];
    updated[index] = val;
    setOtp(updated);

    if (val && index < OTP_LENGTH - 1) {
      inputsRef.current[index + 1]?.focus();
    }

    if (updated.every((d) => d !== "")) {
      setTimeout(() => handleVerify(updated.join("")), 200);
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      const updated = [...otp];
      if (updated[index]) {
        updated[index] = "";
      } else if (index > 0) {
        updated[index - 1] = "";
        inputsRef.current[index - 1]?.focus();
      }
      setOtp(updated);
    }

    if (e.key === "Enter" && otp.every((d) => d !== "")) {
      handleVerify(otp.join(""));
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").trim();
    if (/^\d{5}$/.test(pasted)) {
      const digits = pasted.split("");
      setOtp(digits);
      setTimeout(() => handleVerify(pasted), 200);
      inputsRef.current[OTP_LENGTH - 1]?.focus();
    }
  };

  const handleResendOtp = async () => {
    setLoading(true);
    setInputsDisabled(false);
    setOtp(Array(OTP_LENGTH).fill(""));
    setOtpError("");
    setAttempts(0);
    setTimer(INITIAL_TIMER);
    setExpired(false);
    setResendDisabled(true);

    try {
      const res = await sendOtpTech(phone);
      toast.success(res.data?.Message || "کد تأیید مجدد ارسال شد.");
    } catch {
      showToastOnce("خطا در ارسال مجدد کد", "error", TOAST_IDS.ERROR);
      setResendDisabled(false);
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (enteredOtp) => {
    if (attempts >= MAX_ATTEMPTS) {
      showToastOnce("تعداد تلاش بیش از حد مجاز است.", "error", TOAST_IDS.ERROR);
      setInputsDisabled(true);
      setResendDisabled(false);
      return;
    }

    if (expired || timer <= 0) {
      showToastOnce("کد منقضی شده است. لطفاً ارسال مجدد را بزنید.", "error", TOAST_IDS.ERROR);
      setInputsDisabled(true);
      return;
    }

    if (enteredOtp.length !== OTP_LENGTH) {
      showToastOnce("کد باید دقیقاً ۵ رقمی باشد.", "error", TOAST_IDS.ERROR);
      return;
    }

    setLoading(true);
    try {
      await dispatch(loginTechnician({ phone, otp: enteredOtp })).unwrap();
      onSuccess?.();
    } catch (err) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      const msg = err?.response?.data?.Message || "کد وارد شده صحیح نیست.";
      setOtp(Array(OTP_LENGTH).fill(""));
      setAttempts((prev) => {
        const next = prev + 1;
        if (next >= MAX_ATTEMPTS) setInputsDisabled(true);
        return next;
      });
      setOtpError(msg);
      notifyError(msg);
      showToastOnce(msg , "error", TOAST_IDS.ERROR);

      inputsRef.current[0]?.focus();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <h2 className="text-xl text-blue-800 font-bold mb-4">
        کد تأیید را وارد کنید
      </h2>

      {timer > 0 && (
        <p className="text-sm text-blue-900 text-center mb-4">
          زمان باقی‌مانده: {String(Math.floor(timer / 60)).padStart(2, "0")}:
          {String(timer % 60).padStart(2, "0")}
        </p>
      )}

      <div className="flex otp-container gap-3 mb-6">
        {otp.map((digit, i) => (
          <input
            key={i}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleOtpChange(e, i)}
            onKeyDown={(e) => handleKeyDown(e, i)}
            onPaste={handlePaste}
            dir="ltr"
            disabled={inputsDisabled || expired}
            ref={(el) => (inputsRef.current[i] = el)}
            autoComplete="one-time-code"
            className={`w-14 h-14 text-center text-2xl border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-150 shadow-sm ${
              shake ? "animate-shake border-red-500" : ""
            }`}
          />
        ))}
      </div>

      {/* ✨ فضای رزرو‌شده برای پیام‌ها، بدون پرش */}
      <div
        className={`min-h-[48px] w-full mb-4 transition-all duration-300 text-center ${
          (otpError || (inputsDisabled && attempts >= MAX_ATTEMPTS))
            ? "text-red-600 bg-red-100 px-4 py-2 rounded shadow fade-in-up"
            : ""
        }`}
      >
        <p className="text-sm">
          {otpError ||
            (inputsDisabled && attempts >= MAX_ATTEMPTS
              ? "تعداد تلاش شما بیشتر از حد مجاز بود. لطفاً ارسال مجدد را بزنید."
              : "\u00A0")}
        </p>
      </div>

      <Button
        onClick={
          resendDisabled ? () => handleVerify(otp.join("")) : handleResendOtp
        }
        disabled={
          loading || inputsDisabled || (resendDisabled && otp.includes(""))
        }
        className="px-6 py-2 text-lg font-semibold"
      >
        {loading
          ? resendDisabled
            ? "در حال بررسی..."
            : "در حال ارسال..."
          : resendDisabled
          ? "تأیید و ورود"
          : "ارسال مجدد کد"}
      </Button>
    </div>
  );
};

export default OTPVerify;
