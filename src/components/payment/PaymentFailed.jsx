// import React from "react";
// import { useNavigate } from "react-router-dom";
// import { FaTimesCircle } from "react-icons/fa";

// const PaymentFailed = () => {
//   const navigate = useNavigate();

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white to-red-50 px-4">
//       <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8 text-center border-t-4 border-red-500">
//         <div className="w-full flex justify-center items-center mb-6">
//           <FaTimesCircle className="text-red-500 text-7xl" />
//         </div>

//         <h2 className="text-2xl font-bold text-red-600 mb-2">
//           پرداخت ناموفق بود!
//         </h2>

//         <p className="text-gray-700 text-sm mb-4 whitespace-pre-line">
//           متأسفانه پرداخت شما با خطا مواجه شد یا توسط شما لغو شد. لطفاً مجدد تلاش کنید یا با پشتیبانی تماس بگیرید.
//         </p>

//         <button
//           onClick={() => navigate("/")}
//           className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded transition duration-300"
//         >
//           بازگشت به صفحه اصلی
//         </button>
//       </div>
//     </div>
//   );
// };

// export default PaymentFailed;
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { FaTimesCircle, FaTachometerAlt, FaRedo, FaHeadset } from "react-icons/fa";

const PaymentFailed = () => {
  const [countdown, setCountdown] = useState(5);

  const navigate = useNavigate();

  const goToDashboard = () => {
     navigate("/user-dashboard");
      };

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          goToDashboard();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 via-white to-orange-50 px-4 py-8">
      <div className="w-full max-w-lg bg-white shadow-2xl rounded-3xl overflow-hidden relative">
        {/* Header with gradient */}
        <div className="bg-gradient-to-r from-red-500 to-red-600 h-2"></div>
        
        <div className="p-10 text-center relative">
          {/* Animated icon with pulse effect */}
          <div className="relative mb-8">
            <div className="absolute inset-0 bg-red-100 rounded-full animate-pulse"></div>
            <div className="relative w-24 h-24 mx-auto bg-red-50 rounded-full flex items-center justify-center">
              <FaTimesCircle className="text-red-500 text-6xl animate-bounce" />
            </div>
          </div>

          {/* Title with improved typography */}
          <h2 className="text-3xl font-bold text-red-600 mb-4 leading-tight">
            پرداخت ناموفق بود!
          </h2>

          {/* Enhanced description */}
          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            متأسفانه پرداخت شما با خطا مواجه شد یا توسط شما لغو شد.
            <br />
            <span className="text-gray-500 text-base">
              لطفاً مجدد تلاش کنید یا با پشتیبانی تماس بگیرید.
            </span>
          </p>

          {/* Countdown timer */}
          <div className="bg-gray-50 rounded-2xl p-4 mb-8 border border-gray-100">
            <p className="text-gray-600 text-sm mb-2">انتقال خودکار به داشبورد در:</p>
            <div className="text-4xl font-bold text-blue-600 tabular-nums">
              {countdown}
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
              <div 
                className="bg-blue-900 h-2 rounded-full transition-all duration-1000 ease-linear"
                style={{ width: `${((5 - countdown) / 5) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="space-y-4">
            <button
              onClick={goToDashboard}
              className="w-full bg-gradient-to-r from-blue-800 to-blue-900 hover:from-blue-800 hover:to-blue-900 text-white px-8 py-4 rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg font-semibold text-lg flex items-center justify-center gap-3"
            >
              <FaTachometerAlt className="text-xl" />
              رفتن به داشبورد
            </button>
            
            <div className="flex gap-3">
              <button
                onClick={() => window.history.back()}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3 rounded-xl transition-all duration-300 font-medium flex items-center justify-center gap-2"
              >
                <FaRedo className="text-sm" />
                تلاش مجدد
              </button>
              
              
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-4 right-4 w-8 h-8 bg-red-100 rounded-full opacity-50"></div>
        <div className="absolute bottom-4 left-4 w-12 h-12 bg-blue-100 rounded-full opacity-30"></div>
      </div>
    </div>
  );
};

export default PaymentFailed;