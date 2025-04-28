// import React, { useState, useContext, useEffect } from "react";
// import { useForm } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
// import * as yup from "yup";
// import { useNavigate } from "react-router-dom";
// import OTPVerify from "./OTPVerify";
// import Container from "../container/Container";
// import repairman from "../../assets/img/repairman.png";
// import InputComponent from "../registerStep/InputComponent";
// import Button from "../button/ButtonCom";
// import { AuthContext } from "../../context/AuthContext";
// import { sendOtpTech } from "../../services/Api";
// import Api, { API_BASE_URL } from "../../services/Api";
// import { toast } from "react-toastify";

// const schema = yup.object().shape({
//   phone: yup
//     .string()
//     .matches(/^09\d{9}$/, "❌ شماره موبایل معتبر نیست.")
//     .required("شماره موبایل الزامی است."),
//   acceptTerms: yup
//     .boolean()
//     .oneOf([true], "⚠️ شما باید قوانین و مقررات را بپذیرید."),
// });

// const LoginD = () => {
//   const { user } = useContext(AuthContext);
//   const [otpSent, setOtpSent] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [timer, setTimer] = useState(180);
//   const [isButtonDisabled, setIsButtonDisabled] = useState(false);

//   const navigate = useNavigate();

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//     getValues,
//   } = useForm({
//     resolver: yupResolver(schema),
//   });

//   useEffect(() => {
//     if (isButtonDisabled && timer > 0) {
//       const interval = setInterval(() => {
//         setTimer((prev) => {
//           if (prev <= 1) {
//             clearInterval(interval);
//             setIsButtonDisabled(false);
//             return 0;
//           }
//           return prev - 1;
//         });
//       }, 1000);
//       return () => clearInterval(interval);
//     }
//   }, [isButtonDisabled, timer]);

//   const checkAndSendOtp = async (data) => {
//     setLoading(true);
//     setError(null);
//     setIsButtonDisabled(true);
//     setTimer(180);

//     const token = localStorage.getItem("accessToken");
//     console.log("📌 شماره ارسال‌شده به سرور:", data.phone);
//     console.log("📌 توکن ارسال‌شده در هدر:", token);

//     try {
//       const response = await sendOtpTech(data.phone);
//       const result = response.data;
//       console.log("📌 پاسخ کامل از سرور:", result);

//       // اگر کاربر وجود داشته باشد، کد ارسال می‌شود
//       if (result.UserExist === true) {
//         setOtpSent(true);
//         toast.success("✅ کد تأیید به شماره شما ارسال شد.");
//       } else {
//         toast.error("⛔️ شماره شما ثبت نشده است. لطفا ثبت‌نام کنید.");

//         setTimeout(() => {
//           navigate("/registerD");
//         }, 3000);
//       }
//     } catch (err) {
//       console.error(
//         "❌ خطا در ارسال درخواست:",
//         err.response?.data || err.message
//       );
//       setError(
//         err.response?.data?.Message || "❌ مشکلی در ارتباط با سرور پیش آمد."
//       );
//       setIsButtonDisabled(false);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSuccess = () => navigate("/delivery-dashboard");

//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 px-4 lg:justify-center">
//       <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-6 lg:p-8 border border-gray-200 h">
//         <h1 className="text-2xl font-bold text-center text-blue-900 mb-4">
//           ورود به حساب کاربری delivery
//         </h1>
//         <img
//           src={repairman}
//           alt="Login"
//           className="mb-6 w-32 h-32 object-cover rounded-full sm:w-48 sm:h-48 mx-auto"
//           loading="lazy"
//         />
//         {/* <h3 className="text-xl font-bold mb-4 text-gray-700 text-center">
//           ورود سرویس کاران
//         </h3> */}
//         {!otpSent ? (
//           <form
//             onSubmit={handleSubmit(checkAndSendOtp)}
//             className="w-full flex flex-col"
//           >
//             {/* فیلد شماره موبایل */}
//             <InputComponent
//               type="tel"
//               placeholder="شماره موبایل"
//               label=" تلفن همراه"
//               {...register("phone")}
//               className="w-full border border-gray-300 rounded py-2 px-3 focus:border-blue-500"
//             />
//             {errors.phone && (
//               <p className="text-red-500 text-sm mt-1">
//                 {errors.phone.message}
//               </p>
//             )}

//             {/* تیک پذیرش قوانین و مقررات */}
//             <div className="flex items-center gap-2 mt-4">
//               <input
//                 type="checkbox"
//                 {...register("acceptTerms")}
//                 className="w-4 h-4 accent-blue-600"
//               />
//               <label className="text-gray-700 text-sm">
//                 با{" "}
//                 <a href="/rules" className="text-blue-600 hover:underline">
//                   شرایط و قوانین
//                 </a>{" "}
//                 موافقم.
//               </label>
//             </div>
//             {errors.acceptTerms && (
//               <p className="text-red-500 text-sm mt-1">
//                 {errors.acceptTerms.message}
//               </p>
//             )}

//             {/* دکمه ارسال OTP */}
//             <Button
//               type="submit"
//               disabled={isButtonDisabled}
//               className="w-full mt-4"
//             >
//               {loading
//                 ? "در حال ارسال..."
//                 : isButtonDisabled
//                 ? `ارسال مجدد (${timer})`
//                 : "ارسال کد تأیید"}
//             </Button>

//             {error && <p className="mt-4 text-center text-red-500">{error}</p>}
//           </form>
//         ) : (
//           <OTPVerify phone={getValues("phone")} onSuccess={handleSuccess} />
//         )}

//         {/* پیام برای ثبت‌نام نکرده‌ها */}
//         {!otpSent && (
//           <p className="text-gray-700 mt-4 text-center">
//             حساب کاربری ندارید؟{" "}
//             <a
//               href="/register"
//               className="text-blue-600 font-semibold hover:underline"
//             >
//               ثبت‌نام کنید
//             </a>
//           </p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default LoginD;
import React from "react";



const LoginD = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 px-4 lg:justify-center">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-6 lg:p-8 border border-gray-200 h">
        <h1 className="text-2xl font-bold text-center text-blue-900 mb-4">
          ورود به حساب کاربری delivery
        </h1>
      
      </div>
    </div>
  );
}
export default LoginD;