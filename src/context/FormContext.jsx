import React, { createContext, useContext, useState } from "react";


// کانتکست اصلی
const FormContext = createContext();

export const FormProvider = ({ children }) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    otp: "",
    location: { lat: null, lng: null },
    address: "",
    zone: "",
    birthDate: "",
    nationalCode: "",
    bondDetails: "",
    safteImage: null,
    regions: []
  });

  const updateFormData = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <FormContext.Provider value={{ formData, updateFormData }}>
      {children}
    </FormContext.Provider>
  );
};

export const useFormContext = () => {
  const context = useContext(FormContext);

  if (!context) {
    throw new Error("useFormContext باید داخل FormProvider استفاده شود.");
  }

  return context;
};
