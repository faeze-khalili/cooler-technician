// import React, { useEffect, useRef, useState } from "react";
// import { useForm } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
// import * as yup from "yup";
// import { useDispatch, useSelector } from "react-redux";
// import { toast } from "react-toastify";
// import { sendOtp } from "../../services/Api";
// import { registerCustomer } from "../../redux/auth/authThunks";
// import { getTokenAuthInfo } from "../../utils/authUtils";
// import InputComponent from "../registerStep/InputComponent";
// import Button from "../button/ButtonCom";
// import { ClipLoader } from "react-spinners";
// import { FaArrowLeft } from "react-icons/fa";
// import { showToastOnce, TOAST_IDS } from "../../services/toastService";
// import { TiTickOutline } from "react-icons/ti";

// // تابع ولیدیشن کد ملی ایران
// const validateNationalCode = (nationalCode) => {
//   if (!nationalCode || nationalCode.length !== 10) {
//     return false;
//   }

//   // بررسی تکراری بودن ارقام
//   const invalidCodes = [
//     "0000000000", "1111111111", "2222222222", "3333333333", "4444444444",
//     "5555555555", "6666666666", "7777777777", "8888888888", "9999999999"
//   ];

//   if (invalidCodes.includes(nationalCode)) {
//     return false;
//   }

//   // محاسبه رقم کنترل
//   const digits = nationalCode.split('').map(Number);
//   let sum = 0;

//   for (let i = 0; i < 9; i++) {
//     sum += digits[i] * (10 - i);
//   }

//   const remainder = sum % 11;
//   const checkDigit = remainder < 2 ? remainder : 11 - remainder;

//   return checkDigit === digits[9];
// };

// const StepOneT = ({ onNext, formData, updateFormData }) => {
//   const dispatch = useDispatch();
//   const reduxName = useSelector((state) => state.auth.name);
//   const reduxToken = useSelector((state) => state.auth.token);
//   const token = localStorage.getItem("accessToken");
//   const localName = localStorage.getItem("name");
//   const [otp, setOtp] = useState(["", "", "", "", ""]);
//   const [otpSent, setOtpSent] = useState(false);
//   const [otpError, setOtpError] = useState("");
//   const [attempts, setAttempts] = useState(0);
//   const [timer, setTimer] = useState(180);
//   const [isTimerActive, setIsTimerActive] = useState(false);
//   const [resendDisabled, setResendDisabled] = useState(true);
//   const [inputsDisabled, setInputsDisabled] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const warnedRef = useRef(false);
//   const inputsRef = useRef([]);

//   const MAX_ATTEMPTS = 3;
//   const OTP_LENGTH = 5;
//   const INITIAL_TIMER = 180;
//   const validateNationalCode = (input) => {
//   if (!/^\d{10}$/.test(input)) return false;

//   const invalidList = [
//     "0000000000", "1111111111", "2222222222", "3333333333",
//     "4444444444", "5555555555", "6666666666", "7777777777",
//     "8888888888", "9999999999",
//   ];
//   if (invalidList.includes(input)) return false;

//   const check = +input[9];
//   const sum = [...input].slice(0, 9).reduce((total, num, index) => {
//     return total + (+num * (10 - index));
//   }, 0);

//   const remainder = sum % 11;
//   return (remainder < 2 && check === remainder) || (remainder >= 2 && check === (11 - remainder));
// };

//  const schema = yup.object().shape({
//   fullName: yup
//     .string()
//     .required("نام و نام خانوادگی الزامی است")
//     .matches(/^[\u0600-\u06FF\s]+$/, "فقط حروف فارسی مجاز است"),

//   phone: yup
//     .string()
//     .transform((value) => value.replace(/\s/g, ""))
//     .matches(/^09\d{9}$/, "شماره باید با 09 شروع شود و 11 رقم باشد")
//     .required("شماره همراه الزامی است"),

