import React, { useState, useEffect, useRef } from "react";
import { Button } from "./Button";
import { useNavigate } from "react-router-dom";
import { sendOtpTech } from "../../services/Api";
import { useDispatch } from "react-redux";
import { loginTechnician } from "../../redux/auth/authThunks";
import { showToastOnce, TOAST_IDS } from "../../services/toastService";
import { BsCheckCircle } from "react-icons/bs";

const OTP_LENGTH = 5;
const MAX_ATTEMPTS = 3;
const INITIAL_TIMER = 180;
const RESEND_TIMER = 180; 

const OTPVerify = ({ phone, onSuccess, externalError }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(""));
  const [loading, setLoading] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [timer, setTimer] = useState(INITIAL_TIMER);
  const [resendTimer, setResendTimer] = useState(RESEND_TIMER); 
  const [inputsDisabled, setInputsDisabled] = useState(false);
  const [resendDisabled, setResendDisabled] = useState(true);
  const [otpError, setOtpError] = useState("");
  const [expired, setExpired] = useState(false);
  const [shake, setShake] = useState(false);

  const inputsRef = useRef([]);

  const formatPhone = (p) =>
    p?.replace(/^(\d{4})(\d{3})(\d{4})$/, "$1 $2 $3");

  // تایمر انقضای کد
  useEffect(() => {
    if (timer <= 0) {
      setExpired(true);
      return;
    }
    const interval = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timer]);

  // تایمر ارسال مجدد
  useEffect(() => {
    if (resendTimer <= 0) {
      setResendDisabled(false);
      return;
    }
    const interval = setInterval(() => setResendTimer((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [resendTimer]);

  useEffect(() => {
    if (externalError) {
      setOtpError(externalError);
      if (attempts >= MAX_ATTEMPTS) {
        setInputsDisabled(true);
      }
    }
  }, [externalError, attempts]);

  useEffect(() => {
    inputsRef.current[0]?.focus();
  }, []);

  const resetState = () => {
    setInputsDisabled(false);
    setOtp(Array(OTP_LENGTH).fill(""));
    setOtpError("");
    setAttempts(0);
    setTimer(INITIAL_TIMER);
    setExpired(false);
    setShake(false);
    // راه‌اندازی مجدد تایمر ارسال مجدد
    setResendTimer(RESEND_TIMER);
    setResendDisabled(true);
    setTimeout(() => inputsRef.current[0]?.focus(), 0);
  };

  const handleResendOtp = async () => {
    setLoading(true);
    resetState();

    try {
      const res = await sendOtpTech(phone);
      showToastOnce(res.data?.Message || "کد تأیید مجدد ارسال شد.", "success", TOAST_IDS.SUCCESS);
    } catch {
      showToastOnce("خطا در ارسال مجدد کد", "error", TOAST_IDS.ERROR);
      setResendDisabled(false);
      setResendTimer(0);
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (code) => {
    if (attempts >= MAX_ATTEMPTS) {
      showToastOnce("تعداد تلاش بیش از حد مجاز است.", "error", TOAST_IDS.ERROR);
      setInputsDisabled(true);
      // تایمر ارسال مجدد باید رعایت بشه حتی وقتی تعداد تلاش‌ها تموم شده
      return;
    }

    if (expired) {
      showToastOnce("کد منقضی شده است. لطفاً ارسال مجدد را بزنید.", "error", TOAST_IDS.ERROR);
      setInputsDisabled(true);
      return;
    }

    if (code.length !== OTP_LENGTH) return;

    setLoading(true);
    try {
      await dispatch(loginTechnician({ phone, otp: code })).unwrap();
      //showToastOnce("✅ ورود موفقیت‌آمیز بود", "success", TOAST_IDS.SUCCESS);
      onSuccess?.();
    } catch (err) {
      setShake(true);
      setTimeout(() => setShake(false), 600);
      const msg = err?.response?.data?.Message || "کد وارد شده صحیح نیست.";
      setOtp(Array(OTP_LENGTH).fill(""));
      setOtpError(msg);
      setAttempts((prev) => {
        const next = prev + 1;
        if (next >= MAX_ATTEMPTS) {
          setInputsDisabled(true);
          // حذف این خطوط که باعث فعال شدن ارسال مجدد می‌شد
        }
        return next;
      });
      showToastOnce(msg, "error", TOAST_IDS.ERROR);
      setTimeout(() => inputsRef.current[0]?.focus(), 0);
    } finally {
      setLoading(false);
    }
  };



  const handleOtpChange = (e, i) => {
    const v = e.target.value.replace(/\D/g, "");
    const arr = [...otp];
    arr[i] = v;
    setOtp(arr);

    if (v && i < OTP_LENGTH - 1) {
      inputsRef.current[i + 1]?.focus();
    }

    if (arr.every(Boolean)) {
      setTimeout(() => handleVerify(arr.join("")), 200);
    }
  };

  const handleKeyDown = (e, i) => {
    if (e.key === "Backspace") {
      const arr = [...otp];
      if (arr[i]) {
        arr[i] = "";
      } else if (i > 0) {
        inputsRef.current[i - 1]?.focus();
        arr[i - 1] = "";
      }
      setOtp(arr);
      e.preventDefault();
    } else if (e.key === "Enter" && otp.every(Boolean)) {
      handleVerify(otp.join(""));
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const paste = e.clipboardData.getData("text").trim();
    if (/^\d{5}$/.test(paste)) {
      const digits = paste.split("");
      setOtp(digits);
      setTimeout(() => handleVerify(paste), 200);
    }
  };

  const min = String(Math.floor(timer / 60)).padStart(2, "0");
  const sec = String(timer % 60).padStart(2, "0");

  // فرمت کردن تایمر ارسال مجدد
  const resendMin = String(Math.floor(resendTimer / 60)).padStart(2, "0");
  const resendSec = String(resendTimer % 60).padStart(2, "0");

  return (
    <div className="max-w-md w-full bg-white rounded-xl text-center space-y-5 p-6">
      <div className="flex items-center justify-center text-[12px] gap-2 bg-blue-50 border border-blue-200 rounded-lg p-2">
        <BsCheckCircle className="text-blue-800 text-xl" />
        <span className="text-blue-800">
          کد به شماره{" "}
          <span className="font-bold text-blue-900 dir-ltr inline-block">
            {phone}
          </span>{" "}
          ارسال شد.
        </span>
      </div>

      {!expired && (
        <div className="text-[12px] text-blue-900">
          زمان باقی‌مانده: {min}:{sec}
        </div>
      )}

      <div className={`flex otp-container gap-2 justify-center ${shake ? "animate-shake" : ""}`}>
        {otp.map((digit, i) => (
          <input
            key={i}
            type="text"
            inputMode="numeric"
            pattern="\d*"
            maxLength={1}
            value={digit}
            onChange={(e) => handleOtpChange(e, i)}
            onKeyDown={(e) => handleKeyDown(e, i)}
            onPaste={handlePaste}
            disabled={inputsDisabled || expired}
            ref={(el) => (inputsRef.current[i] = el)}
            aria-label={`Digit ${i + 1}`}
            autoComplete="one-time-code"
            placeholder="•"
            className={`w-12 h-12 text-center text-2xl font-bold rounded-full
               transition-all duration-300 ease-in-out
              ${
                digit
                  ? "bg-blue-900 text-white border-2 border-blue-900 shadow-lg shadow-purple-200"
                  : "bg-gray-100 text-gray-400 border-2 border-transparent hover:bg-gray-200 focus:bg-white focus:border-blue-300"
              }
              ${inputsDisabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
              focus:outline-none focus:ring-4 focus:ring-purple-100
            `}
          />
        ))}
      </div>

      <div className="min-h-[48px] text-center transition-all duration-300">
        <p
          className={`text-sm transition-opacity duration-300 ${
            otpError ? "opacity-100 text-red-600 bg-red-100 px-4 py-2 rounded shadow inline-block" : "opacity-0"
          }`}
        >
          {otpError || "\u00A0"}
        </p>
      </div>

      <Button
        onClick={resendDisabled ? () => handleVerify(otp.join("")) : handleResendOtp}
        disabled={loading || (resendDisabled && !otp.every(Boolean))}
        className="w-full h-14 rounded-xl font-semibold text-base text-white"
      >
        {loading
          ? resendDisabled
            ? "در حال بررسی..."
            : "در حال ارسال..."
          : resendDisabled
          ? "تأیید و ورود"
          : "ارسال مجدد کد"}
      </Button>

      {/* نمایش تایمر ارسال مجدد یا پیام حداکثر تلاش 
      {resendDisabled && resendTimer > 0 && (
        <div className="text-[12px] text-gray-600">
          امکان ارسال مجدد تا {resendMin}:{resendSec} دیگر
        </div>
      )}*/}
      
      {attempts >= MAX_ATTEMPTS && resendTimer > 0 && (
        <div className="text-[12px] text-red-600 bg-red-50 px-3 py-2 rounded-lg">
          تعداد تلاش‌های شما به پایان رسید. ارسال مجدد تا {resendMin}:{resendSec} دیگر امکان‌پذیر است.
        </div>
      )}
    </div>
  );
};

export default OTPVerify;