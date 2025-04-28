import React, { useState, useEffect, useRef, useContext } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { AuthContext } from "../../context/AuthContext"; // اتصال به AuthContext
import { sendOtp } from "../../services/Api";
import { ClipLoader } from "react-spinners"; // اسپینر بارگذاری
import InputComponent from "../registerStep/InputComponent";
import Button from "../button/ButtonCom";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { registerCustomer } from "../../redux/auth/authThunks";
import { toast } from "react-toastify";

const StepOneT = ({ onNext, formData, updateFormData }) => {
  const dispatch = useDispatch();
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null); // پیام خطا
  const [otp, setOtp] = useState(["", "", "", "", ""]);
  const [otpError, setOtpError] = useState(""); // خطا در تایید OTP
  const [timer, setTimer] = useState(180); // تایمر برای OTP
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [resendDisabled, setResendDisabled] = useState(true);
  const [attempts, setAttempts] = useState(0);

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

  useEffect(() => {
    if (otp.every((digit) => digit !== "")) {
      setTimeout(() => handleVerify(otp.join("")), 500);
    }
  }, [otp]);

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors, touchedFields },
  } = useForm({
    mode: "onChange",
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
      toast.error("❌ شماره موبایل الزامی است!");
      return;
    }

    setLoading(true);
//ورود فیک
    // if (process.env.NODE_ENV === "development") {
    //   console.log(
    //     "📢 [DEVELOPMENT MODE] OTP ارسال نمی‌شود. شماره موبایل:",
    //     phoneNumber
    //   );
    //   setOtpSent(true);
    //   setTimer(180);
    //   setResendDisabled(true);
    //   setIsTimerActive(true);
    //   setLoading(false);
    //   return;
    // }

    try {
      console.log("📢 در حال ارسال OTP به:", phoneNumber);
      const response = await sendOtp(phoneNumber);

      console.log("✅ OTP ارسال شد:", response.data);
      if (response?.Message || response?.data?.Message) {
        toast.success(
           (response.Message || response.data.Message)
        );
      }

      updateFormData("phone", phoneNumber);
      updateFormData("fullName", fullName);

      setOtpSent(true);
      setTimer(180);
      setResendDisabled(true);
      setIsTimerActive(true);
    } catch (err) {
      console.error("❌ خطا در ارسال OTP:", err.response?.data || err.message);
      const msg = err.response?.data?.message || "❌ خطا در ارسال پیامک OTP.";
      toast.error(msg);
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

    if (!enteredOtp || enteredOtp.length !== 5) {
      toast.error("❌ کد تأیید باید ۵ رقم باشد.");
      return;
    }

    const phone = getValues("phone") || formData.phone;
    const fullName = getValues("fullName") || formData.fullName;

    if (!phone || !fullName) {
      toast.error("❌ لطفاً تمام فیلدها را پر کنید.");
      return;
    }
    if (!fullName) {
      toast.error("❌ نام و نام خانوادگی الزامی است!");
      return;
    }

    setLoading(true);
//ورود فیک
    // if (process.env.NODE_ENV === "development") {
    //   console.log("📢 حالت تست: تایید فیک OTP...");
    //   setTimeout(() => {
    //     updateFormData("phone", formData.phone);
    //     console.log("✅ OTP فیک تایید شد! ورود به مرحله بعد...");
    //     onNext();
    //     setLoading(false);
    //   }, 1000);
    //   return;
    // }

    try {
      const response = await dispatch(

        registerCustomer({ phone, otp: enteredOtp, name: fullName })
      ).unwrap();
      console.log("📤 ارسال داده به API:1", { phone, otp, name });
      console.log("✅ پاسخ سرور:", response);
      toast.success("✅ ورود با موفقیت انجام شد");
      updateFormData("phone", formData.phone);
      updateFormData("FullName", fullName);
      onNext();
    } catch (errMessage) {
      setAttempts(attempts + 1);
      toast.error("❌ کد اشتباه است.");
    } finally {
      setLoading(false);
    }
  };

  // ارسال مجدد OTP در بخش OTP (زمانی که otpSent true است)
  const handleResendOtp = async () => {
    setResendDisabled(true);
    setTimer(180);
    setOtpError("");
    setIsTimerActive(false);
    setOtp(["", "", "", "", ""]);
    const phoneNumber = getValues("phone") || formData.phone;
    if (!phoneNumber) {
      toast.error("❌ شماره موبایل یافت نشد. لطفاً دوباره وارد کنید.");
      return;
    }
    try {
      const response = await sendOtp(phoneNumber);
      console.log("OTP resent response:", response);
      if (response?.Message || response?.data?.Message) {
        toast("📢 = " + (response.Message || response.data.Message));
      }
      if (response.Message) {
        setOtpError(response.Message);
      }
      setTimeout(() => {
        setIsTimerActive(true);
      }, 100);
    } catch (err) {
      console.error(
        "❌ خطا در ارسال مجدد کد:",
        err.response?.data || err.message
      );
      setOtpError("❌ خطا در ارسال مجدد کد.");
      setResendDisabled(false);
    }
  };

  const ErrorBox = ({ message }) => (
    <div className="bg-red-100 text-red-700 text-sm rounded px-4 py-2 text-center mt-4 shadow-sm">
      {message}
    </div>
  );

  return (
    <div className="p-4 bg-white max-w-xl mx-auto shadow-md flex flex-col h-[70vh]">
      <div className="my-4 flex-grow ">
        {isTimerActive && timer > 0 && (
          <p className="text-gray-600 text-sm text-center mb-9">
            زمان باقی‌مانده: {String(Math.floor(timer / 60)).padStart(2, "0")}:
            {String(timer % 60).padStart(2, "0")}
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
              error={errors.fullName?.message}
              touched={touchedFields.fullName}
              className="w-full border border-gray-300 rounded m-4 py-2 px-3 focus:border-blue-500"
            />
            {/* {errors.fullName && (
              <p className="text-red-500 text-sm mt-1">
                {errors.fullName.message}
              </p>
            )} */}

            <InputComponent
              type="tel"
              placeholder="شماره موبایل"
              label="شماره تماس"
              {...register("phone", {
                onChange: (e) => updateFormData("phone", e.target.value), // مقدار فرم را آپدیت کن
              })}
              error={errors.phone?.message}
              touched={touchedFields.phone}
              className="w-full border border-gray-300 rounded py-2 m-4 mt-4 px-3 focus:border-blue-500"
            />
            {/* {errors.phone && (
              <p className="text-red-500 text-sm mt-1">
                {errors.phone.message}
              </p>
            )} */}

            <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-lg p-4 bg-white flex flex-col gap-3">
              <Button
                type="submit"
                className="rounded w-full"
                disabled={loading}
              >
                {loading ? (
                  <ClipLoader size={20} color="#1e3a8a" />
                ) : (
                  "ارسال کد"
                )}
                <FaArrowLeft />
              </Button>
              <a
                href="/"
                className="text-gray-500 hover:text-blue-800 transition-all cursor-pointer text-sm text-center"
              >
                صفحه اصلی
              </a>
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
            {timer <= 0 && (
              <p className="text-red-500 text-sm text-center">
                ⏱ زمان اعتبار کد تمام شده است. لطفاً ارسال مجدد را بزنید.
              </p>
            )}

            {otpError && <ErrorBox message={otpError} />}

            {/* دکمه‌های OTP */}
            <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-md p-4 bg-white flex flex-col gap-3">
              <div className="flex flex-col justify-between gap-4">
                {timer > 0 ? (
                  <>
                    <Button
                      onClick={() => handleVerify(otp.join(""))}
                      className="rounded w-full"
                      disabled={
                        loading || timer <= 0 || otp.some((d) => d === "")
                      }
                    >
                      {loading ? (
                        <ClipLoader size={20} color="#1e3a8a" />
                      ) : (
                        "تأیید کد"
                      )}
                      <FaArrowLeft />
                    </Button>
                    <a
                      href="/"
                      className="text-gray-500 hover:text-blue-800 transition-all cursor-pointer text-sm text-center"
                    >
                      صفحه اصلی
                    </a>
                  </>
                ) : (
                  <Button
                    onClick={handleResendOtp}
                    className="rounded w-full text-blue-500 underline"
                    disabled={resendDisabled || loading}
                  >
                    ارسال مجدد کد
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
        {error && <ErrorBox message={error} />}
      </div>
    </div>
  );
};

export default StepOneT;
