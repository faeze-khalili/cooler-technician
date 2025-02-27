// import React, { useState, useEffect } from "react";
// import { useForm } from "react-hook-form";
// import { useFormContext } from "../../context/FormContext";
// import axios from "axios";
// import Cookie from "js-cookie"; // برای ذخیره کوکی‌ها
// import { ClipLoader } from "react-spinners"; // بارگذاری اسپینر
// import * as yup from "yup";

// const StepOne = ({ onNext }) => {
//   const { register, handleSubmit } = useForm();
//   const { formData, updateFormData } = useFormContext();
//   const [otpSent, setOtpSent] = useState(false); // وضعیت ارسال OTP
//   const [loading, setLoading] = useState(false); // وضعیت لودینگ
//   const [error, setError] = useState(null); // پیام خطا
//   const [otp, setOtp] = useState(""); // کد OTP وارد شده
//   const [otpError, setOtpError] = useState(""); // خطا در تایید OTP
//   const [timer, setTimer] = useState(120); // تایمر برای OTP
//   const [timerActive, setTimerActive] = useState(false); // وضعیت تایمر

//   const phoneSchema = yup.object().shape({
//     phone: yup
//       .string()
//       .matches(/^09\d{9}$/, "شماره موبایل باید با 09 شروع شده و 11 رقم باشد.")
//       .required("وارد کردن شماره موبایل اجباری است."),
//   });

//   // تایمر برای OTP
//   useEffect(() => {
//     let interval;
//     if (timerActive) {
//       interval = setInterval(() => {
//         setTimer((prev) => {
//           if (prev <= 1) {
//             clearInterval(interval);
//             return 0;
//           }
//           return prev - 1;
//         });
//       }, 1000);
//     }
//     return () => clearInterval(interval); // تمیز کردن تایمر در صورت unmount
//   }, [timerActive]);

//   // ارسال OTP
//   const sendOtp = async (data) => {
//     setLoading(true);
//     setError("");
//     try {
//       // ارسال شماره تماس به سرور برای ارسال کد OTP
//       const response = await axios.post("http://localhost:8000/otpRequests", {
//         phone: data.phone,
//       });
//       console.log(response.data);

//       updateFormData("phone", data.phone); // ذخیره شماره تماس
//       updateFormData("firstName", data.firstName);
//       updateFormData("lastName", data.lastName);
//       setOtpSent(true); // نشان دادن فرم تایید OTP
//       setTimerActive(true); // شروع تایمر
//     } catch (err) {
//       setError("ارسال پیامک با خطا مواجه شد.");
//     }
//     setLoading(false);
//   };

//   // تایید OTP
//   const verifyOtp = async () => {
//     setLoading(true);
//     setOtpError(""); // پاک کردن خطای قبلی

//     try {
//       const response = await axios.post("http://localhost:8000/otpVerify", {
//         phone: formData.phone,
//         otp,
//       });
//       console.log(response.data); // نمایش پاسخ از سرور

//       const { accessToken, refreshToken, user } = response.data;

//       // ذخیره توکن‌ها در کوکی‌ها
//       Cookie.set("accessToken", accessToken, { expires: 1 }); // 1 روز اعتبار
//       Cookie.set("refreshToken", refreshToken, { expires: 7 }); // 7 روز اعتبار

//       // تایید موفقیت‌آمیز کد OTP
//       alert("کد تایید شد! وارد مرحله بعدی می‌شویم.");
//       onNext(); // انتقال به مرحله بعدی (StepTwo)
//     } catch (err) {
//       setOtpError("کد OTP اشتباه است یا منقضی شده است.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div>
//       {/* نمایش تایمر */}
//       {timerActive && (
//         <p>
//           زمان باقی‌مانده: {Math.floor(timer / 60)}:{timer % 60}
//         </p>
//       )}

//       {/* اگر OTP ارسال شده است، فرم تایید OTP را نشان می‌دهیم */}
//       {!otpSent ? (
//         <form onSubmit={handleSubmit(sendOtp)} className="mb-4">

//           <div className="mb-4">
//             <label className="block text-gray-700">شماره تماس</label>
//             <input
//               {...register("phone")}
//               defaultValue={formData.phone}
//               type="tel"
//               className="w-full border rounded py-2 px-3"
//             />
//           </div>
//           <button
//             type="submit"
//             className="bg-blue-500 text-white py-2 px-4 rounded"
//             disabled={loading}
//           >
//             {loading ? <ClipLoader size={20} color="#fff" /> : "ارسال کد OTP"}
//           </button>
//         </form>
//       ) : (
//         <div>
//           <div className="mb-4">
//             <label className="block text-gray-700">کد OTP</label>
//             <input
//               type="text"
//               value={otp}
//               onChange={(e) => setOtp(e.target.value)}
//               className="w-full border rounded py-2 px-3"
//               placeholder="کد OTP را وارد کنید"
//             />
//           </div>
//           <button
//             onClick={verifyOtp}
//             className="bg-blue-500 text-white py-2 px-4 rounded"
//             disabled={loading || timer <= 0}
//           >
//             {loading ? <ClipLoader size={20} color="#fff" /> : "تایید کد OTP"}
//           </button>
//           {otpError && <p className="text-red-500 mt-2">{otpError}</p>}
//         </div>
//       )}

