import React, { useState, useEffect, useRef } from "react";
import Button from "../button/ButtonCom";
import { useNavigate } from "react-router-dom";
import { sendOtpTech } from "../../services/Api";
import { useDispatch } from "react-redux";
import { loginTechnician } from "../../redux/auth/authThunks";
import { showToastOnce, TOAST_IDS } from "../../services/toastService";
import { BsCheckCircle } from "react-icons/bs";
import { FiEdit } from "react-icons/fi";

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

  const formatPhone = (p) =>
    p?.replace(/^(\d{4})(\d{3})(\d{4})$/, "$1 $2 $3");

  useEffect(() => {
    if (timer <= 0) {
      setExpired(true);
      return;
    }
    const interval = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timer]);

  useEffect(() => {
    if (externalError) {
      setOtpError(externalError);
      if (attempts >= MAX_ATTEMPTS) setInputsDisabled(true);
    }
  }, [externalError, attempts]);

  useEffect(() => {
    setResendDisabled(!(timer <= 0 || attempts >= MAX_ATTEMPTS || externalError));
  }, [timer, attempts, externalError]);

  useEffect(() => {
    inputsRef.current[0]?.focus();
  }, []);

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
      if (arr[i]) arr[i] = "";
      else if (i > 0) {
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

  const resetState = () => {
    setInputsDisabled(false);
    setOtp(Array(OTP_LENGTH).fill(""));
    setOtpError("");
    setAttempts(0);
    setTimer(INITIAL_TIMER);
    setExpired(false);
    setResendDisabled(true);
    inputsRef.current[0]?.focus();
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
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (code) => {
    if (attempts >= MAX_ATTEMPTS) {
      showToastOnce("تعداد تلاش بیش از حد مجاز است.", "error", TOAST_IDS.ERROR);
      setInputsDisabled(true);
      setResendDisabled(false);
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
      onSuccess?.();
    } catch (err) {
      setShake(true);
      setTimeout(() => setShake(false), 600);
      const msg = err?.response?.data?.Message || "کد وارد شده صحیح نیست.";
      setOtp(Array(OTP_LENGTH).fill(""));
      setOtpError(msg);
      setAttempts((prev) => {
        const next = prev + 1;
        if (next >= MAX_ATTEMPTS) setInputsDisabled(true);
        return next;
      });
      showToastOnce(msg, "error", TOAST_IDS.ERROR);
      inputsRef.current[0]?.focus();
    } finally {
      setLoading(false);
    }
  };

  const min = String(Math.floor(timer / 60)).padStart(2, "0");
  const sec = String(timer % 60).padStart(2, "0");

  return (
    <div className="max-w-md w-full p-6 bg-white rounded-xl shadow-md text-center space-y-5">
      <h2 className="text-2xl font-semibold text-blue-800">کد تأیید را وارد کنید</h2>

      <div className="flex items-center justify-center gap-2">
        <BsCheckCircle className="text-green-500 text-2xl" />
        <span className="text-blue-700">
          کد به شماره{" "}
          <span className="font-mono font-bold text-blue-900 dir-ltr inline-block">
            {formatPhone(phone)}
          </span>{" "}
          ارسال شد.
        </span>
      </div>

      <button
        type="button"
        onClick={() => navigate("/login")}
        className="inline-flex items-center text-blue-600 hover:text-blue-800 text-sm font-medium underline"
      >
        <FiEdit className="ml-1" />
        اصلاح شماره
      </button>

      {!expired && (
        <div className="text-sm text-blue-900">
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
            className="w-14 h-14 text-center text-2xl border border-gray-300 rounded-lg focus:border-blue-500 focus:ring focus:ring-blue-200 transition-shadow"
          />
        ))}
      </div>

      {/* ✅ فضا رزرو شده برای ارور، بدون پرش ارتفاع */}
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
        onClick={
          resendDisabled ? () => handleVerify(otp.join("")) : handleResendOtp
        }
        disabled={
          loading || inputsDisabled || (resendDisabled && otp.some((d) => !d))
        }
        className="w-full py-3 text-lg font-semibold"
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
