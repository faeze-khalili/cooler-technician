
import React from "react";
import { ProgressBar } from "devextreme-react/progress-bar";
// import { Pager } from "devextreme-react/data-grid";
import logo from "../../assets/img/english.svg";
import back from "../../assets/img/back2.webp"

const Timeline = ({ title, currentStep, steps, onStepChange }) => {
  const progressPercentage = (currentStep / (steps.length - 1)) * 100;

  return (
    <div className="flex flex-col p-4 max-w-lg mx-auto bg-white backdrop-blur-md" style={{ backgroundImage: `url(${back})`, backgroundSize: 'cover'}}>
      <div className="border-secondary rounded-lg p-2">
        {/* لوگو و اطلاعات کلی */}
        <div className="flex flex-row-reverse justify-between items-center lg:text-right mb-6">
          <img src={logo} alt="لوگو" className="w-28 lg:ml-0 lg:mr-auto" />
          <p className="text-xl font-bold text-primary-blue
          {+;p">
            {title}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-3 lg:mb-0">
          <ProgressBar
            value={progressPercentage}
            showStatus={false}
            rtlEnabled={true}
            statusFormat={() => ""}
            height={20}
            elementAttr={{
              style: { transition: "width 0.5s ease-in-out" },
            }}
          />
        </div>

        {/* تایم‌لاین */}
        <div className="flex flex-row justify-between">
          {steps.map((step, index) => (
            <div
              key={index}
              className="flex flex-col items-center lg:items-start mb-4"
            >
              {/* دایره مرحله */}
              <div
                className={`w-8 h-8 mt-2 flex items-center justify-center rounded-full border-2 shadow-md ${
                  index < currentStep
                    ? "bg-secondary border-secondary text-white"
                    : index === currentStep
                    ? "bg-primary-blue border-primary-blue text-white"
                    : "bg-gray-50 border-gray-300 text-gray-500"
                }`}
              >
                <span>{step.icon}</span>
              </div>

              {/* عنوان مرحله */}
              <p
                className={`hidden mt-2 text-sm ${
                  index <= currentStep ? "text-black" : "text-gray-500"
                }`}
              >
                {step.title}
              </p>
            </div>
          ))}
        </div>
        </div>

        {/* توضیحات مرحله فعلی */}
        <div className="mt-2 p-4 text-center border-b-2 text-secondary">
          <h3 className="text-xl font-bold text-gray-700 inline-flex items-center">
          <span className="diamond"></span>
            {steps[currentStep].title}
          </h3>
          {/* <p className="text-sm text-gray-500 mt-2">
            {steps[currentStep].description}
          </p> */}
        </div>

        {/* Pager
        <div className="mt-6">
          <Pager
            showPageSizeSelector={false}
            visible={true}
            pageIndex={currentStep}
            pageCount={steps.length}
            onPageIndexChanged={(e) => onStepChange(e)}
          />
        </div> */}
      </div>
    
  );
};

export default Timeline;