// nationalCode: yup
//   .string()
//   .transform((value) => {
//     const trimmed = value?.replace(/\D/g, "") || "";
//     return trimmed === "" ? undefined : trimmed;
//   })
//   .matches(/^\d{10}$/, "کد ملی باید 10 رقم عددی باشد")
//   .test("is-valid", "کد ملی نامعتبر است", value => {
//     if (!value) return true; // اجازه می‌ده فیلد خالی باشه
//     return validateNationalCode(value);
//   })
//   .nullable()
//   .notRequired()

// });

//   const {
//     register,
//     handleSubmit,
//     setValue,
//     getValues,
//     formState: { errors, touchedFields },
//   } = useForm({
//     mode: "onBlur",
//     defaultValues: {
//       fullName: formData.fullName || "",
//       phone: formData.phone || "",
//       nationalCode: formData.nationalCode || "",
//     },
//     resolver: yupResolver(schema),
//   });

//   useEffect(() => {
//     if (formData.phone) setValue("phone", formData.phone);
//     if (formData.fullName) setValue("fullName", formData.fullName);
//     if (formData.nationalCode) setValue("nationalCode", formData.nationalCode);
//   }, [formData]);

//   useEffect(() => {
//     const isAuthenticated =
//       token && reduxName !== "guest" && localName !== "guest";
//     if (isAuthenticated && !warnedRef.current) {
//       showToastOnce("✅ کاربر شناسایی شد", "success", TOAST_IDS.SUCCESS);
//       warnedRef.current = true;
//       onNext();
//     }
//     if (!isAuthenticated && !warnedRef.current) {
//       warnedRef.current = true;
//     }
//   }, [token, reduxName, localName]);

//   useEffect(() => {
//     let interval;
//     if (isTimerActive && timer > 0) {
//       interval = setInterval(() => {
//         setTimer((prev) => {
//           if (prev <= 1) {
//             clearInterval(interval);
//             setIsTimerActive(false);
//             setResendDisabled(false);
//             setOtp(["", "", "", "", ""]);
//             setInputsDisabled(true);
//             return 0;
//           }
//           return prev - 1;
//         });
//       }, 1000);
//     }
//     return () => clearInterval(interval);
//   }, [isTimerActive, timer]);

//   useEffect(() => {
//     if (timer <= 0 || errors || attempts >= MAX_ATTEMPTS) {
//       setResendDisabled(false);
//     }
//   }, [timer, errors, attempts]);

//   useEffect(() => {
//     inputsRef.current[0]?.focus();
//   }, []);

//   const handleSendOtp = async () => {
//     const phone = getValues("phone");
//     const fullName = getValues("fullName");
//     const nationalCode = getValues("nationalCode");

//     if (!phone || !fullName) {
//       toast.error("❌ پر کردن نام و شماره همراه الزامی است");
//       return;
//     }

//     setLoading(true);
//     setOtpSent(true);
//     try {
//       const res = await sendOtp(phone);
//       toast.success(res?.data?.Message || "✅ کد با موفقیت ارسال شد");

//       updateFormData("phone", phone);
//       updateFormData("fullName", fullName);
//       updateFormData("nationalCode", nationalCode);

//       setOtp(["", "", "", "", ""]);
//       setTimer(180);
//       setAttempts(0);
//       setOtpError("");
//       setInputsDisabled(false);
//       setResendDisabled(true);
//       setIsTimerActive(true);

//       setTimeout(() => inputsRef.current[0]?.focus(), 100);
//     } catch {
//       showToastOnce("❌ خطا در ارسال OTP", "error", TOAST_IDS.ERROR);
//       setOtpError("❌ خطا در ارسال کد تأیید. لطفاً دوباره تلاش کنید.");
//       setResendDisabled(false);
//       setTimer(0);
//       setIsTimerActive(false);
//       setInputsDisabled(true);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleVerify = async (enteredOtp) => {
//     setOtpError("");

//     if (enteredOtp.length !== 5) {
//       setOtpError("کد تأیید باید 5 رقمی باشد");
//       toast.error("❌ کد تأیید ناقص است");
//       setInputsDisabled(true);
//       return;
//     }

