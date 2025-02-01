

// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Api from "../../services/Api";
// import Container from "../container/Container";
// import repairman from "../../assets/img/repairman.png";

// const Login = () => {
//   const [phone, setPhone] = useState("");
//   const [otp, setOtp] = useState("");
//   const [timer, setTimer] = useState(0);
//   const [loading, setLoading] = useState(false);
//   const [step, setStep] = useState("sendOTP"); // مرحله فعلی: ارسال کد یا تأیید کد


//   const navigate = useNavigate();

//   const handleSendOTP = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       await Api.post("/auth/send-otp", { phone });
//       alert("کد OTP ارسال شد!");
//       setTimer(120); // تایمر ۲ دقیقه‌ای
//       setStep("verifyOTP"); // به مرحله تأیید کد بروید
//     } catch {
//       alert("خطا در ارسال کد");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleVerifyOTP = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       const response = await Api.post("/auth/verify-otp", { phone, otp });
//       if (response.data.success) {
//         alert("ورود موفقیت‌آمیز بود!");
//         navigate("/dashboard"); // به داشبورد هدایت شود
//       } else {
//         alert("کد وارد شده اشتباه است.");
//       }
//     } catch {
//       alert("خطا در تأیید کد");
//     } finally {
//       setLoading(false);
//     }
//   };

//   React.useEffect(() => {
//     if (timer > 0) {
//       const interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
//       return () => clearInterval(interval);
//     }
//   }, [timer]);

//   return (
//     <div className="bg-gray-100 flex items-center justify-center min-h-screen">
//       <Container>
//         <div className="lg:border-complete-200 rounded-medium p-5 lg:p-8 flex flex-col items-center justify-center">
//         <h1 className="text-2xl font-bold text-center mb-6">انتخاب تاریخ تولد</h1>
//           <form
//             onSubmit={step === "sendOTP" ? handleSendOTP : handleVerifyOTP}
//             className="bg-white p-6 rounded shadow-md w-full max-w-md flex flex-col items-center justify-center"
//           >
//             <img
//               src={repairman}
//               alt="Login Image"
//               className="mb-6 w-32 h-32 object-cover rounded-full sm:w-48 sm:h-48 mx-auto"
//             />
//             <h2 className="text-xl font-bold mb-4">ورود همکاران</h2>
//             {step === "sendOTP" ? (
//               <>
//                 <p className="text-gray-600 mb-4">
//                   لطفا شماره تلفن همراه خود را وارد کنید تا کد تایید برای شما ارسال گردد.
//                 </p>
//                 <input
//                   type="text"
//                   placeholder="شماره موبایل"
//                   value={phone}
//                   onChange={(e) => setPhone(e.target.value)}
//                   className="w-full mb-3 p-2 border rounded"
//                   required
//                 />
//                 <button
//                   type="submit"
//                   className="bg-blue-500 text-white w-full py-2 rounded"
//                   disabled={loading || timer > 0}
//                 >
//                   {timer > 0 ? `صبر کنید ${timer} ثانیه` : "ارسال کد"}
//                 </button>
//               </>
//             ) : (
//               <>
//                 <p className="text-gray-600 mb-4">
//                   لطفا کد تایید ارسال شده به شماره {phone} را وارد کنید.
//                 </p>
//                 <input
//                   type="text"
//                   placeholder="کد تایید"
//                   value={otp}
//                   onChange={(e) => setOtp(e.target.value)}
//                   className="w-full mb-3 p-2 border rounded"
//                   required
//                 />
//                 <button
//                   type="submit"
//                   className="bg-blue-500 text-white w-full py-2 rounded"
//                   disabled={loading}
//                 >
//                   تایید کد
//                 </button>
//               </>
//             )}
//             <p className="text-gray-600 mt-4 pt-6">
//               قبلا ثبت نام نکرده‌اید؟{" "}
//               <a
//                 onClick={() => navigate("/register")}
//                 className="text-blue-500 hover:underline cursor-pointer"
//               >
//                 ثبت نام کنید
//               </a>
//             </p>
//             <p className="text-gray-600 mt-4 pt-6">
//               ثبت نام و ورود شما به معنای پذیرش{" "}
//               <a
//                 onClick={() => navigate("/privacy-policy")}
//                 className="text-blue-500 hover:underline cursor-pointer"
//               >
//                 شرایط و قوانین حریم خصوصی
//               </a>{" "}
//               ما میباشد
//             </p>
//           </form>
//         </div>


