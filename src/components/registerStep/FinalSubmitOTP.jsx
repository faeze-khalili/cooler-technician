import React, { useState, useEffect, useRef, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { loginOrRegisterT, sendOtpTech } from "../../services/Api";
import { useFormContext } from "../../context/FormContext";
import Button from "../button/ButtonCom";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
import { ClipLoader } from "react-spinners";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { registerTechnician } from "../../redux/auth/authThunks";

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
  const [otp, setOtp] = useState(["", "", "", "", ""]);
  const [otpError, setOtpError] = useState("");
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(180);
  const [isTimerActive, setIsTimerActive] = useState(true);
  const [resendDisabled, setResendDisabled] = useState(true);
  const [attempts, setAttempts] = useState(0);

  const inputsRef = useRef([]);

  useEffect(() => {
    let interval;
    if (isTimerActive && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setResendDisabled(false);
      setIsTimerActive(false);
      setOtp(["", "", "", "", ""]);
    }
    return () => clearInterval(interval);
  }, [isTimerActive, timer]);

  const handleOtpChange = (e, index) => {
    const value = e.target.value;
    if (!/^\d?$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
  
    // حرکت به فیلد بعدی اگر کاراکتر وارد شده
    if (value && index < otp.length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  
    // 🎯 اگر همه ارقام پر شد، خودکار verify کن
    if (newOtp.every((digit) => digit !== "")) {
      setTimeout(() => {
        handleVerify(newOtp.join(""));
      }, 300); // تاخیر کوچک برای اینکه input کامل بشه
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

  const handleVerify = async (enteredOtp) => {
    if (attempts >= 5) {
      toast.error(
        "⚠️ شما بیش از حد کد اشتباه وارد کرده‌اید. لطفاً مجدداً درخواست ارسال کد دهید."
      );
      setResendDisabled(false);
      return;
    }
    if (timer <= 0) {
      toast.error("❌ کد منقضی شده است. لطفاً ارسال مجدد را بزنید.");
      return;
    }
    if (enteredOtp.length !== 5) {
      toast.error("❌ کد تأیید باید ۵ رقم باشد.");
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

      console.log("📤 ارسال داده‌های نهایی به سرور:", requestData);
      const response = await dispatch(registerTechnician(requestData)
    ).unwrap();

      toast.success(
        response?.Message || response?.data?.Message || "ورود موفقیت‌آمیز بود"
      );
      navigate("/dashboard");
    } catch (errMessage) {
      setAttempts(attempts + 1);
      console.error("خطا در تایید OTP:", err.response?.data || err.message);
      toast.error("❌ کد اشتباه است یا منقضی شده.");
      document
    } finally {
      setLoading(false);
    }
  };
   

  const handleResendOtp = async () => {
    setResendDisabled(true);
    setTimer(180);
    setOtpError("");
    setLoading(true);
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
    <div className="p-4 bg-white max-w-lg mx-auto shadow-md flex flex-col h-screen">
      <div className="flex-grow overflow-y-auto">
        <h2 className="text-lg font-bold mb-4 text-center">
          کد ارسال شده را وارد کنید
        </h2>
        {isTimerActive && timer > 0 && (
          <p
            className={`text-sm text-center mb-4 ${
              timer < 30 ? "text-red-600 font-bold" : "text-gray-600"
            }`}
          >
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
              inputRef={(el) => (inputsRef.current[index] = el)}
              disabled={loading || timer <= 0}
              error={!!otpError}
            />
          ))}
        </div>
        {otpError && (
          <p className="text-red-500 text-sm text-center animate-shake">
            {otpError}
          </p>
        )}
      </div>

      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white p-4 flex justify-between gap-4 shadow-lg">
        <Button
          className="rounded w-[45%]"
          onClick={onPrevious}
          disabled={loading}
        >
          <FaArrowRight /> مرحله قبل
        </Button>
        {timer > 0 ? (
          <Button
            className="rounded w-[45%]"
            onClick={() => handleVerify(otp.join(""))}
            disabled={loading}
          >
            {loading ? <ClipLoader size={20} color="#000123" /> : "تأیید کد"}
            <FaArrowLeft />
          </Button>
        ) : (
          <Button
            className="rounded w-[45%]"
            onClick={handleResendOtp}
            disabled={loading || resendDisabled}
          >
            {loading ? (
              <ClipLoader size={20} color="#000123" />
            ) : (
              "ارسال مجدد کد"
            )}
          </Button>
        )}
      </div>
    </div>
  );
};

export default FinalSubmitOTP;
