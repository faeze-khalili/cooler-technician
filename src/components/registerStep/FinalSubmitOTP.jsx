import React, { useState, useEffect, useRef, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { loginOrRegisterT } from "../../services/Api";
import { AuthContext } from "../../context/AuthContext";
import { useFormContext } from "../../context/FormContext";
import Button from "../button/ButtonCom";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
import { ClipLoader } from "react-spinners";
import Cookie from "js-cookie";

const FinalSubmitOTP = ({ onPrevious }) => {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const { formData = {} } = useFormContext();
  const [otp, setOtp] = useState(["", "", "", "", ""]);
  const [otpError, setOtpError] = useState("");
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(180);
  const [isTimerActive, setIsTimerActive] = useState(true);
  const [resendDisabled, setResendDisabled] = useState(true);
  const inputsRef = useRef([]);

  // مدیریت تایمر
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

    if (value && index < otp.length - 1) {
      inputsRef.current[index + 1]?.focus();
    }

    if (newOtp.every((digit) => digit !== "")) {
      handleVerify(newOtp.join(""));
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
    if (timer <= 0) {
      setOtpError("❌ کد منقضی شده است. لطفاً ارسال مجدد را بزنید.");
      return;
    }
    if (enteredOtp.length !== 5) {
      setOtpError("❌ کد تأیید باید ۵ رقم باشد.");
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
        Longitude: formData.location?.lng || 0, // مقدار `lng`
        ServiceAreaIds: formData.ServiceAreaIds || [], // آرایه مناطق
      };

      console.log("📤 ارسال داده‌های نهایی به سرور:", requestData);
      const response = await loginOrRegisterT(requestData);
      if (response?.Message || response?.data?.Message) {
        alert(
          "📢 پیام از سرور: " + (response.Message || response.data.Message)
        );
      }

      navigate("/dashboard");

      // if (response?.data?.accessToken && response?.data?.refreshToken) {
      //   Cookie.set("accessToken", response.data.accessToken, { expires: 1 });
      //   Cookie.set("refreshToken", response.data.refreshToken, { expires: 7 });
      //   await login(response.data.user.phone, "");
      //   navigate("/dashboard");
      // } else {
      //   setOtpError("❌ مشکلی در دریافت اطلاعات از سرور وجود دارد.");
      // }
    } catch (err) {
      console.error("خطا در تایید OTP:", err.response?.data || err.message);
      setOtpError("❌ کد اشتباه است یا منقضی شده.");
    }
    setLoading(false);
  };

  const handleResendOtp = async () => {
    setResendDisabled(true);
    setTimer(180);
    setOtpError("");
    try {
      // در صورت نیاز، می‌توانید اینجا تابع ارسال مجدد OTP (sendOtp) را فراخوانی کنید
      setIsTimerActive(true);
    } catch (err) {
      setOtpError("❌ خطا در ارسال مجدد کد.");
      setResendDisabled(false);
    }
  };

  return (
    <div className="p-4 bg-white max-w-lg mx-auto shadow-md flex flex-col h-screen">
      <div className="flex-grow overflow-y-auto">
      <h2 className="text-lg font-bold mb-4 text-center">
        کد ارسال شده را وارد کنید
      </h2>
      {isTimerActive && timer > 0 && (
        <p className="text-gray-600 text-sm text-center mb-4">
          زمان باقی‌مانده: {Math.floor(timer / 60)}:{timer % 60}
        </p>
      )}
      <div className="flex gap-2 justify-center mb-4 otp-container">
        {otp.map((digit, index) => (
          <input
            key={index}
            type="text"
            maxLength="1"
            value={digit}
            onChange={(e) => handleOtpChange(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            ref={(el) => (inputsRef.current[index] = el)}
            className="w-12 h-12 text-center text-lg border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
            disabled={timer <= 0}
            inputMode="numeric"
          />
        ))}
      </div>
      {otpError && (
        <p className="text-red-500 text-sm text-center">{otpError}</p>
      )}

      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white p-4 flex justify-between gap-4 shadow-lg">
        <Button className="rounded w-[45%]" onClick={onPrevious}>
          <FaArrowRight />
          مرحله قبل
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
            disabled={loading}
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
    </div>
  );
};

export default FinalSubmitOTP;