//       </Container>
//     </div>
//   );
// };

// export default Login;

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Api from "../../services/Api";
import Container from "../container/Container";
import repairman from "../../assets/img/repairman.png";
import Cookie from "js-cookie";

const Login = () => {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(0);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState("sendOTP"); // مرحله فعلی: ارسال کد یا تأیید کد
  const navigate = useNavigate();

  // ارسال OTP به شماره تلفن
  const handleSendOTP = async (e) => {
    e.preventDefault();
    if (timer > 0) return; // جلوگیری از ارسال مجدد در حین تایمر

    setLoading(true);
    try {
      await Api.post("/otpRequests", { phone });
      alert("✅ کد OTP ارسال شد!");
      setTimer(120); // تایمر ۲ دقیقه‌ای
      setStep("verifyOTP"); // به مرحله تأیید کد بروید
    } catch (err) {
      alert("❌ خطا در ارسال کد");
    } finally {
      setLoading(false);
    }
  };

  // تایید کد OTP و ورود به حساب
  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await Api.post("/otpVerify", { phone, otp });
      const { accessToken, refreshToken, user } = response.data;

      if (accessToken && refreshToken) {
        // ذخیره توکن‌ها در کوکی
        Cookie.set("accessToken", accessToken, { expires: 1 });
        Cookie.set("refreshToken", refreshToken, { expires: 7 });

        alert(`✅ ورود موفقیت‌آمیز! خوش آمدید ${user.name}`);
        navigate("/dashboard"); // هدایت به داشبورد
      } else {
        alert("❌ کد وارد شده اشتباه است.");
      }
    } catch (err) {
      alert("❌ خطا در تأیید کد");
    } finally {
      setLoading(false);
    }
  };

  // تایمر برای ارسال مجدد OTP
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  return (
    <div className="bg-gray-100 flex items-center justify-center min-h-screen">
      <Container>
        <div className="lg:border-complete-200 rounded-medium p-5 lg:p-8 flex flex-col items-center justify-center">
          <h1 className="text-2xl font-bold text-center mb-6">ورود همکاران</h1>
          <form
            onSubmit={step === "sendOTP" ? handleSendOTP : handleVerifyOTP}
            className="bg-white p-6 rounded shadow-md w-full max-w-md flex flex-col items-center justify-center"
          >
            <img
              src={repairman}
              alt="Login Image"
              className="mb-6 w-32 h-32 object-cover rounded-full sm:w-48 sm:h-48 mx-auto"
            />
            <h2 className="text-xl font-bold mb-4">ورود همکاران</h2>

            {step === "sendOTP" ? (
              <>
                <p className="text-gray-600 mb-4">
                  لطفا شماره تلفن همراه خود را وارد کنید تا کد تایید برای شما ارسال گردد.
                </p>
                <input
                  type="text"
                  placeholder="شماره موبایل"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full mb-3 p-2 border rounded"
                  required
                />
                <button
                  type="submit"
                  className="bg-blue-500 text-white w-full py-2 rounded"
                  disabled={loading || timer > 0}
                >
                  {timer > 0 ? `صبر کنید ${timer} ثانیه` : "ارسال کد"}
                </button>
              </>
            ) : (
              <>
                <p className="text-gray-600 mb-4">
                  لطفا کد تایید ارسال شده به شماره {phone} را وارد کنید.
                </p>
                <input
                  type="text"
                  placeholder="کد تایید"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full mb-3 p-2 border rounded"
                  required
                />
                <button
                  type="submit"
                  className="bg-blue-500 text-white w-full py-2 rounded"
                  disabled={loading}
                >
                  تایید کد
                </button>
              </>
            )}

            <p className="text-gray-600 mt-4 pt-6">
              قبلا ثبت نام نکرده‌اید؟{" "}
              <a
                onClick={() => navigate("/register")}
                className="text-blue-500 hover:underline cursor-pointer"
              >
                ثبت نام کنید
              </a>
            </p>
            <p className="text-gray-600 mt-4 pt-6">
              ثبت نام و ورود شما به معنای پذیرش{" "}
              <a
                onClick={() => navigate("/privacy-policy")}
                className="text-blue-500 hover:underline cursor-pointer"
              >
                شرایط و قوانین حریم خصوصی
              </a>{" "}
              ما میباشد
            </p>
          </form>
        </div>
      </Container>
    </div>
  );
};

export default Login;
