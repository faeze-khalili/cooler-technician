// src/components/auth/useOtpInput.js
import { useState, useRef, useEffect } from "react";

export const useOtpInput = ({ length = 5, onComplete }) => {
  const [otp, setOtp] = useState(Array(length).fill(""));
  const inputsRef = useRef([]);

  useEffect(() => {
    inputsRef.current[0]?.focus();
  }, []);

  const handleChange = (e, index) => {
    const value = e.target.value;
    if (!/^\d?$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
    if (newOtp.every((digit) => digit !== "")) {
      onComplete?.(newOtp.join(""));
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
      onComplete?.(otp.join(""));
    }
  };

  const handlePaste = (e) => {
    const pasted = e.clipboardData.getData("text").trim();
    if (new RegExp(`^\\d{${length}}$`).test(pasted)) {
      setOtp(pasted.split(""));
      onComplete?.(pasted);
    }
  };

  return { otp, setOtp, inputsRef, handleChange, handleKeyDown, handlePaste };
};
