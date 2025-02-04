import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Api, sendPhoneVerificationCode } from "../../services/Api";
import Container from "../container/Container";
import repairman from "../../assets/img/repairman.png";
import Cookie from "js-cookie";
import { ClipLoader } from "react-spinners";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";

const Login = () => {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [step, setStep] = useState("sendOTP");
  const navigate = useNavigate();

  // ارسال OTP به شماره تلفن
  const handleSendOTP = async (e) => {
    e.preventDefault();
    if (timer > 0) return;

    setLoading(true);
    setError(null);
    try {
      await sendPhoneVerificationCode(phone);
      alert("✅ کد OTP ارسال شد!");
      setTimer(120);
      setStep("verifyOTP");
    } catch (err) {
      setError("❌ خطا در ارسال کد");
    } finally {
      setLoading(false);
    }
  };

  // تایید کد OTP و ورود به حساب
  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const response = await Api.post("/verify-otp", { phone, otp });
      const { accessToken, refreshToken, user } = response.data;

      if (accessToken && refreshToken) {
        Cookie.set("accessToken", accessToken, { expires: 1 });
        Cookie.set("refreshToken", refreshToken, { expires: 7 });

        alert(`✅ ورود موفقیت‌آمیز! خوش آمدید ${user.name}`);
        navigate("/dashboard");
      } else {
        setError("❌ کد وارد شده اشتباه است.");
      }
    } catch (err) {
      setError("❌ خطا در تأیید کد");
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
        <div className="lg:border-gray-200 rounded-lg p-5 lg:p-8 flex flex-col items-center justify-center shadow-lg bg-white max-w-md mx-auto">
          <h1 className="text-2xl font-bold text-center mb-6">ورود به حساب</h1>
          <form onSubmit={step === "sendOTP" ? handleSendOTP : handleVerifyOTP} className="w-full flex flex-col items-center">
            <img src={repairman} alt="Login" className="mb-6 w-32 h-32 object-cover rounded-full sm:w-48 sm:h-48 mx-auto" />
            <h2 className="text-xl font-bold mb-4">ورود همکاران</h2>

            {step === "sendOTP" ? (
              <>
                <p className="text-gray-600 mb-4 text-center">لطفا شماره تلفن همراه خود را وارد کنید تا کد تایید برای شما ارسال گردد.</p>
                <input
                  type="tel"
                  placeholder="شماره موبایل"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full mb-3 p-3 border rounded focus:border-blue-500"
                  required
                />
                <button type="submit" className="bg-blue-500 text-white w-full py-2 rounded hover:bg-blue-600 transition" disabled={loading || timer > 0}>
                  {timer > 0 ? `صبر کنید ${timer} ثانیه` : loading ? <ClipLoader size={20} color="#fff" /> : "ارسال کد"}
                </button>
              </>
            ) : (
              <>
                <p className="text-gray-600 mb-4 text-center">لطفا کد تایید ارسال شده به شماره {phone} را وارد کنید.</p>
                <input
                  type="text"
                  placeholder="کد تایید"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full mb-3 p-3 border rounded focus:border-blue-500"
                  required
                />
                <button type="submit" className="bg-blue-500 text-white w-full py-2 rounded hover:bg-blue-600 transition" disabled={loading}>
                  {loading ? <ClipLoader size={20} color="#fff" /> : "تایید کد"}
                </button>

                {/* دکمه ارسال مجدد OTP */}
                {timer <= 0 && (
                  <button onClick={() => setStep("sendOTP")} className="text-blue-500 underline text-sm text-center block mt-4">
                    ارسال مجدد OTP
                  </button>
                )}
              </>
            )}

            {error && <p className="text-red-500 mt-4 text-center">{error}</p>}

            <p className="text-gray-600 mt-6">
              قبلا ثبت نام نکرده‌اید؟{" "}
              <span onClick={() => navigate("/register")} className="text-blue-500 hover:underline cursor-pointer">
                ثبت نام کنید
              </span>
            </p>
            <p className="text-gray-600 mt-4">
              ورود شما به معنای پذیرش{" "}
              <span onClick={() => navigate("/privacy-policy")} className="text-blue-500 hover:underline cursor-pointer">
                شرایط و قوانین حریم خصوصی
              </span>{" "}
              است.
            </p>
          </form>
        </div>
      </Container>
    </div>
  );
};

export default Login;
