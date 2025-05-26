// src/components/network/NetworkStatus.jsx
import React, { useEffect, useState } from "react";

const NetworkStatus = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div className="fixed top-0 left-0 w-full z-50 bg-red-600 text-white py-2 text-center text-sm font-medium shadow-lg">
      اتصال اینترنت برقرار نیست. لطفاً اتصال خود را بررسی کنید 📡
    </div>
  );
};

export default NetworkStatus;

