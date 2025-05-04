import React, { useState, useEffect, useRef, useContext } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
// import { AuthContext } from "../../context/AuthContext"; // اتصال به AuthContext
import { sendOtp, loginOrRegisterT } from "../../services/Api";
import { ClipLoader } from "react-spinners"; // اسپینر بارگذاری
import InputComponent from "./InputComponent";
import Button from "../button/ButtonCom";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";

const StepOne = ({ onNext, formData, updateFormData }) => {
  // const { login } = useContext(AuthContext);
  const [otpSent, setOtpSent] = useState(false); // وضعیت ارسال OTP
  const [loading, setLoading] = useState(false); // وضعیت لودینگ
  const [error, setError] = useState(null); // پیام خطا
  const [otp, setOtp] = useState(["", "", "", "", ""]);
  const [otpError, setOtpError] = useState(""); // خطا در تایید OTP
  const [timer, setTimer] = useState(120); // تایمر برای OTP
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [resendDisabled, setResendDisabled] = useState(true);
  const inputsRef = useRef([]);

  const schema = yup.object().shape({
    fullName: yup
      .string()
      .required("وارد کردن نام و نام خانوادگی اجباری است")
      .matches(/^[\u0600-\u06FF\s]+$/, "فقط حروف فارسی مجاز است"),
    phone: yup
      .string()
      .matches(/^09\d{9}$/, "شماره موبایل باید با 09 شروع شده و 11 رقم باشد.")
      .required("وارد کردن شماره موبایل اجباری است."),
  });

  // تنها یک useEffect برای نظارت بر تکمیل OTP (تکرار حذف شده)
  useEffect(() => {
    if (otp.every((digit) => digit !== "")) {
      setTimeout(() => handleVerify(otp.join("")), 500);
    }
  }, [otp]);

  // اتصال فرم به react-hook-form
  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors },
  } = useForm({
    defaultValues: {
      phone: formData.phone || "",
      fullName: formData.fullName || "",
    },
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    if (formData.phone) {
      console.log("✅ Setting phone value from formData:", formData.phone);
      setValue("phone", formData.phone);
    }
  }, [formData.phone]);

  // مدیریت تایمر OTP
  useEffect(() => {
    let interval;
    if (isTimerActive && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setResendDisabled(false); // دکمه ارسال مجدد فعال شود
      setIsTimerActive(false);
      setOtp(["", "", "", "", ""]);
    }
    return () => clearInterval(interval);
  }, [isTimerActive, timer]);

  // ارسال OTP اولیه
  // const handleSendOtp = async (data) => {
  //   const phoneNumber = getValues("phone") || formData.phone;
  //   if (!phoneNumber) {
  //     setError("شماره موبایل الزامی است!");
  //     return;
  //   }

  //   if (resendDisabled && isTimerActive) {
  //     setError("⏳ لطفاً تا پایان تایمر صبر کنید.");
  //     return;
  //   }

  //   setLoading(true);
  //   setError(null);

  //   try {
  //     const response = await sendOtp(data.phone);
  //     console.log("OTP sent response:", response.data);
  //     updateFormData("phone", data.phone);
  //     setOtpSent(true);
  //     setTimer(90);
  //     setResendDisabled(true);
  //     setIsTimerActive(true);
  //   } catch {
  //     setError("❌ خطا در ارسال پیامک OTP.");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handleSendOtp = async (data) => {
    const phoneNumber = getValues("phone") || formData.phone;
    console.log("🚀 شماره موبایل دریافت‌شده:", phoneNumber);
    const fullName = getValues("fullName") || formData.fullName;

    if (!phoneNumber) {
      setError("شماره موبایل الزامی است!");
      return;
    }

    setLoading(true);
    setError(null);

   if (process.env.NODE_ENV === "development") {
    console.log("📢 [DEVELOPMENT MODE] OTP ارسال نمی‌شود. شماره موبایل:", phoneNumber);
    setOtpSent(true);
    setTimer(90);
    setResendDisabled(true);
    setIsTimerActive(true);
    setLoading(false);
    return;
  }

    try {
      console.log("📢 در حال ارسال OTP به:", phoneNumber);
      const response = await sendOtp(phoneNumber);

      console.log("✅ OTP ارسال شد:", response);
      updateFormData("phone", phoneNumber);
      updateFormData("fullName", fullName);

      setOtpSent(true);
      setTimer(90);
      setResendDisabled(true);
      setIsTimerActive(true);
    } catch (err) {
      console.error("❌ خطا در ارسال کد:", err.response?.data || err.message);
      setError("❌ خطا در ارسال پیامک.");
    } finally {
      setLoading(false);
    }
  };

  // تغییر مقدار OTP و جابجایی بین فیلدها
  const handleOtpChange = (e, index) => {
    const value = e.target.value;
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < otp.length - 1) {
      inputsRef.current[index + 1]?.focus();
    }

    // اگر همه ارقام وارد شده‌اند، کد تایید ارسال شود
    if (newOtp.every((digit) => digit !== "")) {
      handleVerify(newOtp.join(""));
    }
  };

  // مدیریت دکمه Backspace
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

  // تایید OTP و ورود کاربر
  const handleVerify = async (enteredOtp) => {
    if (timer <= 0) {
      setOtpError("❌ کد منقضی شده است. لطفاً ارسال مجدد را بزنید.");
      return;
    }

    if (!enteredOtp || enteredOtp.length !== 5) {
      setOtpError("❌ کد تأیید باید ۵ رقم باشد.");
      return;
    }
    const fullName = getValues("fullName") || formData.fullName;
    if (!fullName) {
      setOtpError("❌ نام و نام خانوادگی الزامی است.");
      return;
    }

    setLoading(true);
    setOtpError("");

    // اگر حالت توسعه فعال باشد (برای تست)
    if (process.env.NODE_ENV === "development") {
      console.log("📢 حالت تست: تایید فیک OTP...");
      setTimeout(() => {
        updateFormData("phone", formData.phone);
        console.log("✅ OTP فیک تایید شد! ورود به مرحله بعد...");
        onNext();
        setLoading(false);
      }, 1000);
      return;
    }

    try {
      await loginOrRegisterT({
        phone: formData.phone,
        otp: enteredOtp,
        name: fullName, // ✅ ارسال مقدار درست
      });
      updateFormData("phone", formData.phone);
      onNext();
    } catch {
      setOtpError("❌ کد اشتباه است یا منقضی شده.");
    } finally {
      setLoading(false);
    }
  };

  // ارسال مجدد OTP در بخش OTP (زمانی که otpSent true است)
  const handleResendOtp = async () => {
    setResendDisabled(true);
    setTimer(90);
    setOtpError("");
    const phoneNumber = getValues("phone") || formData.phone;
    if (!phoneNumber) {
      setOtpError("❌ شماره موبایل یافت نشد. لطفاً دوباره وارد کنید.");
      return;
    }
    try {
      const response = await sendOtp(phoneNumber);
      console.log("OTP resent response:", response);
      if (response.Message) {
        setOtpError(response.Message);
      }
      setIsTimerActive(true);
    } catch (err) {
      console.error(
        "❌ خطا در ارسال مجدد کد:",
        err.response?.data || err.message
      );
      setOtpError("❌ خطا در ارسال مجدد کد.");
      setResendDisabled(false);
    }
  };

  return (
    <div className="p-4 bg-white max-w-lg mx-auto shadow-md flex flex-col h-[70vh]">
      <div className="my-4 flex-grow">
        {isTimerActive && timer > 0 && (
          <p className="text-gray-600 text-sm text-center mb-9">
            زمان باقی‌مانده: {Math.floor(timer / 60)}:{timer % 60}
          </p>
        )}

        {!otpSent ? (
          <form onSubmit={handleSubmit(handleSendOtp)} className="space-y-8">
            <InputComponent
              type="text"
              placeholder="نام و نام خانوادگی"
              label="نام و نام خانوادگی"
              {...register("fullName", {
                onChange: (e) => updateFormData("fullName", e.target.value),
              })}
              className="w-full border border-gray-300 rounded m-4 py-2 px-3 focus:border-blue-500"
            />
            {errors.fullName && (
              <p className="text-red-500 text-sm mt-1">
                {errors.fullName.message}
              </p>
            )}

            <InputComponent
              type="tel"
              placeholder="شماره موبایل"
              label="شماره تماس"
              {...register("phone", {
                onChange: (e) => updateFormData("phone", e.target.value), // مقدار فرم را آپدیت کن
              })}
              className="w-full border border-gray-300 rounded m-4 mt-4 py-2 px-3 focus:border-blue-500"
            />
            {errors.phone && (
              <p className="text-red-500 text-sm mt-1">
                {errors.phone.message}
              </p>
            )}

            <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white p-4 flex justify-between gap-4">
              <Button
                className="rounded w-[45%] border-blue-600"
                onClick={() => (window.location.href = "/")}
              >
                <FaArrowRight />
                صفحه اصلی
              </Button>
              <Button
                type="submit"
                className="rounded w-[45%] border-blue-600"
                disabled={loading}
              >
                {loading ? (
                  <ClipLoader size={20} color="#000123" />
                ) : (
                  "ارسال کد"
                )}
                <FaArrowLeft />
              </Button>
            </div>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="flex gap-2 justify-center otp-container">
              {otp.slice(0, 5).map((digit, index) => (
                <input
                  key={index}
                  type="text"
                  maxLength="1"
                  dir="ltr"
                  value={digit}
                  onChange={(e) => handleOtpChange(e, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  ref={(el) => (inputsRef.current[index] = el)}
                  className="w-12 h-12 text-center text-lg border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
                  inputMode="numeric"
                  disabled={timer <= 0}
                  autoComplete="one-time-code"
                />
              ))}
            </div>
            {otpError && (
              <p className="text-red-500 text-sm mt-2">{otpError}</p>
            )}
            {/* دکمه‌های OTP */}
            <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white p-4 flex flex-col gap-3">
              <div className="flex justify-between gap-4">
                {timer > 0 ? (
                  <>
                    <Button
                      className="rounded w-[45%] border-blue-600"
                      onClick={() => (window.location.href = "/")}
                    >
                      <FaArrowRight />
                      صفحه اصلی
                    </Button>
                    <Button
                      onClick={() => handleVerify(otp.join(""))}
                      className="rounded w-[45%] border-blue-600"
                      disabled={loading || timer <= 0}
                    >
                      {loading ? (
                        <ClipLoader size={20} color="#000123" />
                      ) : (
                        "تأیید کد"
                      )}
                      <FaArrowLeft />
                    </Button>
                  </>
                ) : (
                  <Button
                    onClick={handleResendOtp}
                    className="rounded w-full text-blue-500 underline border-blue-600"
                  >
                    ارسال مجدد کد
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
        {error && <p className="text-red-500 mt-2">{error}</p>}
      </div>
    </div>
  );
};

export default StepOne;