//     if (timer <= 0) {
//       setOtpError("کد منقضی شده است");
//       toast.error("❌ کد منقضی شده است.");
//       setInputsDisabled(true);
//       return;
//     }

//     if (attempts >= 5) {
//       setOtpError("تلاش بیش از حد. لطفاً مجدداً ارسال کنید");
//       toast.error("⛔ تلاش بیش از حد.");
//       setInputsDisabled(true);
//       return;
//     }

//     setLoading(true);
//     try {
//       const phone = getValues("phone");
//       const fullName = getValues("fullName");
//       const nationalCode = getValues("nationalCode");

//       await dispatch(
//         registerCustomer({
//           phone,
//           otp: enteredOtp,
//           name: fullName,
//           nationalCode: nationalCode || null
//         })
//       ).unwrap();

//       toast.success("✅ ورود با موفقیت انجام شد");
//       updateFormData("phone", phone);
//       updateFormData("fullName", fullName);
//       updateFormData("nationalCode", nationalCode);
//       onNext();
//     } catch (err) {
//       setAttempts((prev) => prev + 1);
//       setOtp(["", "", "", "", ""]);
//       setOtpError("کد نادرست است یا خطا در ورود");
//       toast.error("❌ کد نادرست یا خطا در ورود");
//       setInputsDisabled(false);
//       setResendDisabled(false);
//       setTimer(0);
//       setIsTimerActive(false);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const currentPhone = getValues("phone") || formData.phone || "";

//   const handleOtpChange = (e, index) => {
//     const value = e.target.value;
//     if (!/^\d?$/.test(value)) return;

//     const newOtp = [...otp];
//     newOtp[index] = value;
//     setOtp(newOtp);

//     if (value && index < otp.length - 1) {
//       inputsRef.current[index + 1]?.focus();
//     }

//     setTimeout(() => {
//       if (newOtp.every((digit) => digit !== "")) {
//         handleVerify(newOtp.join(""));
//       }
//     }, 10);
//   };

//   const handleKeyDown = (e, index) => {
//     if (e.key === "Backspace") {
//       const newOtp = [...otp];
//       if (newOtp[index]) newOtp[index] = "";
//       else if (index > 0) {
//         newOtp[index - 1] = "";
//         inputsRef.current[index - 1]?.focus();
//       }
//       setOtp(newOtp);
//     }
//   };

//   const handleResendOtp = async () => {
//     setOtpError("");
//     setAttempts(0);
//     setInputsDisabled(false);
//     setOtp(["", "", "", "", ""]);
//     setTimer(180);
//     setResendDisabled(true);
//     setIsTimerActive(false);
//     setLoading(true);

//     const phoneNumber = getValues("phone") || formData.phone;

//     if (!phoneNumber) {
//       toast.error("❌ شماره موبایل یافت نشد. لطفاً دوباره وارد کنید.");
//       return;
//     }

//     try {
//       const res = await sendOtp(phoneNumber);
//       toast.success(res?.data?.Message || "✅ کد مجدداً ارسال شد");
//       setTimeout(() => {
//         setIsTimerActive(true);
//         inputsRef.current[0]?.focus();
//       }, 100);
//     } catch (err) {
//       setOtpError("❌ خطا در ارسال مجدد کد.");
//       showToastOnce("❌ خطا در ارسال مجدد کد", "error", TOAST_IDS.ERROR);
//       setInputsDisabled(true);
//       setResendDisabled(false);
//       setTimer(0);
//     }
//   };

//   const ErrorBox = ({ message }) => (
//     <div className="bg-red-100 text-red-700 text-sm rounded px-4 py-2 text-center mt-4 shadow-sm">
//       {message}
//     </div>
//   );

