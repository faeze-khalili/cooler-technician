
import React, { useState } from "react";
import { useFormContext } from "../../context/FormContext";
import { useNavigate } from "react-router-dom";
import fillform from "../../assets/img/backform.jpg";
import Timeline from "../registerStep/Timeline";
import StepOne from "../registerStep/StepOneInfo";
import StepTwo from "../registerStep/StepTwo";
import StepThree from "../registerStep/StepThree";
import StepFour from "../registerStep/StepFour";
import StepFive from "../registerStep/StepFive"; 
import FinalSubmit from "../registerStep/FinalSubmitSummary";
import OtpSubmit from "../registerStep/FinalSubmitOTP";
import fill from "../../assets/img/fillform.png"
import fillBackground from "../../assets/img/fillform.jpg"; // 🖼️ عکس بک‌گراند


import {
  FaMobileAlt,
  FaUser,
  FaMapMarkerAlt,
  FaRegBuilding,
  FaMap,
  FaCheckCircle,
} from "react-icons/fa";

const steps = [
  { title: "ثبت شماره همراه", description: "ثبت‌نام و ورود اطلاعات", icon: <FaMobileAlt /> },
  // { title: "مرحله دوم", description: "تایید اطلاعات و اسناد", icon: <FaUser /> },
  { title: "انتخاب لوکیشن", description: "انتخاب لوکیشن", icon: <FaMapMarkerAlt /> },
  // { title: "مرحله چهارم", description: "ثبت مدارک", icon: <FaRegBuilding /> },
  { title: "انتخاب مناطق کاری", description: "انتخاب مناطق کاری", icon: <FaMap /> }, 
  { title: "اعتبار سنجی شماره همراه", description: "شماره همراه", icon: <FaCheckCircle /> },
  { title: "اعتبار سنجی", description: "شماره همراه", icon: <FaCheckCircle /> },

];

const Register = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();

  const { formData, updateFormData } = useFormContext();

  const handleNext = () => {
    if (currentStep < steps.length - 1) setCurrentStep(currentStep + 1);
  };

  const handlePrevious = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

 

  return (
    
      <div className="relative bg-blue-50 shadow-xl mx-auto bg-cover bg-center w-full"
      style={{
        backgroundImage: `url(${fillBackground})`,
        // backgroundColor: "rgba(255, 255, 255, 0.85)", 
        backgroundBlendMode: "overlay",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
       
      }}
      >
       
        {/* Timeline */}
        <Timeline currentStep={currentStep} steps={steps} title="ثبت نام سرویس کاران"/>

        {/* Step Content */}
        <div className="flex justify-center items-center mt-0">
          <div className="w-full md:w-1/2">
            {currentStep === 0 && <StepOne onNext={handleNext} formData={formData} updateFormData={updateFormData} mode="register" />}
            {/* {currentStep === 1 && <StepTwo onNext={handleNext} onPrevious={handlePrevious} formData={formData} updateFormData={updateFormData} />} */}
            {currentStep === 1 && <StepThree onNext={handleNext} onPrevious={handlePrevious} formData={formData} updateFormData={updateFormData} />}
            {/* {currentStep === 2 && <StepFour onNext={handleNext} onPrevious={handlePrevious} formData={formData} updateFormData={updateFormData} />} */}
            {currentStep === 2 && <StepFive onNext={handleNext} onPrevious={handlePrevious} formData={formData} updateFormData={updateFormData} />} 
            {currentStep === 3 && <FinalSubmit onNext={handleNext} onPrevious={handlePrevious} formData={formData} updateFormData={updateFormData}  />}
            {currentStep === 4 && <OtpSubmit onPrevious={handlePrevious}  />}

          </div>
          {/* <img src={repairmanRegister} alt="تصویر تعمیرات" className="hidden md:block w-1/4 h-auto object-cover rounded-lg shadow-lg" /> */}
        </div>
      
      
         
     </div> 
 
  );
};

export default Register;

