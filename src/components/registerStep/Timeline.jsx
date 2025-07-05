import React from "react";
import logo from "../../assets/img/farsi.svg";
import back from "../../assets/img/back2.webp";
import { FaCheck } from "react-icons/fa";
import { NavLink, useNavigate } from "react-router-dom";

const Timeline = ({ title, currentStep, steps }) => {
  const totalSteps = steps.length;
  const stepWidth = 100 / (totalSteps - 1);
  const progressWidth = currentStep * stepWidth;
  const navigate = useNavigate();

  return (
    <div
      dir="rtl"
      className="flex flex-col p-6 max-w-xl mx-auto bg-white backdrop-blur-md"
      style={{
        backgroundImage: `url(${back})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* لوگو و عنوان */}
      <div className="flex flex-row-reverse justify-between items-center mb-6">
        <NavLink to="/" className="hover:opacity-80 transition-opacity">
          <img src={logo} alt="لوگو" className="w-24" />
        </NavLink>
        <h3 className="text-xl font-bold text-primary-blue">
          {title} - 
          {/* <span className="diamond"></span> */}
            {steps[currentStep]?.title}
        </h3>
      </div>

      {/* خط پیشرفت RTL */}
      <div className="relative flex items-center w-full mx-auto">
        {/* خط خاکستری پس‌زمینه */}
        <div className="absolute top-1/2 left-0 right-0 h-2 bg-gray-300 rounded-full -z-10 transform -translate-y-1/2"></div>

        {/* نوار پرشده از راست به چپ */}
        <div
          className="absolute top-1/2 right-0 h-2 rounded-full -z-5 transition-all duration-700 ease-in-out"
          style={{
            width: `${progressWidth}%`,
            background: "linear-gradient(90deg, #00a491, #1662a3)",
            transform: "translateY(-50%)",
          }}
        />

        {/* مراحل */}
        {steps.map((step, index) => {
          const isActive = currentStep === index;
          const isCompleted = currentStep > index;
          const Icon = step.icon;
          const leftPosition = index * stepWidth;

          return (
            <div
              key={index}
              className="absolute top-1/2"
              style={{
                right: `${leftPosition}%`,
                transform: "translate(50%, -50%)",
              }}
            >
              {/* دایره وضعیت */}
              <div
                className={`w-8 h-8 border-2 border-white rounded-full flex items-center justify-center text-white shadow-xl relative z-20 transition-all duration-500 ${
                  isCompleted
                    ? "bg-[#00a491]"
                    : isActive
                    ? "bg-blue-600"
                    : "bg-gray-400"
                }`}
              >
                {isCompleted ? (
                  <FaCheck className="text-sm" />
                ) : (
                  <Icon className="text-sm" />
                )}
              </div>

              {/* سایه دایره */}
              <div
                className={`absolute w-8 h-8 rounded-full -z-10 transform -translate-y-2 blur-lg opacity-40 ${
                  isCompleted
                    ? "bg-[#00a491]"
                    : isActive
                    ? "bg-blue-600"
                    : "bg-gray-400"
                }`}
              ></div>
            </div>
          );
        })}
      </div>

      {/* عنوان مرحله فعلی */}
      {/* <div className="p-2 text-center border-b-2 text-secondary mt-4">
        <h3 className="text-xl font-bold text-primary-blue inline-flex items-center">
          <span className="diamond"></span>
          {steps[currentStep]?.title}
        </h3>
      </div> */}
    </div>
  );
};

export default Timeline;