//   return (
//     <div className="p-4 bg-white max-w-2xl mx-auto shadow-md flex flex-col h-screen ">
//       <div className="my-4 flex-grow">
//         {isTimerActive && timer > 0 && (
//           <p className="text-gray-600 text-sm text-center mb-4">
//             زمان باقی‌مانده: {String(Math.floor(timer / 60)).padStart(2, "0")}:
//             {String(timer % 60).padStart(2, "0")}
//           </p>
//         )}

//         {!otpSent ? (
//           <form onSubmit={handleSubmit(handleSendOtp)} className="space-y-6">
//             <InputComponent
//               type="text"
//               placeholder="نام و نام خانوادگی"
//               label="نام و نام خانوادگی: *"
//               {...register("fullName", {
//                 onChange: (e) => updateFormData("fullName", e.target.value),
//               })}
//               error={errors.fullName?.message}
//               value={getValues("fullName")}
//               touched={touchedFields.fullName}
//             />
//             <InputComponent
//               type="tel"
//               placeholder="شماره همراه: *"
//               label="شماره همراه: *"
//               {...register("phone", {
//                 onChange: (e) => updateFormData("phone", e.target.value),
//               })}
//               error={errors.phone?.message}
//               value={getValues("phone")}
//               touched={touchedFields.phone}
//             />
//             <InputComponent
//               type="text"
//               placeholder="کد ملی (اختیاری)"
//               label="کد ملی (اختیاری)"
//               {...register("nationalCode", {
//                 onChange: (e) => updateFormData("nationalCode", e.target.value),
//               })}
//               error={errors.nationalCode?.message}
//               value={getValues("nationalCode")}
//               touched={touchedFields.nationalCode}
//               maxLength={10}
//               inputMode="numeric"
//             />
//             <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
//               <p className="text-blue-800 text-sm flex items-start">
//                 <TiTickOutline className="text-blue-600 text-lg mt-0.5 ml-2 flex-shrink-0" />
//                 دقت کنید که شماره موبایل ارائه شده تنها راه ارتباطی با شما خواهد
//                 بود.
//               </p>
//             </div>
//             <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-lg p-4 bg-white flex flex-col gap-3">
//               <Button
//                 type="submit"
//                 className="rounded w-full"
//                 disabled={loading}
//               >
//                 {loading ? (
//                   <ClipLoader size={20} color="#1e3a8a" />
//                 ) : (
//                   "ارسال کد"
//                 )}
//                 <FaArrowLeft />
//               </Button>
//               <a href="/" className="text-center text-sm text-gray-500">
//                 صفحه اصلی
//               </a>
//             </div>
//           </form>
//         ) : (
//           <div className="space-y-4">
//             <div className="flex items-center justify-center gap-2 text-blue-700 text-sm sm:text-base p-4">
//               <p>
//                 کد تأیید به شماره{" "}
//                 <span className="font-bold text-blue-900 dir-ltr inline-block">
//                   {currentPhone}
//                 </span>{" "}
//                 ارسال شد.
//               </p>
//             </div>
//             <div className="flex gap-2 justify-center otp-container">
//               {otp.map((digit, index) => (
//                 <input
//                   key={index}
//                   type="text"
//                   maxLength="1"
//                   value={digit}
//                   onChange={(e) => handleOtpChange(e, index)}
//                   onKeyDown={(e) => handleKeyDown(e, index)}
//                   ref={(el) => (inputsRef.current[index] = el)}
//                   dir="ltr"
//                   className="w-14 h-14 text-center text-2xl border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-150 shadow-sm"
//                   inputMode="numeric"
//                   disabled={inputsDisabled}
//                 />
//               ))}
//             </div>

//             <div className="min-h-[48px]">
//               {otpError && <ErrorBox message={otpError} />}
//             </div>

