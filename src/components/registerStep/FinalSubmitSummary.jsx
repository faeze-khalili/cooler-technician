// import React, { useState, useEffect } from "react";
// import { sendOtpTech } from "../../services/Api"; // تابع ارسال کد
// import { useFormContext } from "../../context/FormContext";
// import Button from "../button/ButtonCom";
// import { FaArrowRight, FaArrowLeft } from "react-icons/fa";

// const FinalSubmitSummary = ({ onNext, onPrevious }) => {
//   const { formData = {}, updateFormData } = useFormContext();
//   const [accepted, setAccepted] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [message, setMessage] = useState(null);
//   const [resendCooldown, setResendCooldown] = useState(30); // شمارش معکوس برای ارسال مجدد
//   const [canResend, setCanResend] = useState(false); // وضعیت ارسال مجدد

//   // ✅ نمایش اطلاعات فرم در کنسول برای بررسی
//   useEffect(() => {
//     console.log("📌 اطلاعات ذخیره شده در فرم کانتکست:", formData);
//   }, [formData]);

//   // ✅ شمارش معکوس برای ارسال مجدد کد
//   useEffect(() => {
//     if (resendCooldown > 0) {
//       const timer = setTimeout(() => setResendCooldown(resendCooldown - 1), 1000);
//       return () => clearTimeout(timer);
//     } else {
//       setCanResend(true); // وقتی شمارش معکوس به ۰ برسد، دکمه ارسال مجدد فعال شود
//     }
//   }, [resendCooldown]);

//   // ✅ ارسال کد تایید و مدیریت پاسخ API
//   const handleSendOtp = async () => {
//     if (!accepted) {
//       setError("برای ارسال کد، قوانین و مقررات را باید بپذیرید.");
//       return;
//     }
//     setLoading(true);
//     setError(null);
//     setMessage(null);

//     try {
//       console.log("در حال ارسال OTP به:", formData.phone);
//       const response = await sendOtpTech(formData.phone);
//       console.log("✅ OTP response:", response.data);

//       // ✅ نمایش پیام بازگشتی از API
//       setMessage(response.data.Message);

//       // 🔥 بررسی وضعیت `UserExist`
//       if (!response.data.UserExist) {
//         // ✅ اگر `UserExist: false` بود، برو به مرحله بعد
//         updateFormData("otpSent", true);
//         onNext();
//       } else {
//         // ❌ اگر `UserExist: true` باشد، پیام خطا نمایش داده شود
//         setError("❌ این شماره قبلاً ثبت‌نام کرده است.");
//       }

//     } catch (err) {
//       console.error("🚨 خطا در ارسال OTP:", err.response?.data || err.message);
//       setError("❌ خطا در ارسال کد اعتبارسنجی.");
//     }

//     setLoading(false);
//   };

//   // ✅ ارسال مجدد کد (بعد از شمارش معکوس)
//   const handleResendOtp = async () => {
//     setResendCooldown(30);
//     setCanResend(false);
//     await handleSendOtp();
//   };

//   return (
//     <div className="p-4 bg-white max-w-lg mx-auto shadow-md flex flex-col h-screen">
//             <div className="flex-grow overflow-y-auto">

//       <table className="w-full border-collapse border border-gray-300">
//         <tbody>
//           <tr>
//             <td className="border px-3 py-2 font-semibold">نام</td>
//             <td className="border px-3 py-2">{formData.fullName}</td>
//           </tr>
//           <tr>
//             <td className="border px-3 py-2 font-semibold">شماره تماس</td>
//             <td className="border px-3 py-2">{formData.phone}</td>
//           </tr>
//           <tr>
//             <td className="border px-3 py-2 font-semibold">مناطق کاری</td>
//             <td className="border px-3 py-2">
//               {formData.ServiceAreaIds && formData.ServiceAreaIds.length > 0
//                 ? formData.ServiceAreaIds.join(", ")
//                 : "انتخاب نشده"}
//             </td>
//           </tr>
//           <tr>
//             <td className="border px-3 py-2 font-semibold">آدرس</td>
//             <td className="border px-3 py-2">{formData.address}</td>
//           </tr>
//         </tbody>
//       </table>

//       <div className="mt-6">
//         <label className="flex items-center">
//           <input
//             type="checkbox"
//             checked={accepted}
//             onChange={(e) => setAccepted(e.target.checked)}
//             className="mr-2"
//           />
//           <span>من قوانین و مقررات را می‌پذیرم</span>
//         </label>
//       </div>

//       {/* نمایش پیام موفقیت یا خطا */}
//       {message && <p className="text-green-500 mt-2">{message}</p>}
//       {error && <p className="text-red-500 mt-2">{error}</p>}

//       <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-lg p-4 bg-white flex flex-col gap-3">
//       {/* <Button className="rounded w-[45%]" onClick={onPrevious}>
//           <FaArrowRight />
//           مرحله قبل
//         </Button> */}
//       {/* دکمه ارسال کد */}
//         <Button
//           className="rounded w-full"
//           onClick={handleSendOtp}
//           disabled={loading}
//         >
//           {loading ? "در حال ارسال..." : "ارسال کد"}
//           <FaArrowLeft />
//         </Button>