//       {error && <p className="text-red-500 mt-2">{error}</p>}

//       {/* دکمه مرحله قبل */}
//       <div className="flex justify-between mt-8">
//         <button
//           className="bg-gray-300 text-gray-700 py-2 px-4 rounded"
//           onClick={() => (window.location.href = "/")} // هدایت به صفحه اصلی
//         >
//           مرحله قبل
//         </button>
//       </div>
//     </div>
//   );
// };

// export default StepOne;

import React, { useState, useEffect, useRef, useContext } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { AuthContext } from "../../context/AuthContext"; // هماهنگی با AuthContext
import { sendOtp } from "../../services/Api";
import { ClipLoader } from "react-spinners"; // اسپینر بارگذاری
import InputComponent from "./InputComponent";
import Button from "../button/ButtonCom";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa"; // آیکون‌های فلش


// تعریف schema برای ولیدیشن
const schema = yup.object().shape({
  phone: yup
    .string()
    .matches(/^09\d{9}$/, "شماره موبایل باید با 09 شروع شده و 11 رقم باشد.")
    .required("وارد کردن شماره موبایل اجباری است."),
});

const StepOne = ({ onNext, formData, updateFormData }) => {
  const { login } = useContext(AuthContext); // اتصال به AuthContext
  const [otpSent, setOtpSent] = useState(false); // وضعیت ارسال OTP
  const [loading, setLoading] = useState(false); // وضعیت لودینگ
  const [error, setError] = useState(null); // پیام خطا
  const [otp, setOtp] = useState(["", "", "", ""]); // آرایه برای ۴ رقم OTP
  const [otpError, setOtpError] = useState(""); // خطا در تایید OTP
  const [timer, setTimer] = useState(120); // تایمر برای OTP
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [resendDisabled, setResendDisabled] = useState(true);
  const inputsRef = useRef([]); // برای مدیریت فوکوس بین فیلدها
  useEffect(() => {
    if (otp.every((digit) => digit !== "")) {
      setTimeout(() => handleVerify(otp.join("")), 500);
    }
  }, [otp]);
  
  // اتصال فرم به `react-hook-form` و `yup`
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: { phone: formData.phone || "" },
    resolver: yupResolver(schema),
  });

  // 📌 **مدیریت تایمر OTP**
  useEffect(() => {
    let interval;
    if (isTimerActive && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setResendDisabled(false); // وقتی تایمر تموم شد، دکمه ارسال مجدد فعال بشه
      setIsTimerActive(false);
      setOtp(["", "", "", ""]); // ❗ پاک کردن OTP تا کاربر مجبور شود کد جدید دریافت کند
    }
    return () => clearInterval(interval);
  }, [isTimerActive, timer]);

  // 📌 **ارسال OTP و غیرفعال کردن دکمه برای جلوگیری از درخواست‌های زیاد**
  const handleSendOtp = async (data) => {
    if (!data.phone) {
      setError("شماره موبایل الزامی است!");
      return;
    }

    if (resendDisabled && isTimerActive) {
      setError("⏳ لطفاً تا پایان تایمر صبر کنید.");
      return;
    }

    setLoading(true);
    setError(null);

    //این قسمت بعد از وصل شدن بک اند حذف بشه
    if (process.env.NODE_ENV === "development") {
      console.log("📢 حالت تست: ارسال فیک OTP...");
      setTimeout(() => {
        updateFormData("phone", data.phone);
        setOtpSent(true);
        setTimer(120);
        setResendDisabled(true);
        setIsTimerActive(true);
        setLoading(false);
      }, 1000);
      return;
    }

    //تا اینجا

    try {
      await sendOtp(data.phone);
      updateFormData("phone", data.phone);
      setOtpSent(true);
      setTimer(120);
      setResendDisabled(true);
      setIsTimerActive(true); // تایمر را فعال کن
    } catch {
      setError("❌ خطا در ارسال پیامک OTP.");
    } finally {
      setLoading(false);
    }
  };

  // const rateLimit = require("express-rate-limit");
  // const otpLimiter = rateLimit({
  //   windowMs: 15 * 60 * 1000, // 15 دقیقه
  //   max: 3, // حداکثر ۳ درخواست در این بازه
  //   message:
  //     "تعداد درخواست‌های شما بیش از حد مجاز است. لطفاً بعداً امتحان کنید.",
  // });

  // app.post("/otpRequests", otpLimiter, async (req, res) => {
  //   // ارسال OTP
  // });
  // کنترل تغییر مقدار OTP و حرکت بین فیلدها
  const handleOtpChange = (e, index) => {
    const value = e.target.value;
    if (!/^\d?$/.test(value)) return; // فقط اعداد مجاز هستند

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

  // کنترل `Backspace` برای برگشت به فیلد قبلی
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      let newOtp = [...otp];
      if (newOtp[index]) {
        newOtp[index] = ""; // اگر مقدار در فیلد فعلی هست، آن را پاک کن
      } else if (index > 0) {
        newOtp[index - 1] = ""; // اگر فیلد خالی است، به قبلی برو و آن را پاک کن
        inputsRef.current[index - 1]?.focus();
      }
      setOtp(newOtp);
    }
  };
  // 📌 **تایید OTP و ورود کاربر**
  const handleVerify = async (enteredOtp) => {

    if (timer <= 0) {
      setOtpError("❌ کد منقضی شده است. لطفاً ارسال مجدد را بزنید.");
      return;
    }

    if (otp.includes("")) {
      setOtpError("لطفاً کد کامل را وارد کنید.");
      return;
    }

    setLoading(true);
    setOtpError("");

    //این قسمت هم حذف بشه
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

    //تا اینجا
    try {
      await login(formData.phone, enteredOtp);
      updateFormData("phone", formData.phone);
      onNext(); // رفتن به مرحله بعدی ثبت‌نام
    } catch {
      setOtpError("❌ کد اشتباه است یا منقضی شده.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="p-4 bg-white max-w-md mx-auto shadow-md flex flex-col h-[70vh]">
      <div className=" my-4 flex-grow">
        {/* نمایش تایمر */}
        {isTimerActive && timer > 0 && (
          <p className="text-gray-600 text-sm text-center mb-9">
            زمان باقی‌مانده: {Math.floor(timer / 60)}:{timer % 60}
          </p>
        )}

        {!otpSent ? (
          <form onSubmit={handleSubmit(handleSendOtp)} className="space-y-4">
            {/* ورودی شماره تماس */}
            <div>
              {/* <label className="block mb-4 text-gray-700 font-medium">شماره تماس</label> */}
              <InputComponent
                label="شماره تماس"
                {...register("phone")}
                type="tel"
                className={`w-full border border-secondary rounded py-2 mb-4 px-3 ${
                  errors.phone ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.phone && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.phone.message}
                </p>
              )}
            </div>
            <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white p-4 flex justify-between gap-4">
              <Button
                className="rounded w-[45%]"
                onClick={() => (window.location.href = "/")}
              >
                <FaArrowRight />
                صفحه اصلی
              </Button>

              <Button
                type="submit"
                className="rounded w-[45%] "
                disabled={loading}
              >
                {loading ? (
                  <ClipLoader size={20} color="#000123" />
                ) : (
                  "ارسال کد OTP"
                )}
                <FaArrowLeft />
              </Button>
              {timer <= 0 && (
                <button
                  onClick={() => {
                    setOtp(["", "", "", ""]);
                    setTimer(120);
                    sendOtp({ phone: formData.phone }); // ✅ ارسال مجدد OTP
                  }}
                  className="text-blue-500 underline text-sm"
                >
                  ارسال مجدد OTP
                </button>
              )}
            </div>
          </form>
        ) : (
          // <div className="space-y-4">
          //   {/* ورودی کد OTP */}
          //   <div>
          //     {/* <label className="block text-gray-700 font-medium">کد OTP</label> */}
          //     <InputComponent
          //       label="کد ارسال شده را وارد کنید"
          //       type="text"
          //       value={otp}
          //       onChange={(e) => setOtp(e.target.value)}
          //       className="w-full border rounded py-2 px-3"
          //       placeholder="کد OTP را وارد کنید"
          //     />
          //     {otpError && (
          //       <p className="text-red-500 text-sm mt-1">{otpError}</p>
          //     )}
          //   </div>
          <div className="space-y-4">
            <div className="flex gap-2 justify-center otp-container">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  type="text"
                  maxLength="1"
                  dir="ltr" // ✅ اضافه کردن این خط برای چپ‌چین کردن ورود داده‌ها
                  value={digit}
                  onChange={(e) => handleOtpChange(e, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  ref={(el) => (inputsRef.current[index] = el)}
                  className="w-12 h-12 text-center text-lg border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
                  inputMode="numeric"
                  disabled={timer <= 0} // ❗ بعد از اتمام تایمر، این فیلدها غیرفعال می‌شوند
                  autoComplete="one-time-code" // ✅ اضافه کردن ویژگی پر شدن خودکار
                />
              ))}
            </div>
            {otpError && (
              <p className="text-red-500 text-sm mt-2">{otpError}</p>
            )}
            {/* دکمه‌ها */}
            <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white p-4 flex justify-between gap-4">
              <Button
                className="rounded w-[45%]"
                onClick={() => (window.location.href = "/")}
              >
                <FaArrowRight />
                صفحه اصلی
              </Button>
              <Button
                onClick={() => handleVerify(otp.join(""))}
                className="rounded w-[45%]"
                disabled={loading || timer <= 0}
              >
                {loading ? (
                  <ClipLoader size={20} color="#000123" />
                ) : (
                  "تایید کد OTP"
                )}
                <FaArrowLeft />
              </Button>
            </div>
          </div>
        )}

        {error && <p className="text-red-500 mt-2">{error}</p>}
      </div>
    </div>
  );
};

export default StepOne;
