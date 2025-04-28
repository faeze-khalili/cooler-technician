

import React, { useState } from "react";
import Timeline from "../../components/registerStep/Timeline";
import StepOneT from "../../components/repairSteps/StepOneT";
import StepTwo from "../../components/registerStep/StepTwo";
import StepThree from "../../components/repairSteps/StepThreeR";
import StepFour from "../../components/repairSteps/StepFour";
import AddServices from "../../components/repairSteps/AddServices";
import StepFive from "../../components/repairSteps/StepFive";
import FinalSubmit from "../../components/registerStep/FinalSubmitSummary";
import PaymentSuccess from "../../components/repairSteps/PaymentSucces";
import TimePicker from "../../components/repairSteps/TimePicker";
import Summary from "../../components/repairSteps/Summary";
import { useRepairContext } from "../../context/RepairContext";
import fill from "../../assets/img/fillform.png"
import fillform from "../../assets/img/backform.jpg";
import AddNotes from "../../components/repairSteps/AddNotes";
// import InstallationSurvey from "../../components/repairSteps/InstallationSurvey";
import DeliveryTime from "../../components/repairSteps/DeliveryTime";

// import back from "../../assets/img/back2.png"
import { FaPhoneAlt } from 'react-icons/fa';


import { FaMapMarkedAlt, FaTools } from "react-icons/fa";
import { MdMiscellaneousServices, MdAccessTime, MdPayment } from "react-icons/md";
import { RiDoorLockLine } from "react-icons/ri";
import { BsCardText } from "react-icons/bs";




const steps = [
  {
    title: "ثبت شماره همراه",
    description: "شماره موبایل را وارد کنید",
    icon: <FaPhoneAlt />,  
  },
  {
    title: "انتخاب لوکیشن",
    description: "محل ارائه خدمات را مشخص کنید",
    icon: <FaMapMarkedAlt />,
  },
  {
    title: "نوع کولر",
    description: "نوع و تعداد کولر را مشخص کنید",
    icon: <FaTools />,
  },
  {
    title: "خدمات اضافی",
    description: "انتخاب خدمات اضافی",
    icon: <MdMiscellaneousServices />,
  },
  // {
  //   title: "شرایط  دسترسی",
  //   description: "انتخاب شرایط دسترسی به کولر",
  //   icon: <RiDoorLockLine />,
  // },
  {
    title: "توضیخات بیشتر",
    description: "در صورت نیاز توضیحاتی اضافه کنید",
    icon: <BsCardText />,
  },
  { title: "انتخاب بازه زمانی ارسال ", description: "انتخاب بازه زمانی", icon: <MdAccessTime /> },
  { title: "انتخاب بازه زمانی نصب", description: "انتخاب بازه زمانی", icon: <MdAccessTime /> },


  {
    title: "پرداخت",
    description: "هزینه را پرداخت کنید",
    icon: <MdPayment />,
  },
  // {
  //   title: "وضعیت پرداخت",
  //   description: "بررسی نتیجه پرداخت",
  //   icon: <FaCheckCircle />,
  // },
  // {
  //   title: "تایید نهایی",
  //   description: "مشاهده اطلاعات و ارسال سفارش",
  //   icon: <FaCheckCircle />,
  // },
];



const RepairForm = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const { repairData, updateRepairData } = useRepairContext(); // استفاده از کانتکست جدید

  const handleNext = () => {
    if (currentStep < steps.length - 1) setCurrentStep(currentStep + 1);
  };

  const handlePrevious = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  return (
     <div className="shadow-2xl shadow-blue-100 relative bg-blue-50 w-full" >
        {/* نوار پیشرفت مراحل */}
        <Timeline currentStep={currentStep} steps={steps} title="ثبت درخواست"  />

        {/* نمایش کامپوننت مربوط به هر مرحله */}
        <div className="mt-0">
          {currentStep === 0 && (
            <StepOneT
              onNext={handleNext}
              formData={repairData}
              updateFormData={updateRepairData}
            />
          )}
          {/* {currentStep === 1 && (
            <StepTwo
              onNext={handleNext}
              onPrevious={handlePrevious}
              formData={repairData}
              updateFormData={updateRepairData}
            />
          )} */}
          {currentStep === 1 && (
            <StepThree
              onNext={handleNext}
              onPrevious={handlePrevious}
              formData={repairData}
              updateFormData={updateRepairData}
            />
          )}
          {currentStep === 2 && (
            <StepFour
              onNext={handleNext}
              onPrevious={handlePrevious}
              formData={repairData}
              updateFormData={updateRepairData}
            />
          )}
          {currentStep === 3 && (
            <AddServices
              coolerId={repairData.coolerSelection}
              onNext={handleNext}
              onPrevious={handlePrevious}
              formData={repairData}
              updateFormData={updateRepairData}
            />
          )}
          {/* {currentStep === 4 && (
            <InstallationSurvey
              coolerId={repairData.coolerSelection}
              onNext={handleNext}
              onPrevious={handlePrevious}
              formData={repairData}
              updateFormData={updateRepairData}
            />
          )} */}
           {currentStep === 4 && (
            <AddNotes
              onNext={handleNext}
              onPrevious={handlePrevious}
              formData={repairData}
              updateFormData={updateRepairData}
            />
          )}

          {currentStep === 5 && (
            <DeliveryTime
              onNext={handleNext}
              onPrevious={handlePrevious}
              formData={repairData}
              updateFormData={updateRepairData}
            />
          )}
           {currentStep === 6 && (
            <TimePicker
              onNext={handleNext}
              onPrevious={handlePrevious}
              formData={repairData}
              updateFormData={updateRepairData}
            />
          )}
          {currentStep === 7 && (
            <StepFive
              onNext={handleNext}
              onPrevious={handlePrevious}
              formData={repairData}
              updateFormData={updateRepairData}
            />
          )}
          {/* {currentStep === 5 && (
            <FinalSubmit
              onNext={handleNext}
              onPrevious={handlePrevious}
              formData={repairData}
              updateFormData={updateRepairData}
            />
          )} */}
          {/* {currentStep === 6 && <PaymentSuccess onNext={handleNext} />}
          {currentStep === 7 && (
            <TimePicker
              onNext={handleNext}
              onPrevious={handlePrevious}
              formData={repairData}
              updateFormData={updateRepairData}
            />
          )} */}
          
        </div>
    </div>
  );
};

export default RepairForm;
