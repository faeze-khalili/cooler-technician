// import React from "react";
// import { ProgressBar } from "devextreme-react/progress-bar";
// import { Pager } from "devextreme-react/data-grid";
// import logo from "../../assets/img/logo.png";

// const Timeline = ({ currentStep, steps, onStepChange }) => {
//   const progressPercentage = (currentStep / (steps.length - 1)) * 100;

//   return (
//     <div className="relative w-full max-w-3xl mx-auto p-4 bg-white rounded-lg shadow-md">
//       {/* لوگو و شماره مرحله */}
//       <div className="mb-6 text-center">
//         <div className="flex items-center justify-between flex-row-reverse mb-6">
//           {/* لوگو */}
//           <img
//             src={logo} // مسیر لوگو را مشخص کنید
//             alt="لوگو"
//             className="w-28 mr-4" // اندازه لوگو
//           />
//           {/* متن */}
//           <p className="text-2xl font-bold text-gray-700">
//             ثبت‌نام نصابان کولر
//           </p>
//         </div>
//         <p className="text-xl font-bold mt-2 text-gray-700">
//           مرحله {currentStep + 1} از {steps.length}
//         </p>
//       </div>

//       {/* Progress Bar */}
//       <ProgressBar
//         value={progressPercentage}
//         showStatus={false}
//         rtlEnabled={true} // جهت راست به چپ
//         statusFormat={() => ""}
//         height={20}
//         elementAttr={{
//           style: { transition: "width 0.5s ease-in-out" }, // انیمیشن نرم
//         }}
//       />

//       {/* نقاط مراحل */}
//       <div className="flex justify-between mt-8 items-center">
//         {steps.map((step, index) => (
//           <div key={index} className="flex flex-col items-center">
//             {/* دایره تایم‌لاین */}
//             <div
//               className={`w-8 h-8 flex items-center justify-center rounded-full border-2 shadow-md ${
//                 index < currentStep
//                   ? "bg-green-500 border-green-500 text-white"
//                   : index === currentStep
//                   ? "bg-blue-500 border-blue-500 text-white"
//                   : "bg-gray-300 border-gray-300 text-gray-500"
//               }`}
//             >
//               <span className="text-lg">{step.icon}</span> {/* آیکن مرحله */}
//             </div>

//             {/* توضیحات زیر دایره */}
//             <p
//               className={`mt-2 text-sm ${
//                 index <= currentStep ? "text-black" : "text-gray-500"
//               }`}
//             >
//               {step.title}
//             </p>
//           </div>
//         ))}
//       </div>

//       {/* توضیحات مرحله جاری */}
//       <div className="mt-6 text-center">
//         <p className="text-lg font-medium text-gray-700">
//           {steps[currentStep].description}
//         </p>
//       </div>

//       {/* Pager */}
//       <div className="mt-8">
//         <Pager
//           showPageSizeSelector={false} // غیرفعال کردن انتخاب سایز صفحه
//           visible={true} // نمایش Pager
//           pageIndex={currentStep} // مرحله فعلی
//           pageCount={steps.length} // تعداد مراحل
//           onPageIndexChanged={(e) => onStepChange(e)} // تغییر مرحله
//         />
//       </div>
//     </div>
//   );
// };

// export default Timeline;

import React from "react";
import { ProgressBar } from "devextreme-react/progress-bar";
// import { Pager } from "devextreme-react/data-grid";
import logo from "../../assets/img/logo.png";
import back from "../../assets/img/back2.png"

const Timeline = ({ currentStep, steps, onStepChange }) => {
  const progressPercentage = (currentStep / (steps.length - 1)) * 100;

  return (
    <div className="flex flex-col p-4 max-w-md mx-auto bg-white/50 backdrop-blur-md" style={{ backgroundImage: `url(${back})`, backgroundSize: 'cover'}}>
      <div className="border-1 border-secondary rounded-lg p-2">
        {/* لوگو و اطلاعات کلی */}
        <div className="flex flex-row-reverse justify-between items-center lg:text-right mb-6">
          <img src={logo} alt="لوگو" className="w-28 lg:ml-0 lg:mr-auto mb-4" />
          <p className="text-2xl font-bold text-blue-900">
            ثبت‌نام نصابان کولر
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-3">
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
        <div className="flex flex-row justify-between lg:mt-6">
          {steps.map((step, index) => (
            <div
              key={index}
              className="flex flex-col items-center lg:items-start mb-4"
            >
              {/* دایره مرحله */}
              <div
                className={`w-8 h-8 mt-2 flex items-center justify-center rounded-full border-2 shadow-md ${
                  index < currentStep
                    ? "bg-green-500 border-green-500 text-white"
                    : index === currentStep
                    ? "bg-blue-500 border-blue-500 text-white"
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
        <div className="mt-6 p-4 text-center border-b-2 border-primary-blue rounded-xl w-[50%] mx-auto">
          <p className="text-xl font-bold text-gray-700">
            {steps[currentStep].title}
          </p>
          <p className="text-sm text-gray-500 mt-2">
            {steps[currentStep].description}
          </p>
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