//             <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-md p-4 bg-white flex flex-col gap-3">
//               {timer > 0 ? (
//                 <Button
//                   onClick={() => handleVerify(otp.join(""))}
//                   disabled={loading || otp.some((d) => d === "")}
//                 >
//                   {loading ? <ClipLoader size={20} /> : "تأیید کد"}
//                   <FaArrowLeft />
//                 </Button>
//               ) : (
//                 <Button
//                   onClick={handleResendOtp}
//                   className="rounded w-full text-blue-500 underline"
//                   disabled={resendDisabled || loading}
//                 >
//                   ارسال مجدد کد
//                 </Button>
//               )}
//               <a href="/" className="text-center text-sm text-gray-500">
//                 صفحه اصلی
//               </a>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default StepOneT;
import React, { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { sendOtp } from "../../services/Api";
import { registerCustomer } from "../../redux/auth/authThunks";
import { showToastOnce, TOAST_IDS } from "../../services/toastService";
import InputComponent from "../registerStep/InputComponent";
import Button from "../button/ButtonCom";
import { ClipLoader } from "react-spinners";
import { FaArrowLeft } from "react-icons/fa";
import { TiTickOutline } from "react-icons/ti";

const getCookie = (name) => {
  const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
  return match ? match[2] : null;
};



const MAX_ATTEMPTS = 3;
const OTP_LENGTH = 5;
const INITIAL_TIMER = 180;

const validateNationalCode = (input) => {
  if (!/^\d{10}$/.test(input)) return false;

  const invalidList = [
    "0000000000",
    "1111111111",
    "2222222222",
    "3333333333",
    "4444444444",
    "5555555555",
    "6666666666",
    "7777777777",
    "8888888888",
    "9999999999",
  ];
  if (invalidList.includes(input)) return false;

  const check = +input[9];
  const sum = [...input].slice(0, 9).reduce((total, num, index) => {
    return total + +num * (10 - index);
  }, 0);

  const remainder = sum % 11;
  return (
    (remainder < 2 && check === remainder) ||
    (remainder >= 2 && check === 11 - remainder)
  );
};

const schema = yup.object().shape({
  fullName: yup
    .string()
    .required("نام و نام خانوادگی الزامی است")
    .matches(/^[\u0600-\u06FF\s]+$/, "فقط حروف فارسی مجاز است"),

  phone: yup
    .string()
    .transform((value) => value.replace(/\s/g, ""))
    .matches(/^09\d{9}$/, "شماره باید با 09 شروع شود و 11 رقم باشد")
    .required("شماره همراه الزامی است"),

  nationalCode: yup
    .string()
    .transform((value) => {
      const trimmed = value?.replace(/\D/g, "") || "";
      return trimmed === "" ? undefined : trimmed;
    })
    .matches(/^\d{10}$/, "کد ملی باید 10 رقم عددی باشد")
    .test("is-valid", "کد ملی نامعتبر است", (value) => {
      if (!value) return true;
      return validateNationalCode(value);
    })
    .nullable()
    .notRequired(),
});

const StepOneT = ({ onNext, formData, updateFormData }) => {
  const dispatch = useDispatch();
  const reduxName = useSelector((state) => state.auth.name);
  const reduxToken = useSelector((state) => state.auth.token);
  const token = getCookie("accessToken");
  const localName = localStorage.getItem("name");

  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(""));
  const [otpSent, setOtpSent] = useState(false);
  const [otpError, setOtpError] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [timer, setTimer] = useState(INITIAL_TIMER);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [resendDisabled, setResendDisabled] = useState(true);
  const [inputsDisabled, setInputsDisabled] = useState(false);
  const [loading, setLoading] = useState(false);

  const warnedRef = useRef(false);
  const inputsRef = useRef([]);

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors, touchedFields },
  } = useForm({
    mode: "onBlur",
    defaultValues: {
      fullName: formData.fullName || "",
      phone: formData.phone || "",
      nationalCode: formData.nationalCode || "",
    },
    resolver: yupResolver(schema),
  });

  const resetOtpState = () => {
    setOtp(Array(OTP_LENGTH).fill(""));
    setTimer(INITIAL_TIMER);
    setAttempts(0);
    setOtpError("");
    setInputsDisabled(false);
    setResendDisabled(true);
    setIsTimerActive(true);
    setTimeout(() => inputsRef.current[0]?.focus(), 0);
  };

  useEffect(() => {
    if (formData.phone) setValue("phone", formData.phone);
    if (formData.fullName) setValue("fullName", formData.fullName);
    if (formData.nationalCode) setValue("nationalCode", formData.nationalCode);
  }, [formData]);

  useEffect(() => {
    const isAuthenticated =
      token && reduxName !== "guest" && localName !== "guest";
    if (isAuthenticated && !warnedRef.current) {
      showToastOnce("✅ کاربر شناسایی شد", "success", TOAST_IDS.SUCCESS);
      warnedRef.current = true;
      onNext();
    }
    if (!isAuthenticated && !warnedRef.current) {
      warnedRef.current = true;
    }
  }, [token, reduxName, localName]);

  useEffect(() => {
    let interval;
    if (isTimerActive && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            setIsTimerActive(false);
            setResendDisabled(false);
            setOtp(Array(OTP_LENGTH).fill(""));
            setInputsDisabled(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerActive, timer]);

  const handleSendOtp = async () => {
    const phone = getValues("phone");
    const fullName = getValues("fullName");
    const nationalCode = getValues("nationalCode");

    if (!phone || !fullName) {
      toast.error("❌ پر کردن نام و شماره همراه الزامی است");
      return;
    }

    setLoading(true);
    setOtpSent(true);
    try {
      const res = await sendOtp(phone);
      toast.success(res?.data?.Message || "✅ کد با موفقیت ارسال شد");

      updateFormData("phone", phone);
      updateFormData("fullName", fullName);
      updateFormData("nationalCode", nationalCode);

      resetOtpState();
    } catch {
      showToastOnce("❌ خطا در ارسال OTP", "error", TOAST_IDS.ERROR);
      setOtpError("❌ خطا در ارسال کد تأیید. لطفاً دوباره تلاش کنید.");
      setResendDisabled(false);
      setTimer(0);
      setIsTimerActive(false);
      setInputsDisabled(true);
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (enteredOtp) => {
    setOtpError("");

    if (enteredOtp.length !== OTP_LENGTH) {
      setOtpError("کد تأیید باید 5 رقمی باشد");
      toast.error("❌ کد تأیید ناقص است");
      setInputsDisabled(true);
      return;
    }

    if (timer <= 0 || attempts >= MAX_ATTEMPTS) {
      setOtpError("⛔ مهلت یا تعداد تلاش به پایان رسیده");
      toast.error("⛔ لطفاً ارسال مجدد را امتحان کنید");
      setInputsDisabled(true);
      return;
    }

    setLoading(true);
    try {
      const phone = getValues("phone");
      const fullName = getValues("fullName");
      const nationalCode = getValues("nationalCode");

      await dispatch(
        registerCustomer({
          phone,
          otp: enteredOtp,
          name: fullName,
          nationalCode: nationalCode || null,
        })
      ).unwrap();

      toast.success("✅ ورود با موفقیت انجام شد");
      updateFormData("phone", phone);
      updateFormData("fullName", fullName);
      updateFormData("nationalCode", nationalCode);
      onNext();
    } catch (err) {
      setAttempts((prev) => prev + 1);
      setOtp(Array(OTP_LENGTH).fill(""));
      setOtpError("کد نادرست است یا خطا در ورود");
      toast.error("❌ کد نادرست یا خطا در ورود");
      setInputsDisabled(false);
      setResendDisabled(false);
      setTimer(0);
      setIsTimerActive(false);
      setTimeout(() => inputsRef.current[0]?.focus(), 0);
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (e, index) => {
    const value = e.target.value.replace(/\D/g, "");
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < OTP_LENGTH - 1) {
      inputsRef.current[index + 1]?.focus();
    }

    if (newOtp.every((digit) => digit !== "")) {
      handleVerify(newOtp.join(""));
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      const newOtp = [...otp];
      if (newOtp[index]) newOtp[index] = "";
      else if (index > 0) {
        newOtp[index - 1] = "";
        inputsRef.current[index - 1]?.focus();
      }
      setOtp(newOtp);
    }
  };

  const handleResendOtp = async () => {
    setLoading(true);
    try {
      const res = await sendOtp(getValues("phone"));
      toast.success(res?.data?.Message || "✅ کد مجدداً ارسال شد");
      resetOtpState();
    } catch {
      setOtpError("❌ خطا در ارسال مجدد کد.");
      showToastOnce("❌ خطا در ارسال مجدد کد", "error", TOAST_IDS.ERROR);
      setInputsDisabled(true);
      setResendDisabled(false);
      setTimer(0);
    } finally {
      setLoading(false);
    }
  };

  const currentPhone = getValues("phone") || formData.phone || "";

  return (
    <div className="p-4 bg-white max-w-2xl mx-auto shadow-md flex flex-col h-screen">
      <div className="my-4 flex-grow">
        {isTimerActive && timer > 0 && (
          <p className="text-gray-600 text-sm text-center mb-4">
            زمان باقی‌مانده: {String(Math.floor(timer / 60)).padStart(2, "0")}:
            {String(timer % 60).padStart(2, "0")}
          </p>
        )}

        {!otpSent ? (
          <form onSubmit={handleSubmit(handleSendOtp)} className="space-y-6">
            <InputComponent
              type="text"
              placeholder="نام و نام خانوادگی"
              label="نام و نام خانوادگی: *"
              {...register("fullName", {
                onChange: (e) => updateFormData("fullName", e.target.value),
              })}
              error={errors.fullName?.message}
              value={getValues("fullName")}
              touched={touchedFields.fullName}
            />
            <InputComponent
              type="tel"
              placeholder="شماره همراه: *"
              label="شماره همراه: *"
              {...register("phone", {
                onChange: (e) => updateFormData("phone", e.target.value),
              })}
              error={errors.phone?.message}
              value={getValues("phone")}
              touched={touchedFields.phone}
            />
            <InputComponent
              type="text"
              placeholder="کد ملی (اختیاری)"
              label="کد ملی (اختیاری)"
              {...register("nationalCode", {
                onChange: (e) => updateFormData("nationalCode", e.target.value),
              })}
              error={errors.nationalCode?.message}
              value={getValues("nationalCode")}
              touched={touchedFields.nationalCode}
              maxLength={10}
              inputMode="numeric"
            />

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-blue-800 text-sm flex items-start">
                <TiTickOutline className="text-blue-600 text-lg mt-0.5 ml-2 flex-shrink-0" />
                دقت کنید که شماره موبایل ارائه شده تنها راه ارتباطی با شما خواهد
                بود.
              </p>
            </div>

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
            </div>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-2 text-blue-700 text-sm p-4">
              <p>
                کد تأیید به شماره{" "}
                <span className="font-bold text-blue-900 dir-ltr inline-block">
                  {currentPhone}
                </span>{" "}
                ارسال شد.
              </p>
            </div>

            <div className="flex gap-2 justify-center otp-container">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  type="text"
                  maxLength="1"
                  value={digit}
                  onChange={(e) => handleOtpChange(e, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  ref={(el) => (inputsRef.current[index] = el)}
                  className="w-14 h-14 text-center text-2xl border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  inputMode="numeric"
                  disabled={inputsDisabled}
                />
              ))}
            </div>

            {otpError && (
              <div className="bg-red-100 text-red-700 text-sm rounded px-4 py-2 text-center mt-4">
                {otpError}
              </div>
            )}

            <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-md p-4 bg-white flex flex-col gap-3">
              {timer > 0 ? (
                <Button
                  onClick={() => handleVerify(otp.join(""))}
                  disabled={loading || otp.some((d) => d === "")}
                >
                  {loading ? <ClipLoader size={20} /> : "تأیید کد"}
                  <FaArrowLeft />
                </Button>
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
        )}
      </div>
    </div>
  );
};

export default StepOneT;
