import React, { createContext, useState, useContext } from "react";

// ایجاد Context
const ReadinessContext = createContext();

// هوک برای استفاده از Context
export const useReadiness = () => {
  return useContext(ReadinessContext);
};

// کامپوننت Provider
export const ReadinessProvider = ({ children }) => {
  const [isReady, setIsReady] = useState(false); // حالت پیش‌فرض

  return (
    <ReadinessContext.Provider value={{ isReady, setIsReady }}>
      {children}
    </ReadinessContext.Provider>
  );
};
