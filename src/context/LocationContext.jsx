// context/LocationContext.js
import React, { createContext, useState } from "react";
import axios from "axios";

export const LocationContext = createContext();

export const LocationProvider = ({ children }) => {
  const [location, setLocation] = useState({ lat: 35.6892, lng: 51.3890 }); // موقعیت پیش‌فرض
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);

  const formatAddress = (address) => {
    if (!address) return "آدرس نامشخص";
    const { road, suburb, city, state, country } = address;
    return [country, state, city, suburb, road].filter((part) => part).join("، ");
  };

  // دریافت آدرس بر اساس موقعیت جغرافیایی
  const fetchAddress = async (lat, lng) => {
    setLoading(true);
    try {
      const response = await axios.get(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
      );
      const rawAddress = response.data.address;
      setAddress(formatAddress(rawAddress));
    } catch (error) {
      console.error("خطا در دریافت آدرس:", error);
      setAddress("خطا در دریافت آدرس");
    } finally {
      setLoading(false);
    }
  };

  return (
    <LocationContext.Provider
      value={{ location, setLocation, address, fetchAddress, loading }}
    >
      {children}
    </LocationContext.Provider>
  );
};
