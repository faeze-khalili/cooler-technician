import React, { useState, useEffect, useRef } from "react";
import Button from "../button/ButtonCom";
import { useNavigate } from "react-router-dom";
import { sendOtpTech } from "../../services/Api";
import { useDispatch } from "react-redux";
import { loginTechnician } from "../../redux/auth/authThunks";
import { toast } from "react-toastify";

const OTPVerify = ({ phone, onSuccess, externalError }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [otp, setOtp] = useState(["", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [timer, setTimer] = useState(180);
  const [resendDisabled, setResendDisabled] = useState(true);
  const [otpError, setOtpError] = useState("");
  const [inputsDisabled, setInputsDisabled] = useState(false);

  const inputsRef = useRef([]);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
      return () => clearInterval(interval);
    } else {
      setResendDisabled(false);
    }
  }, [timer]);
  useEffect(() => {
    if (externalError) {
      setOtpError(externalError);
      setResendDisabled(false);
      if (attempts >= 3) {
        setInputsDisabled(true);
      }
    }
  }, [externalError, attempts]);
  
  useEffect(() => {
    inputsRef.current[0]?.focus();
  }, []);
  

  const handleOtpChange = (e, index) => {
    const value = e.target.value;
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 4) {
      inputsRef.current[index + 1]?.focus();
    }

    if (newOtp.every((digit) => digit !== "")) {
      setTimeout(() => handleVerify(newOtp.join("")), 200);
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      const newOtp = [...otp];

      if (newOtp[index]) {
        newOtp[index] = "";
      } else if (index > 0) {
        newOtp[index - 1] = "";
        inputsRef.current[index - 1]?.focus();
      }

      setOtp(newOtp);
    }

    if (e.key === "Enter" && otp.every((d) => d !== "")) {
      handleVerify(otp.join(""));
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").trim();

    if (/^\d{5}$/.test(pasted)) {
      setOtp(pasted.split(""));
      inputsRef.current[4]?.focus();
      setTimeout(() => handleVerify(pasted), 200);
    }
  };

  const handleResendOtp = async () => {
    setOtpError("");
    setLoading(true);
    setInputsDisabled(false);
    setAttempts(0);
    setOtp(["", "", "", "", ""]);
    try {
      const res = await sendOtpTech(phone);
      toast.success(res.data.Message || "✅ کد با موفقیت ارسال شد");
      setTimer(180);
      setResendDisabled(true);
    } catch (err) {
      toast.error("❌ خطا در ارسال مجدد کد");
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (enteredOtp) => {
    if (attempts >= 3) {
      toast.error(
        "⚠️ بیش از حد کد اشتباه وارد کرده‌اید. لطفاً مجدد تلاش کنید."
      );
      setInputsDisabled(true);
      return;
    }
    if (timer <= 0) {
      toast.error("❌ کد منقضی شده است.");
      setInputsDisabled(true);
      return;
    }
    if (enteredOtp.length !== 5) {
      toast.error("❌ کد باید دقیقاً ۵ رقمی باشد.");
      return;
    }

    setLoading(true);
    try {
      await dispatch(loginTechnician({ phone, otp: enteredOtp })).unwrap();
      toast.success("✅ ورود با موفقیت انجام شد");
      onSuccess?.();
    } catch (err) {
      const serverMsg = err?.response?.data?.message || "❌ کد نادرست است.";
      toast.error(serverMsg);

      setAttempts((prev) => {
        const newAttempts = prev + 1;
        if (newAttempts >= 3) {
          setInputsDisabled(true);
        }
        return newAttempts;
      });
      setOtpError(serverMsg);
      setResendDisabled(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <h2 className="text-xl font-semibold mb-4 text-blue-800">
        کد تأیید را وارد کنید
      </h2>

      <div className="flex gap-3 otp-container mb-6">
        {otp.map((digit, index) => (
          <input
            key={index}
            type="text"
            maxLength="1"
            dir="ltr"
            value={digit}
            onChange={(e) => handleOtpChange(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            onPaste={handlePaste}
            ref={(el) => (inputsRef.current[index] = el)}
            className="w-14 h-14 text-center text-2xl border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-150 shadow-sm"
            inputMode="numeric"
            autoComplete="one-time-code"
            disabled={inputsDisabled}

          />
        ))}
      </div>
      {otpError && (
        <p className="text-red-500 mt-2 text-sm text-center">{otpError}</p>
      )}

      {timer > 0 ? (
        <Button
          onClick={() => handleVerify(otp.join(""))}
          disabled={loading || otp.includes("")}
          className="px-6 py-2 text-lg font-semibold"
        >
          {loading ? "در حال بررسی..." : "تأیید و ورود"}
        </Button>
      ) : (
        <Button
          onClick={handleResendOtp}
          disabled={loading}
          className="px-6 py-2 text-lg font-semibold"
        >
          {loading ? "در حال ارسال مجدد..." : "ارسال مجدد کد"}
        </Button>
      )}

      {timer > 0 && (
        <p className="text-gray-700 mt-4 text-sm">
          ارسال مجدد کد تا{" "}
          <span className="font-bold text-blue-600">{timer}</span> ثانیه دیگر
        </p>
      )}
    </div>
  );
};

export default OTPVerify;
