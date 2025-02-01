// src/components/Auth/OTPVerification.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import Api from "../../services/Api";

const OTPVerification = () => {
  const [otp, setOtp] = useState(""); // ذخیره کد OTP وارد شده توسط کاربر
  const [loading, setLoading] = useState(false); // وضعیت لودینگ
  const [error, setError] = useState(""); // پیام خطا در صورت وجود
  const { login } = useContext(AuthContext); // استفاده از متد login از AuthContext
  const navigate = useNavigate();

  const handleVerify = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    console.log("Verifying OTP:", otp);  // بررسی مقدار otp

    try {
      const response = await Api.post("http://localhost:8000/otpRequests", { otp });
      console.log(response.data);  // نمایش پاسخ از سرور

      const userData = response.data.user;

      // اگر کد OTP معتبر بود، اطلاعات کاربر را ذخیره کن و او را وارد کن
      login(userData);
      alert("کد تایید شد! خوش آمدید!");
      navigate("/dashboard"); // هدایت کاربر به داشبورد
    } catch (err) {
      setError("کد OTP اشتباه است یا منقضی شده است.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleVerify}
        className="bg-white p-6 rounded shadow-md w-full max-w-md"
      >
        <h2 className="text-xl font-bold mb-4">تایید کد OTP</h2>
        <p className="text-sm text-gray-500 mb-4">
          کد ارسال شده به شماره موبایل خود را وارد کنید.
        </p>
        <input
          type="text"
          placeholder="کد OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          className="w-full mb-3 p-2 border rounded"
          required
        />
        {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
        <button
          type="submit"
          className="bg-blue-500 text-white w-full py-2 rounded"
          disabled={loading}
        >
          {loading ? "در حال بررسی..." : "تایید کد"}
        </button>
      </form>
    </div>
  );
};

export default OTPVerification;
