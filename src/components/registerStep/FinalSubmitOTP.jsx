// ... سایر import ها
import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { sendOtpTech } from "../../services/Api";
import { useFormContext } from "../../context/FormContext";
import Button from "../button/ButtonCom";
import { FaArrowRight } from "react-icons/fa";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { registerTechnician } from "../../redux/auth/authThunks";
import { showToastOnce, TOAST_IDS } from "../../services/toastService"; 


const OTP_LENGTH = 5;
const MAX_ATTEMPTS = 3;
const INITIAL_TIMER = 180;

const formatTime = (seconds) => {
  const m = String(Math.floor(seconds / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");
  return `${m}:${s}`;
};

const OtpInput = ({
  value,
  index,
  onChange,
  onKeyDown,
  disabled,
  inputRef,
  error,
}) => (
  <input
    type="text"
    maxLength="1"
    value={value}
    onChange={(e) => onChange(e, index)}
    onKeyDown={(e) => onKeyDown(e, index)}
    ref={inputRef}
    className={`w-12 h-12 text-center text-lg border rounded focus:outline-none transition-all duration-150 ${
      error
        ? "border-red-500 animate-shake"
        : "border-gray-300 focus:border-blue-500"
    }`}
    disabled={disabled}
    inputMode="numeric"
    autoFocus={index === 0}
  />
);

const FinalSubmitOTP = ({ onPrevious }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { formData = {} } = useFormContext();
  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(""));
  const [otpError, setOtpError] = useState("");
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(INITIAL_TIMER);
  const [isTimerActive, setIsTimerActive] = useState(true);
  const [resendDisabled, setResendDisabled] = useState(true);
  const [attempts, setAttempts] = useState(0);
  const [expired, setExpired] = useState(false);
  const [shake, setShake] = useState(false);
  const [inputsDisabled, setInputsDisabled] = useState(false);

  const inputsRef = useRef([]);

  useEffect(() => {
    if (timer <= 0) {
      setExpired(true);
      return;
    }

    const interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    return () => clearInterval(interval);
  }, [timer]);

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

  const handleVerify = async (enteredOtp) => {
    if (attempts >= MAX_ATTEMPTS) {
            showToastOnce("⚠️ شما بیش از حد کد اشتباه وارد کرده‌اید. لطفاً مجدداً درخواست ارسال کد دهید.", "error", TOAST_IDS.SUCCESS);
      
      setInputsDisabled(true);
      setOtp(Array(OTP_LENGTH).fill(""));
      setResendDisabled(false);
      return;
    }
    if (timer <= 0) {
      showToastOnce("❌ کد منقضی شده است. لطفاً ارسال مجدد را بزنید.", "error", TOAST_IDS.EXPIRED);
      setOtp(Array(OTP_LENGTH).fill(""));
      setResendDisabled(false);
      setExpired(true);
      setInputsDisabled(true);
      return;
    }
    if (enteredOtp.length !== OTP_LENGTH) {
      showToastOnce("❌ کد تأیید باید ۵ رقم باشد.", "error", TOAST_IDS.INVALID_OTP);
      setOtp(Array(OTP_LENGTH).fill(""));
      setOtpError("❌ کد تأیید باید ۵ رقم باشد.");
      setShake(true);
      return;
    }
    setLoading(true);
    setOtpError("");
    try {
      const requestData = {
        PhoneNumber: formData.phone,
        Code: enteredOtp,
        FullName: formData.fullName,
        CityId: 1,
        Latitude: formData.location?.lat || 0,
        Longitude: formData.location?.lng || 0,
        ServiceAreaIds: formData.ServiceAreaIds || [],
      };

      const response = await dispatch(registerTechnician(requestData)).unwrap();

      toast.success(
        response?.Message || response?.data?.Message || "ورود موفقیت‌آمیز بود"
      );
      navigate("/dashboard");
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
      toast.error(msg);
      inputsRef.current[0]?.focus();
      setResendDisabled(false);
    } finally {
      setLoading(false);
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
      const response = await sendOtpTech(formData.phone);
      toast.info(
        response?.Message || response?.data?.Message || "کد مجدد ارسال شد"
      );
      setIsTimerActive(true);
    } catch (err) {
      setOtpError("❌ خطا در ارسال مجدد کد.");
      toast.error("ارسال مجدد کد با خطا مواجه شد.");
      setResendDisabled(false);
    }
    setLoading(false);
  };

  return (
    <div className="p-4 bg-white max-w-xl mx-auto shadow-md flex flex-col h-screen">
      <div className="flex-grow overflow-y-auto">
        <h2 className="text-lg font-bold mb-4 text-center">
          کد ارسال شده را وارد کنید
        </h2>
        {timer > 0 && (
          <p className="text-sm text-blue-900 text-center mb-4">
            زمان باقی‌مانده: {formatTime(timer)}
          </p>
        )}

        <div className="flex gap-2 justify-center mb-4 otp-container">
          {otp.map((digit, index) => (
            <OtpInput
              key={index}
              value={digit}
              index={index}
              onChange={handleOtpChange}
              onKeyDown={handleKeyDown}
              dir="ltr"
              inputRef={(el) => (inputsRef.current[index] = el)}
              disabled={inputsDisabled || expired}
              error={shake}
            />
          ))}
        </div>

        {otpError && (
          <p className="text-sm text-red-600 bg-red-100 px-4 py-2 rounded shadow mb-4 text-center">
            {otpError}
          </p>
        )}

        {inputsDisabled && attempts >= MAX_ATTEMPTS && (
          <p className="text-sm text-orange-700 bg-orange-100 px-4 py-2 rounded shadow mb-4 text-center">
            تعداد تلاش شما بیشتر از حد مجاز بود. لطفاً ارسال مجدد را بزنید.
          </p>
        )}
      </div>

      {/* دکمه‌ها */}
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white p-4 flex justify-between gap-4 shadow-lg">
        <Button
          className="rounded w-[45%]"
          onClick={onPrevious}
          disabled={loading}
        >
          <FaArrowRight /> مرحله قبل
        </Button>
        <Button
        className="rounded w-[45%]"
          onClick={
            resendDisabled ? () => handleVerify(otp.join("")) : handleResendOtp
          }
          disabled={
            loading || inputsDisabled || (resendDisabled && otp.includes(""))
          }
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
    </div>
  );
};

export default FinalSubmitOTP;