//         {/* <Button
//           className={`text-sm ${
//             canResend ? "text-blue-500 hover:underline" : "text-gray-400"
//           }`}
//           onClick={handleResendOtp}
//           disabled={!canResend}
//         >
//           {canResend ? "ارسال مجدد کد" : `ارسال مجدد کد در ${resendCooldown} ثانیه`}
//         </Button> */}

//         {/* دکمه مرحله قبل */}
        
//       </div>
//     </div>
//     </div>
//   );
// };

// export default FinalSubmitSummary;
import React, { useState, useEffect } from "react";
import { sendOtpTech } from "../../services/Api";
import { useFormContext } from "../../context/FormContext";
import Button from "../button/ButtonCom";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
import { Dialog } from "@headlessui/react"; 

const FinalSubmitSummary = ({ onNext, onPrevious }) => {
  const { formData = {}, updateFormData } = useFormContext();
  const [accepted, setAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const [resendCooldown, setResendCooldown] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false); // ✅ وضعیت پاپ‌آپ

  useEffect(() => {
    console.log("📌 اطلاعات ذخیره شده در فرم کانتکست:", formData);
  }, [formData]);

  useEffect(() => {
    if (resendCooldown > 0) {
      const timer = setTimeout(() => setResendCooldown(resendCooldown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [resendCooldown]);

  const handleSendOtp = async () => {
    if (!accepted) {
      setError("❗ لطفاً قوانین و مقررات را بپذیرید.");
      return;
    }
    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      console.log("📲 در حال ارسال OTP به:", formData.phone);
      const response = await sendOtpTech(formData.phone);
      console.log("✅ OTP response:", response.data);
      setMessage(response.data.Message);
      if (response?.Message || response?.data?.Message) {
        alert(
          "📢 پیام از سرور: " + (response.Message || response.data.Message)
        );
      }

      if (!response.data.UserExist) {
        updateFormData("otpSent", true);
        onNext();
      } else {
        setError("❌ این شماره قبلاً ثبت‌نام کرده است.");
      }
    } catch (err) {
      console.error("🚨 خطا در ارسال OTP:", err.response?.data || err.message);
      setError("❌ خطا در ارسال کد اعتبارسنجی.");
    }
    setLoading(false);
  };

  const handleResendOtp = async () => {
    setResendCooldown(30);
    setCanResend(false);
    await handleSendOtp();
  };

  return (
    <div className="p-4 bg-white max-w-lg mx-auto shadow-md flex flex-col h-screen">
      <div className="flex-grow overflow-y-auto">
        <h3 className="text-center text-lg font-bold mb-4">خلاصه اطلاعات</h3>

        <table className="w-full border border-gray-200 rounded-lg">
          <tbody>
            <tr>
              <td className="border px-4 py-2 font-semibold">نام</td>
              <td className="border px-4 py-2">{formData.fullName}</td>
            </tr>
            <tr>
              <td className="border px-4 py-2 font-semibold">شماره تماس</td>
              <td className="border px-4 py-2">{formData.phone}</td>
            </tr>
            <tr>
              <td className="border px-4 py-2 font-semibold">مناطق کاری</td>
              <td className="border px-4 py-2">
                {formData.ServiceAreaIds && formData.ServiceAreaIds.length > 0
                  ? formData.ServiceAreaIds.join(", ")
                  : "انتخاب نشده"}
              </td>
            </tr>
            <tr>
              <td className="border px-4 py-2 font-semibold">آدرس</td>
              <td className="border px-4 py-2">{formData.address}</td>
            </tr>
          </tbody>
        </table>

        {message && <p className="text-green-500 mt-2">{message}</p>}
        {error && <p className="text-red-500 mt-2">{error}</p>}

        <div className="mt-4">
          <label className="flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
              className="mr-2"
            />
            <span onClick={() => setIsModalOpen(true)} className="text-blue-600 hover:underline">
              من قوانین و مقررات را می‌پذیرم
            </span>
          </label>
        </div>

        <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="fixed inset-0 flex items-center justify-center">
          <div className="bg-white rounded-lg shadow-lg p-6 max-w-md">
            <h4 className="text-xl font-semibold mb-2">قوانین و مقررات</h4>
            <p>قوانین و مقررات مربوط به ثبت نام تکنسین ها</p>
            <button className="mt-4 bg-blue-500 text-white py-1 px-3 rounded" onClick={() => setIsModalOpen(false)}>
              پذیرش
            </button>
          </div>
        </Dialog>
      </div>

      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-lg p-4 bg-white flex flex-col gap-3">
        <Button className="rounded w-full" onClick={handleSendOtp} disabled={loading}>
          {loading ? "در حال ارسال..." : "ارسال کد"}
          <FaArrowLeft />
        </Button>
        <a
          onClick={onPrevious}
          role="button"
          className="rounded w-full text-gray-500 flex items-center justify-center gap-2 transition-all cursor-pointer text-sm"
        >
          <FaArrowRight />
          مرحله قبل
        </a>
      </div>
    </div>
  );
};

export default FinalSubmitSummary;
