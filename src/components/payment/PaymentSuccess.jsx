import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";


const PaymentSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const formData = location.state?.formData || {}; // دریافت اطلاعات از `state`


  //بعدا روشنش کن

//   useEffect(() => {
//     const confirmPayment = async () => {
//       try {
//         const response = await axios.post("http://localhost:8000/confirm-payment", {
//           transactionId: formData.transactionId, //  ارسال ID تراکنش
//         });
  
//         console.log(" پرداخت تأیید شد:", response.data);
//       } catch (err) {
//         console.error(" خطا در تأیید پرداخت:", err);
//       }
//     };
  
//     confirmPayment();
//   }, [formData.transactionId]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-green-100 to-white p-6">
      <div className="bg-white p-8 rounded-lg shadow-xl text-center max-w-md w-full border-t-4 border-green-500">
        {/* آیکون انیمیشنی پرداخت موفق */}
        <div className="flex justify-center mb-4">
          <FaCheckCircle className="text-green-500 text-6xl animate-bounce" />
        </div>

        {/* تیتر و پیام موفقیت‌آمیز */}
        <h2 className="text-2xl font-bold text-gray-800 mb-2">پرداخت موفق!</h2>
        <p className="text-gray-600 mb-4">
          پرداخت شما با موفقیت انجام شد. همکاران ما در اولین فرصت با شما تماس خواهند گرفت. 
        </p>

        {/* نمایش اطلاعات ثبت‌شده */}
        <div className="bg-gray-50 p-4 rounded-lg shadow-inner text-gray-800 text-right text-sm border border-gray-200">
          <p><span className="font-semibold"> نام و نام خانوادگی:</span> {formData.firstName} {formData.lastName}</p>
          <p><span className="font-semibold"> شماره تماس:</span> {formData.phone}</p>
          <p><span className="font-semibold"> آدرس:</span> {formData.address}</p>
          <p><span className="font-semibold">زمان انتخابی شما:</span> <span className="text-blue-600 font-semibold">{formData.selectedTime}</span></p>
          {/* <p><span className="font-semibold"> کولر انتخابی:</span> {formData.coolerType}</p> */}
          <p><span className="font-semibold"> مبلغ پرداخت شده:</span> <span className="text-green-600 font-bold">{formData.totalPrice?.toLocaleString()} تومان</span></p>
        </div>

        {/* پیام تکمیلی */}
        <p className="text-sm text-gray-500 mt-4">
          در صورت نیاز به اطلاعات بیشتر، لطفاً با پشتیبانی تماس بگیرید.
        </p>

        {/* دکمه بازگشت به صفحه اصلی */}
        <button
          onClick={() => navigate("/")}
          className="mt-6 px-6 py-2 bg-green-500 text-white rounded-md shadow-md hover:bg-green-600 transition"
        >
          بازگشت به صفحه اصلی
        </button>
      </div>
    </div>
  );
};

export default PaymentSuccess;
