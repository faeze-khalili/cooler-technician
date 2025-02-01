import React, { createContext, useState } from "react";
import axios from "axios";

// ایجاد کانتکست
export const LocationContext = createContext();

// ارائه‌دهنده کانتکست
export const LocationProvider = ({ children }) => {
  const [location, setLocation] = useState({ lat: 35.6892, lng: 51.3890 }); // موقعیت پیش‌فرض (تهران)
  const [address, setAddress] = useState(""); // آدرس انتخاب‌شده
  const [loading, setLoading] = useState(false); // وضعیت بارگذاری
  const [error, setError] = useState(null); // مدیریت خطاها

  const API_KEY = "service.53fddd7cecd5488dad96cd4ca462e0ee"; // کلید API نشان

  // فرمت آدرس دریافتی
  const formatAddress = (rawAddress) => {
    if (!rawAddress) return "آدرس نامشخص";
    return rawAddress;
  };

  // دریافت آدرس از API نشان براساس مختصات
  const fetchAddress = async (lat, lng) => {
    if (!lat || !lng || isNaN(lat) || isNaN(lng)) {
      console.error("مختصات نامعتبر است:", lat, lng);
      setAddress("مختصات نامعتبر");
      return;
    }
  
    setLoading(true);
    try {
      const response = await axios.get(
        `https://api.neshan.org/v4/reverse?lat=${lat}&lng=${lng}`,
        {
          headers: {
            "Api-Key": API_KEY,
          },
        }
      );
      const rawAddress = response.data.formatted_address;
      setAddress(formatAddress(rawAddress));
    } catch (error) {
      console.error("خطا در دریافت آدرس:", error);
      setAddress("خطا در دریافت آدرس");
    } finally {
      setLoading(false);
    }
  };
  

  // دریافت مختصات براساس آدرس
  const fetchCoordinates = async (address) => {
    setLoading(true);
    setError(null); // ریست خطا
    try {
      const response = await axios.get(
        `https://api.neshan.org/v4/geocoding?address=${encodeURIComponent(
          address
        )}`,
        {
          headers: {
            "Api-Key": API_KEY,
          },
        }
      );
      const { location } = response.data;
      if (location) {
        setLocation({ lat: location.y, lng: location.x });
      } else {
        throw new Error("موقعیت یافت نشد.");
      }
    } catch (error) {
      console.error("خطا در دریافت مختصات:", error);
      setError(
        error.response?.data?.message || "خطایی رخ داده است. لطفاً مجدداً تلاش کنید."
      );
    } finally {
      setLoading(false);
    }
  };

  // مقداردهی کانتکست
  return (
    <LocationContext.Provider
      value={{
        location, // مختصات موقعیت
        setLocation, // تغییر مختصات
        address, // آدرس انتخاب‌شده
        fetchAddress, // تابع دریافت آدرس
        fetchCoordinates, // تابع دریافت مختصات از آدرس
        loading, // وضعیت بارگذاری
        error, // پیام‌های خطا
      }}
    >
      {children}
    </LocationContext.Provider>
  );
};
