import React, { useState, useContext, useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Navigate, useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import OTPVerify from "./OTPVerify";
import Container from "../container/Container";
import repairman from "../../assets/img/repairman.png";
import InputComponent from "../registerStep/InputComponent";
import Button from "../button/ButtonCom";
import { sendOtpTech } from "../../services/Api";
import Api, { API_BASE_URL } from "../../services/Api";
import { toast } from "react-toastify";
import RulesModal from "../../pages/rules/RulesModal";
import logo from "../customer/company-logo.svg";
import SimpleMathCaptcha from "./SimpleMathCaptcha";

const schema = yup.object().shape({
  phone: yup
    .string()
    .matches(/^09\d{9}$/, "❌ شماره موبایل معتبر نیست.")
    .required("شماره موبایل الزامی است."),
});

const Login = () => {
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [timer, setTimer] = useState(180);
  const [isButtonDisabled, setIsButtonDisabled] = useState(false);
  const navigate = useNavigate();
  const [showRules, setShowRules] = useState(false);
  const [isCaptchaValid, setIsCaptchaValid] = useState(false);
  const [captchaReset, setCaptchaReset] = useState(0);
  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    if (isButtonDisabled && timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            setIsButtonDisabled(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isButtonDisabled, timer]);

  const handleCaptchaChange = (isValid) => {
    setIsCaptchaValid(isValid);
  };

  const checkAndSendOtp = async (data) => {
    if (!isCaptchaValid) {
      toast.error("⛔️ لطفا ابتدا کپچا را تکمیل کنید.");
      setCaptchaReset((prev) => prev + 1);
      return;
    }
    setLoading(true);
    setError(null);
    setIsButtonDisabled(true);
    setTimer(180);
    setOtpSent(true);

    try {
      const response = await sendOtpTech(data.phone);
      const result = response.data;

      // اگر کاربر وجود داشته باشد، کد ارسال می‌شود
      if (result.UserExist === true) {
        toast.success("✅ کد تأیید به شماره شما ارسال شد.");
      } else {
        toast.error("⛔️ شماره شما ثبت نشده است. لطفا ثبت‌نام کنید.");
        setCaptchaReset((prev) => prev + 1);
        setTimeout(() => {
          navigate("/");
        }, 3000);
      }
    } catch (err) {
      console.error(
        "❌ خطا در ارسال درخواست:",
        err.response?.data || err.message
      );
      setError(
        err.response?.data?.Message || "❌ مشکلی در ارتباط با سرور پیش آمد."
      );
      setIsButtonDisabled(false);
      setCaptchaReset((prev) => prev + 1);
    } finally {
      setLoading(false);
    }
  };

  const handleSuccess = () => {
    setError(null);
    navigate("/dashboard");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 px-4 lg:justify-center">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-6 lg:p-8 border border-gray-200 h">
        <div className="flex justify-between items-center mb-4">
          <img src={logo} alt="logo" className="w-20 h-auto" loading="lazy" />
          <h2 className="text-lg font-bold text-blue-900 mb-4">
            ورود به حساب کاربری نصابان
          </h2>
        </div>
        <Link to="/" aria-label="خانه">
          <img
            src={repairman}
            alt="Login"
            className="mb-6 w-32 h-32 object-cover rounded-full sm:w-24 mx-auto"
            loading="lazy"
          />
        </Link>

        {/* <h3 className="text-xl font-bold mb-4 text-gray-700 text-center">
          ورود سرویس کاران
        </h3> */}
        {!otpSent ? (
          <form
            onSubmit={handleSubmit(checkAndSendOtp)}
            className="w-full flex flex-col"
          >
            {/* فیلد شماره موبایل */}
            <InputComponent
              type="tel"
              placeholder="شماره موبایل"
              label=" تلفن همراه"
              {...register("phone")}
              className="w-full border border-gray-300 rounded py-2 px-3 focus:border-blue-500"
            />
            <div className="min-h-[28px] text-center transition-all duration-300">
              {errors.phone && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.phone.message}
                </p>
              )}
            </div>
            <SimpleMathCaptcha
              onCaptchaChange={handleCaptchaChange}
              reset={captchaReset}
            />

            {/* دکمه ارسال OTP */}
            <Button
              type="submit"
              disabled={isButtonDisabled}
              className="w-full mt-4"
            >
              {loading
                ? "در حال ارسال..."
                : isButtonDisabled
                ? `ارسال مجدد (${timer})`
                : "ارسال کد تأیید"}
            </Button>

            {error && <p className="mt-4 text-center text-red-500">{error}</p>}
          </form>
        ) : (
          <OTPVerify
            phone={getValues("phone")}
            onSuccess={handleSuccess}
            externalError={error}
          />
        )}

        {/* پیام برای ثبت‌نام نکرده‌ها */}
        {!otpSent && (
          <p className="text-gray-700 mt-4 text-center">
            حساب کاربری ندارید؟{" "}
            <a
              href="/register"
              className="text-blue-600 font-semibold hover:underline"
            >
              ثبت‌نام کنید
            </a>
          </p>
        )}
      </div>
    </div>
  );
};

export default Login;
