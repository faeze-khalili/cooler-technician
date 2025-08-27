import React, { useState, useEffect } from "react";
import {
  FaEye,
  FaEyeSlash,
  FaEnvelope,
  FaLock,
  FaArrowRight,
  FaMotorcycle,
  FaShieldAlt,
  FaFingerprint,
  FaSms,
  FaUser,
  FaChevronRight,
  FaArrowLeft,
  FaTools,
  FaCog,
  FaPhone,
  FaHeadset,
  FaInfoCircle,
  FaHome,
  FaMapMarkerAlt,
  FaUserCog,
  FaClock,
  FaBolt,
} from "react-icons/fa";
import English from "../../assets/img/banner10.png";

export default function LoginApp() {
  const [currentScreen, setCurrentScreen] = useState("main");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [biometricAvailable, setBiometricAvailable] = useState(true);
  const [otpTimer, setOtpTimer] = useState(30);

  useEffect(() => {
    setBiometricAvailable(Math.random() > 0.3);
  }, []);

  useEffect(() => {
    let interval;
    if (currentScreen === "otp" && otpTimer > 0) {
      interval = setInterval(() => {
        setOtpTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [currentScreen, otpTimer]);

  const handlePasswordLogin = async () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      alert("ورود موفقیت‌آمیز! خوش آمدید نصاب عزیز");
    }, 2000);
  };

  const handleOtpVerify = () => {
    if (otp.join("").length === 6) {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        alert("تایید OTP موفقیت‌آمیز!");
      }, 1500);
    }
  };

  const handleBiometricAuth = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      if (Math.random() > 0.2) {
        alert("ورود با اثر انگشت موفقیت‌آمیز!");
      } else {
        alert("اثر انگشت تشخیص داده نشد. دوباره تلاش کنید.");
      }
    }, 1500);
  };

  const sendOTP = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setCurrentScreen("otp");
      setOtpTimer(30);
    }, 1000);
  };

  const handleOtpChange = (index, value) => {
    if (value.length <= 1) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value && index < 5) {
        const nextInput = document.getElementById(`otp-${index + 1}`);
        nextInput?.focus();
      }
    }
  };

  const BackButton = ({ onClick }) => (
    <button
      onClick={onClick}
      className="absolute top-6 right-6 p-3 rounded-full bg-white/20 backdrop-blur text-white hover:bg-white/30 transition-all shadow-lg z-10"
    >
      <FaArrowLeft className="w-5 h-5" />
    </button>
  );

  // Main Login Options Screen
  const MainScreen = () => (
    <div className="w-full max-w-md relative">
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
        {/* Header with Logo Space */}
        <div className="flex flex-row items-center justify-between bg-gradient-to-br from-slate-900 via-blue-900 to-secondary p-4 text-center border-b border-white/10">
          {/* Logo Placeholder */}
          <div className="w-24 h-24 backd mb-4 flex items-center justify-center">
            <img src={English} alt="logo" className="w-24 h-24" />
          </div>
          <div className="text-left">
            <h1 className="text-2xl font-bold text-white mb-1">
              نصاب موتورکولر
            </h1>
            <p className="text-orange-200 text-sm font-medium">
              سیستم مدیریت نصب
            </p>
          </div>
        </div>

        <div className="p-8">
          <h2 className="text-xl font-semibold text-white mb-2 text-center">
            روش ورود خود را انتخاب کنید
          </h2>
          <p className="text-white/60 text-sm text-center mb-6">
            برای دسترسی به پنل کاری
          </p>

          {/* Login Options */}
          <div className="space-y-4">
            {/* Biometric Login */}
            {biometricAvailable && (
              <button
                onClick={() => setCurrentScreen("biometric")}
                className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-green-600/30 to-emerald-600/30 backdrop-blur rounded-2xl border border-green-500/30 text-white hover:from-green-600/40 hover:to-emerald-600/40 transition-all duration-300 group shadow-lg"
              >
                <div className="flex items-center">
                  <div className="w-14 h-14 bg-green-500/30 rounded-xl flex items-center justify-center ml-3 border border-green-400/30">
                    <FaFingerprint className="w-7 h-7 text-green-300" />
                  </div>
                  <div className="text-right">
                    <h3 className="font-semibold text-lg">ورود سریع</h3>
                    <p className="text-sm text-green-200">با اثر انگشت</p>
                    <div className="flex items-center mt-1">
                      <FaBolt className="w-3 h-3 text-yellow-400 ml-1" />
                      <span className="text-xs text-green-300">فوری و امن</span>
                    </div>
                  </div>
                </div>
                <FaChevronRight className="w-5 h-5 text-green-300 group-hover:translate-x-1 transition-transform" />
              </button>
            )}

            {/* Password Login */}
            <button
              onClick={() => setCurrentScreen("password")}
              className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-blue-600/30 to-indigo-600/30 backdrop-blur rounded-2xl border border-blue-500/30 text-white hover:from-blue-600/40 hover:to-indigo-600/40 transition-all duration-300 group shadow-lg"
            >
              <div className="flex items-center">
                <div className="w-14 h-14 bg-blue-500/30 rounded-xl flex items-center justify-center ml-3 border border-blue-400/30">
                  <FaLock className="w-6 h-6 text-blue-300" />
                </div>
                <div className="text-right">
                  <h3 className="font-semibold text-lg">ورود کلاسیک</h3>
                  <p className="text-sm text-blue-200">نام کاربری و رمز</p>
                  <div className="flex items-center mt-1">
                    <FaShieldAlt className="w-3 h-3 text-blue-400 ml-1" />
                    <span className="text-xs text-blue-300">امنیت بالا</span>
                  </div>
                </div>
              </div>
              <FaChevronRight className="w-5 h-5 text-blue-300 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* OTP Login */}
            <button
              onClick={sendOTP}
              disabled={isLoading}
              className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-purple-600/30 to-pink-600/30 backdrop-blur rounded-2xl border border-purple-500/30 text-white hover:from-purple-600/40 hover:to-pink-600/40 transition-all duration-300 group disabled:opacity-50 shadow-lg"
            >
              <div className="flex items-center">
                <div className="w-14 h-14 bg-purple-500/30 rounded-xl flex items-center justify-center ml-3 border border-purple-400/30">
                  {isLoading ? (
                    <div className="w-6 h-6 border-2 border-purple-300/30 border-t-purple-300 rounded-full animate-spin"></div>
                  ) : (
                    <FaSms className="w-6 h-6 text-purple-300" />
                  )}
                </div>
                <div className="text-right">
                  <h3 className="font-semibold text-lg">کد یکبار مصرف</h3>
                  <p className="text-sm text-purple-200">
                    {isLoading ? "در حال ارسال کد..." : "دریافت از طریق پیامک"}
                  </p>
                  <div className="flex items-center mt-1">
                    <FaClock className="w-3 h-3 text-purple-400 ml-1" />
                    <span className="text-xs text-purple-300">
                      بدون نیاز به رمز
                    </span>
                  </div>
                </div>
              </div>
              {!isLoading && (
                <FaChevronRight className="w-5 h-5 text-purple-300 group-hover:translate-x-1 transition-transform" />
              )}
            </button>
          </div>

          {/* Quick Actions */}
          <div className="mt-8 pt-6 border-t border-white/20">
            <h3 className="text-white font-medium mb-4 text-center">
              دسترسی سریع
            </h3>
            <div className="grid grid-cols-3 gap-4">
              <button className="flex flex-col items-center p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-all">
                <FaHome className="w-5 h-5 text-blue-300 mb-2" />
                <span className="text-xs text-white/70">داشبرد</span>
              </button>
              <button className="flex flex-col items-center p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-all">
                <FaTools className="w-5 h-5 text-orange-300 mb-2" />
                <span className="text-xs text-white/70">ابزارها</span>
              </button>
              <button className="flex flex-col items-center p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-all">
                <FaHeadset className="w-5 h-5 text-green-300 mb-2" />
                <span className="text-xs text-white/70">پشتیبانی</span>
              </button>
            </div>
          </div>

          {/* Footer Links */}
          <div className="mt-6 pt-4 border-t border-white/10">
            <div className="flex justify-between items-center text-xs">
              <button className="flex items-center text-white/60 hover:text-white/80 transition-colors">
                <FaPhone className="w-3 h-3 ml-1" />
                <span>تماس: ۰۲۱-۱۲۳۴۵</span>
              </button>
              <button className="flex items-center text-white/60 hover:text-white/80 transition-colors">
                <FaInfoCircle className="w-3 h-3 ml-1" />
                <span>راهنمای استفاده</span>
              </button>
            </div>
          </div>
        </div>

        {/* Security Badge */}
        <div className="bg-gradient-to-r from-green-600/20 to-blue-600/20 p-4 border-t border-white/10">
          <div className="flex items-center justify-center text-white/70 text-xs">
            <FaShieldAlt className="w-4 h-4 ml-2 text-green-400" />
            <span>محافظت شده با رمزنگاری SSL و تایید دو مرحله‌ای</span>
          </div>
        </div>
      </div>
    </div>
  );

  // Password Login Screen
  const PasswordScreen = () => (
    <div className="w-full max-w-md relative">
      <BackButton onClick={() => setCurrentScreen("main")} />
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600/30 to-indigo-600/30 p-6 text-center border-b border-white/10">
          <div className="w-16 h-16 bg-blue-500/40 rounded-2xl mx-auto mb-3 flex items-center justify-center border border-blue-400/30">
            <FaLock className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-xl font-bold text-white mb-1">ورود به سیستم</h2>
          <p className="text-blue-200 text-sm">
            اطلاعات کاربری خود را وارد کنید
          </p>
        </div>

        <div className="p-8">
          <div className="space-y-6">
            {/* Username Input */}
            <div className="relative">
              <label className="block text-white/80 text-sm font-medium mb-2">
                نام کاربری
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <FaUser className="h-5 w-5 text-white/50" />
                </div>
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pr-10 pl-4 py-4 border-0 rounded-2xl bg-white/20 backdrop-blur text-white placeholder-white/60 focus:ring-2 focus:ring-blue-500 focus:bg-white/30 transition-all duration-300 shadow-inner"
                  placeholder="نام کاربری یا کد نصاب"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="relative">
              <label className="block text-white/80 text-sm font-medium mb-2">
                رمز عبور
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <FaLock className="h-5 w-5 text-white/50" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pr-10 pl-12 py-4 border-0 rounded-2xl bg-white/20 backdrop-blur text-white placeholder-white/60 focus:ring-2 focus:ring-blue-500 focus:bg-white/30 transition-all duration-300 shadow-inner"
                  placeholder="رمز عبور"
                />
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 left-0 pl-3 flex items-center"
                >
                  {showPassword ? (
                    <FaEyeSlash className="h-5 w-5 text-white/50 hover:text-white transition-colors" />
                  ) : (
                    <FaEye className="h-5 w-5 text-white/50 hover:text-white transition-colors" />
                  )}
                </button>
              </div>
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="rounded border-white/30 text-blue-600 focus:ring-blue-500 bg-white/20 backdrop-blur"
                />
                <span className="mr-2 text-sm text-white/80">
                  مرا به خاطر بسپار
                </span>
              </label>
              <button className="text-sm text-blue-300 hover:text-blue-200 transition-colors font-medium">
                فراموشی رمز عبور؟
              </button>
            </div>

            {/* Login Button */}
            <button
              onClick={handlePasswordLogin}
              disabled={isLoading || !email || !password}
              className="w-full flex justify-center items-center py-4 px-4 border border-transparent text-lg font-medium rounded-2xl text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg hover:shadow-xl"
            >
              {isLoading ? (
                <div className="flex items-center">
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin ml-2"></div>
                  در حال ورود...
                </div>
              ) : (
                <div className="flex items-center">
                  <span>ورود به پنل</span>
                  <FaArrowRight className="mr-2 h-5 w-5" />
                </div>
              )}
            </button>
          </div>

          {/* Alternative Login */}
          <div className="mt-8 pt-6 border-t border-white/20 text-center">
            <p className="text-white/60 text-sm mb-4">یا ورود با سایر روش‌ها</p>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setCurrentScreen("biometric")}
                className="flex items-center justify-center p-3 bg-green-600/20 rounded-xl text-green-300 hover:bg-green-600/30 transition-all"
              >
                <FaFingerprint className="w-5 h-5 ml-2" />
                <span className="text-sm">اثر انگشت</span>
              </button>
              <button
                onClick={sendOTP}
                className="flex items-center justify-center p-3 bg-purple-600/20 rounded-xl text-purple-300 hover:bg-purple-600/30 transition-all"
              >
                <FaSms className="w-5 h-5 ml-2" />
                <span className="text-sm">کد یکبار</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // OTP Verification Screen
  const OtpScreen = () => (
    <div className="w-full max-w-md relative">
      <BackButton onClick={() => setCurrentScreen("main")} />
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600/30 to-pink-600/30 p-6 text-center border-b border-white/10">
          <div className="w-16 h-16 bg-purple-500/40 rounded-2xl mx-auto mb-3 flex items-center justify-center border border-purple-400/30">
            <FaSms className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-xl font-bold text-white mb-1">تایید کد امنیتی</h2>
          <p className="text-purple-200 text-sm">
            کد 6 رقمی ارسال شده را وارد کنید
          </p>
        </div>

        <div className="p-8">
          <div className="text-center mb-6">
            <p className="text-white/70 text-sm mb-1">
              کد به شماره زیر ارسال شد:
            </p>
            <p className="text-purple-300 font-medium">۰۹۱۲-***-**۸۹</p>
          </div>

          <div className="space-y-6">
            {/* OTP Input */}
            <div>
              <label className="block text-white/80 text-sm font-medium mb-3 text-center">
                کد تایید
              </label>
              <div className="flex justify-center space-x-3 rtl:space-x-reverse">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    id={`otp-${index}`}
                    type="text"
                    maxLength="1"
                    value={digit}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    className="w-14 h-14 text-center text-xl font-bold bg-white/20 backdrop-blur border border-white/30 rounded-xl text-white focus:ring-2 focus:ring-purple-500 focus:bg-white/30 transition-all shadow-inner"
                  />
                ))}
              </div>
            </div>

            {/* Verify Button */}
            <button
              onClick={handleOtpVerify}
              disabled={isLoading || otp.join("").length < 6}
              className="w-full flex justify-center items-center py-4 px-4 border border-transparent text-lg font-medium rounded-2xl text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg hover:shadow-xl"
            >
              {isLoading ? (
                <div className="flex items-center">
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin ml-2"></div>
                  در حال تایید...
                </div>
              ) : (
                <div className="flex items-center">
                  <span>تایید و ورود</span>
                  <FaArrowRight className="mr-2 h-5 w-5" />
                </div>
              )}
            </button>

            {/* Resend */}
            <div className="text-center">
              <button
                onClick={() => {
                  sendOTP();
                  setOtp(["", "", "", "", "", ""]);
                }}
                disabled={otpTimer > 0}
                className="text-purple-300 hover:text-purple-200 text-sm transition-colors font-medium disabled:opacity-50"
              >
                {otpTimer > 0 ? `ارسال مجدد (${otpTimer}s)` : "ارسال مجدد کد"}
              </button>
            </div>
          </div>

          {/* Help */}
          <div className="mt-8 pt-6 border-t border-white/20 text-center">
            <p className="text-white/60 text-xs mb-2">کد را دریافت نکردید؟</p>
            <div className="flex justify-center space-x-4 rtl:space-x-reverse">
              <button className="text-xs text-purple-300 hover:text-purple-200 transition-colors">
                بررسی پیام‌های حذفی
              </button>
              <button className="text-xs text-purple-300 hover:text-purple-200 transition-colors">
                تماس با پشتیبانی
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Biometric Authentication Screen
  const BiometricScreen = () => (
    <div className="w-full max-w-md relative">
      <BackButton onClick={() => setCurrentScreen("main")} />
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600/30 to-emerald-600/30 p-6 text-center border-b border-white/10">
          <div className="w-20 h-20 bg-green-500/40 rounded-full mx-auto mb-4 flex items-center justify-center border border-green-400/30 animate-pulse">
            <FaFingerprint className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-xl font-bold text-white mb-1">
            تایید هویت بیومتریک
          </h2>
          <p className="text-green-200 text-sm">
            انگشت خود را روی سنسور قرار دهید
          </p>
        </div>

        <div className="p-8">
          <div className="text-center mb-8">
            <div className="inline-block p-6 bg-green-500/20 rounded-full mb-4 border-2 border-dashed border-green-400/50">
              <FaFingerprint className="w-16 h-16 text-green-300 animate-pulse" />
            </div>
            <p className="text-white/70 text-sm">
              لطفاً انگشت خود را روی حسگر نگه دارید
            </p>
          </div>

          <div className="space-y-6">
            {/* Biometric Button */}
            <button
              onClick={handleBiometricAuth}
              disabled={isLoading}
              className="w-full flex justify-center items-center py-6 px-4 border-2 border-dashed border-green-400/50 text-lg font-medium rounded-2xl text-white bg-green-500/10 hover:bg-green-500/20 focus:outline-none transition-all duration-300 disabled:opacity-50 shadow-lg"
            >
              {isLoading ? (
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 border-2 border-green-300/30 border-t-green-300 rounded-full animate-spin mb-2"></div>
                  <span>در حال تایید هویت...</span>
                  <span className="text-sm text-green-300 mt-1">
                    لطفاً انگشت را حرکت ندهید
                  </span>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <FaFingerprint className="w-8 h-8 mb-2" />
                  <span>لمس برای تایید</span>
                  <span className="text-sm text-green-300 mt-1">
                    یک لمس کافی است
                  </span>
                </div>
              )}
            </button>

            {/* Alternative Methods */}
            <div className="text-center">
              <p className="text-white/60 text-sm mb-4">
                یا استفاده از روش‌های دیگر
              </p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setCurrentScreen("password")}
                  className="flex items-center justify-center p-3 bg-blue-600/20 rounded-xl text-blue-300 hover:bg-blue-600/30 transition-all"
                >
                  <FaLock className="w-4 h-4 ml-2" />
                  <span className="text-sm">رمز عبور</span>
                </button>
                <button
                  onClick={sendOTP}
                  className="flex items-center justify-center p-3 bg-purple-600/20 rounded-xl text-purple-300 hover:bg-purple-600/30 transition-all"
                >
                  <FaSms className="w-4 h-4 ml-2" />
                  <span className="text-sm">کد پیامک</span>
                </button>
              </div>
            </div>
          </div>

          {/* Security Info */}
          <div className="mt-8 pt-6 border-t border-white/20">
            <div className="bg-green-500/10 rounded-2xl p-4 border border-green-500/20">
              <div className="flex items-center text-green-300 text-sm">
                <FaShieldAlt className="w-4 h-4 ml-2" />
                <span>داده‌های بیومتریک شما محلی ذخیره و رمزنگاری می‌شوند</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-secondary flex items-center justify-center p-4">
      {/* Background animated elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-4 -left-4 w-72 h-72 bg-orange-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-8 -right-4 w-72 h-72 bg-red-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-10 left-10 w-6 h-6 bg-orange-400/30 rounded-full animate-bounce animation-delay-1000"></div>
      <div className="absolute bottom-20 right-20 w-4 h-4 bg-red-400/40 rounded-full animate-bounce animation-delay-2000"></div>
      <div className="absolute top-1/3 right-10 w-8 h-8 bg-yellow-400/20 rounded-full animate-pulse animation-delay-3000"></div>

      {/* Render current screen */}
      {currentScreen === "main" && <MainScreen />}
      {currentScreen === "password" && <PasswordScreen />}
      {currentScreen === "otp" && <OtpScreen />}
      {currentScreen === "biometric" && <BiometricScreen />}
    </div>
  );
}
