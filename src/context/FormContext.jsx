import React, { createContext, useContext, useState } from "react";


// کانتکست اصلی
const FormContext = createContext();

export const FormProvider = ({ children }) => {
  const [formData, setFormData] = useState({
    phone: "",          
    fullName: "",            
    location: { lat: 35.6892, lng: 51.389 }, 
    address: "", 
    fullAddress: "",       
    zone: "",
    bondDetails: "",
    safteImage: null,
    ServiceAreaIds: [],
    ServiceAreaNames: [],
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
