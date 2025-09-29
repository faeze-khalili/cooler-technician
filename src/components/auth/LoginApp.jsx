import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

import { sendOtpTech } from "../../services/Api";
import OTPVerify from "./OTPVerify";
import SimpleMathCaptcha from "./SimpleMathCaptcha";

import { Button } from "./Button";
//import { Input } from "./Input";
import { Label } from "./Lable";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./Tabs";
import Input from "./InputComponent";

import logo from "./company-logo.svg";
import repairman from "../../assets/img/repairman.png";

import {
  IoCall,
  IoSend,
  IoTimeOutline,
  IoReload,
  IoFingerPrint,
  IoWarning,
  IoPersonCircle,
} from "react-icons/io5";

const schema = yup.object().shape({
  phone: yup
    .string()
    .matches(/^09\d{9}$/, "❌ شماره موبایل معتبر نیست.")
    .required("شماره موبایل الزامی است."),
  username: yup.string().nullable(),
  password: yup.string().nullable(),
});

export default function LoginApp() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [activeTab, setActiveTab] = useState("mobile");
  const [otpSent, setOtpSent] = useState(false);
  const [timer, setTimer] = useState(0);
  const [captchaReset, setCaptchaReset] = useState(0);
  const [isCaptchaValid, setIsCaptchaValid] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  //  const [biometricAvailable, setBiometricAvailable] = useState(false);
  const [savedPhone, setSavedPhone] = useState(null);

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { phone: "", username: "", password: "" },
  });

  // useEffect(() => {
  //   // load saved phone (for biometric hint)
  //   const sp = localStorage.getItem("savedPhone");
  //   if (sp) setSavedPhone(sp);

  //   // check for native biometric availability (dynamic import + safe)
  //   checkBiometricAvailability();
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, []);

  // const checkBiometricAvailability = async () => {
  //   try {
  //     // only attempt if running native (Capacitor)
  //     if (window?.Capacitor?.isNativePlatform && window.Capacitor.isNativePlatform()) {
  //       // dynamic import to avoid bundling errors in web
  //       const NativeBiometric = await import("@capgo/capacitor-native-biometric");
  //       const res = await NativeBiometric.NativeBiometric.isAvailable();
  //       // res.has or res.isAvailable depending on plugin; handle common cases
  //       const avail = res?.isAvailable ?? res?.has ?? !!res;
  //       setBiometricAvailable(!!avail);
  //     } else {
  //       setBiometricAvailable(false);
  //     }
  //   } catch (err) {
  //     console.debug("biometric check:", err);
  //     setBiometricAvailable(false);
  //   }
  // };

  // const handleBiometricLogin = async () => {
  //   try {
  //     // Try dynamic import
  //     if (window?.Capacitor?.isNativePlatform && window.Capacitor.isNativePlatform()) {
  //       const NativeBiometric = await import("@capgo/capacitor-native-biometric");
  //       const nb = NativeBiometric.NativeBiometric;
  //       const available = await nb.isAvailable();
  //       if (available?.isAvailable || available?.has) {
  //         // verify identity
  //         const result = await nb.verifyIdentity({
  //           reason: "برای ورود، اثر انگشت یا رمز گوشی را وارد کنید",
  //           title: "احراز هویت",
  //         });
  //         // plugin may return success boolean or status
  //         const succeeded = result?.verified ?? result?.success ?? result?.status === "success";
  //         if (succeeded) {
  //           const phone = localStorage.getItem("savedPhone");
  //           if (phone) {
  //             toast.success("✅ ورود با بیومتریک موفق");
  //             // اگر سرورت token/کاربر ذخیره‌سازی لازم داره، اینجا باید سرور را صدا بزنی.
  //             // برای حفظ سازگاری ساده، ما کاربر را وارد می‌کنیم (local).
  //             // Dispatch عمومی به ریداکس (در صورت وجود slice مناسب آن را جایگزین کنید)
  //             const payload = { accessToken: localStorage.getItem("accessToken") || null, user: { phone } };
  //             dispatch({ type: "auth/LOGIN_SUCCESS", payload });
  //             navigate("/dashboard");
  //           } else {
  //             toast.error("⛔️ شماره‌ای برای ورود بیومتریک ذخیره نشده است.");
  //           }
  //         } else {
  //           toast.error("❌ احراز هویت بیومتریک انجام نشد.");
  //         }
  //       } else {
  //         toast.error("⛔️ بیومتریک در این دستگاه پشتیبانی نمی‌شود.");
  //       }
  //     } else {
  //       toast.info("🔎 بیومتریک فقط در دستگاه واقعی/نیتیو کار می‌کند.");
  //     }
  //   } catch (err) {
  //     console.error("Biometric login failed:", err);
  //     toast.error("❌ خطا در احراز هویت بیومتریک");
  //   }
  // };

  // timer effect for resend UI
  useEffect(() => {
    if (timer <= 0) return;
    const t = setInterval(() => {
      setTimer((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(t);
  }, [timer]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const onCaptchaChange = (valid) => {
    setIsCaptchaValid(valid);
  };

  // send OTP
  const handleSendOtp = async (formData) => {
    setError(null);

    if (!isCaptchaValid) {
      toast.error("⛔️ لطفا ابتدا کپچا را تکمیل کنید.");
      setCaptchaReset((p) => p + 1);
      return;
    }

    try {
      setLoading(true);
      const phone = formData.phone;
      const res = await sendOtpTech(phone);
      const result = res?.data ?? {};

      if (result.UserExist === true || result.userExist === true) {
        toast.success("✅ کد یک‌بار مصرف ارسال شد.");
        setOtpSent(true);
        setTimer(120);
        localStorage.setItem("savedPhone", phone);
        setSavedPhone(phone);
      } else {
        toast.error("⛔️ شماره شما در سیستم ثبت نشده است. لطفا ثبت‌نام کنید.");
        setCaptchaReset((p) => p + 1);
        // در صورت نیاز می‌توانید کاربر را به صفحه ثبت‌نام هدایت کنید:
        // navigate("/register");
      }
    } catch (err) {
      console.error("sendOtp error:", err);
      toast.error("❌ خطا در ارسال کد. بعدا امتحان کنید.");
      setError(err?.response?.data?.message || err?.message || "خطای ناشناخته");
      setCaptchaReset((p) => p + 1);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    const phone = getValues("phone");
    if (!phone) return toast.error("شماره موبایل موجود نیست.");
    // reset captcha to require solving again
    setIsCaptchaValid(false);
    setCaptchaReset((p) => p + 1);
    try {
      setLoading(true);
      const res = await sendOtpTech(phone);
      const result = res?.data ?? {};
      if (result.UserExist === true || result.userExist === true) {
        toast.success("✅ کد مجدداً ارسال شد.");
        setTimer(120);
      } else {
        toast.error("⛔️ شماره در سیستم ثبت نشده.");
      }
    } catch (err) {
      console.error("resend error:", err);
      toast.error("❌ خطا در ارسال مجدد کد");
    } finally {
      setLoading(false);
    }
  };

  // OTPVerify component on success -> receives server payload (token/user) or nothing
  const handleLoginSuccess = (authPayload) => {
    // authPayload: { accessToken, user, ... } expected from OTPVerify
    try {
      if (authPayload?.accessToken) {
        // save token & user info in localStorage (you might store in cookies instead depending on backend)
        localStorage.setItem("accessToken", authPayload.accessToken);
      }
      if (authPayload?.user) {
        localStorage.setItem("userInfo", JSON.stringify(authPayload.user));
      }
      // Dispatch a generic redux action — replace with your slice action if exists
      // e.g. dispatch(setCredentials(authPayload)) or dispatch(loginSuccess(authPayload))
      dispatch({
        type: "auth/LOGIN_SUCCESS",
        payload: authPayload ?? { phone: getValues("phone") },
      });

      toast.success("✅ ورود موفق");
      navigate("/dashboard");
    } catch (err) {
      console.error("handleLoginSuccess:", err);
      toast.error("❌ خطا در ورود");
    }
  };

  return (
     <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white relative overflow-hidden">
      {/* decorative backgrounds */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* header */}
      <div className="relative z-10 px-6 pt-12 pb-6">
        <div className="flex items-center justify-between max-w-sm mx-auto">
          <Link to="/login" className="flex items-center">
            <div className="w-10 h-10 bg-white/10 rounded-2xl flex items-center justify-center border border-white/20">
              {/* <IoPersonCircle className="w-5 h-5 text-white" /> */}
            </div>
          </Link>

          <div className="w-10 h-10" />
        </div>
      </div>

      {/* main card */}
      <div className="relative z-10 -mt-6">
        <div className="bg-blue-50 rounded-t-[2.5rem] min-h-[calc(100vh-140px)] text-gray-900 shadow-2xl border-t border-white/20">
          <div className="px-6 pt-8 pb-6 max-w-sm mx-auto">
            {/* profile */}
            <div className="text-center mb-8">
              <div className="relative inline-block mb-4">
                <div className="w-32 h-auto bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl p-1 shadow-lg">
                  <img
                    src={logo}
                    alt="profile"
                    className="w-full h-full object-cover rounded-xl p-2"
                  />
                </div>
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                  <IoPersonCircle className="w-4 h-4 text-white" />
                </div>
              </div>
              <h2 className="text-xl font-bold text-blue-800 mb-1">
                پنل نصاب‌ها
              </h2>
              <p className="text-gray-500 text-sm">وارد حساب کاربری خود شوید</p>
            </div>

            {/* quick biometric */}
            {/* {biometricAvailable && savedPhone && ( */}
            <div className="mb-6">
              <div className="bg-gradient-to-r from-white to-purple-50 rounded-2xl p-4 border border-blue-100/50 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-800">ورود سریع</h3>
                    <p className="text-sm text-gray-600">
                      با اثر انگشت برای {savedPhone}
                    </p>
                  </div>
                  <button
                    //onClick={handleBiometricLogin}
                    className="w-14 h-14 bg-gradient-to-br from-blue-900 to-secondary rounded-2xl flex items-center justify-center shadow-lg"
                    aria-label="biometric-login"
                  >
                    <IoFingerPrint className="w-6 h-6 text-white" />
                  </button>
                </div>
              </div>

              <div className="flex items-center my-6">
                <div className="flex-1 border-t border-gray-200"></div>
                <span className="px-4 text-gray-500 text-sm">یا</span>
                <div className="flex-1 border-t border-gray-200"></div>
              </div>
            </div>
            <div className="flex-1">
              <div className="bg-gradient-to-r from-white to-purple-50 rounded-2xl p-4 border border-blue-100/50 shadow-lg">
                {/* Tabs */}
                <Tabs
                  value={activeTab}
                  onValueChange={setActiveTab}
                  className="w-full flex justify-center"
                >
                  <TabsList className="border-b border-gray-200">
                    <TabsTrigger
                      value="mobile"
                      className="px-4 py-2 -mb-px text-sm font-medium text-gray-500 border-b-2 border-transparent 
               data-[state=active]:border-blue-600 data-[state=active]:text-blue-600"
                    >
                      ورود با شماره
                    </TabsTrigger>

                    <TabsTrigger
                      value="password"
                      className="px-4 py-2 -mb-px text-sm font-medium text-gray-500 border-b-2 border-transparent 
               data-[state=active]:border-blue-600 data-[state=active]:text-blue-600"
                    >
                      ورود با رمز عبور
                    </TabsTrigger>
                  </TabsList>
                  <div className="relative min-h-[350px]">
                    {/* Tab: Mobile */}
                    <TabsContent
                      value="mobile"
                      className="absolute inset-0 transition-opacity duration-300 data-[state=inactive]:opacity-0 data-[state=active]:opacity-100"
                    >
                      {!otpSent ? (
                        <form
                          onSubmit={handleSubmit(handleSendOtp)}
                          className="space-y-6"
                        >
                          <div className="space-y-3">
                            <Label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                              <IoCall className="w-4 h-4 text-blue-600" /> شماره
                              موبایل
                            </Label>
                            <Input
                              type="tel"
                              placeholder="09xxxxxxxxx"
                              {...register("phone")}
                              className="w-full h-14 bg-gray-50 border border-gray-200 rounded-xl px-4"
                            />
                            {errors.phone && (
                              <p className="text-red-500 text-sm">
                                {errors.phone.message}
                              </p>
                            )}
                          </div>

                          <div className="bg-gray-50 rounded-xl p-4 !dir-ltr">
                            <SimpleMathCaptcha
                              onCaptchaChange={onCaptchaChange}
                              reset={captchaReset}
                            />
                          </div>

                          <Button
                            type="submit"
                            disabled={loading}
                            className="w-full h-14 rounded-xl font-semibold text-base  text-white"
                          >
                            {loading ? (
                              <>
                                <IoReload className="animate-spin" /> در حال
                                ارسال...
                              </>
                            ) : (
                              <>
                                <IoSend /> ارسال کد تأیید
                              </>
                            )}
                          </Button>

                          {error && (
                            <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-sm text-red-700 flex gap-2">
                              <IoWarning className="w-5 h-5 text-red-500" />
                              <span>{String(error)}</span>
                            </div>
                          )}
                        </form>
                      ) : (
                        <div className="animate-fadeIn">
                          <OTPVerify
                            phone={getValues("phone")}
                            onSuccess={handleLoginSuccess}
                            externalError={error}
                          />
                          {/* <div className="mt-4 text-center">
                            {timer > 0 ? (
                              <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
                                <IoTimeOutline /> {formatTime(timer)} تا ارسال
                                مجدد
                              </div>
                            ) : (
                              <Button
                                type="button"
                                onClick={handleResend}
                                disabled={loading}
                                className="w-full h-14 rounded-xl font-semibold text-base text-white bg-blue-600 hover:bg-blue-700 flex items-center justify-center gap-2"
                              >
                                {loading ? (
                                  <>
                                    <IoReload className="animate-spin" /> در حال
                                    ارسال...
                                  </>
                                ) : (
                                  <>
                                    <IoSend /> ارسال مجدد کد
                                  </>
                                )}
                              </Button>
                            )}
                          </div> */}
                        </div>
                      )}
                    </TabsContent>

                    {/* Tab: Password */}
                    <TabsContent
                      value="password"
                      className="absolute inset-0 transition-opacity duration-300 data-[state=inactive]:opacity-0 data-[state=active]:opacity-100"
                    >
                      <form className="space-y-6">
                        <div>
                          <Label className="text-sm font-medium text-gray-700">
                            نام کاربری
                          </Label>
                          <Input
                            type="text"
                            placeholder="username"
                            {...register("username")}
                            className="w-full h-12 mt-1"
                          />
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-gray-700">
                            رمز عبور
                          </Label>
                          <Input
                            type="password"
                            placeholder="******"
                            {...register("password")}
                            className="w-full h-12 mt-1"
                          />
                        </div>
                        <Button
                          type="submit"
                          className="w-full h-14 rounded-xl font-semibold text-base  text-white"
                        >
                          ورود
                        </Button>
                      </form>
                    </TabsContent>
                  </div>
                </Tabs>
              </div>
            </div>
            {/* Signup Link */}
            {/* {!otpSent && (
              <div className="mt-6 text-center">
                <p className="text-gray-600 text-sm">
                  حساب کاربری ندارید؟{" "}
                  <Link
                    to="/"
                    className="text-blue-600 font-semibold hover:underline"
                  >
                    ثبت‌نام کنید
                  </Link>
                </p>
              </div>
            )} */}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.35s ease-out;
        }
      `}</style>
    </div>
  );
}
