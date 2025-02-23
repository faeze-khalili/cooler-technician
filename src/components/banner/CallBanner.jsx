import React from "react";
import Container from "../container/Container";
import repairman from "../../assets/img/call.webp";
import { FaCheckCircle, FaPhoneAlt } from "react-icons/fa";

const features = [
  "مشاوره خرید ",
  "گفتگو آنلاین",
  "رصد فرآیند خرید",
  "گارانتی محصول",
  "انجام هماهنگی ها",
  "تجربه ای عالی",
];

const PromoBanner = () => {
  return (
    <Container>
      <div className="w-full flex flex-col md:flex-row justify-center items-center px-4 py-6 rounded-md bg-gradient-to-r from-blue-950 to-blue-900 shadow-lg border-2 border-white">
        <div className="w-full relative flex flex-col border-2 border-white md:flex-row items-center p-6 gap-8">

          {/* ✅ سکشن اطلاعات و تماس */}
          <div className="w-full md:w-2/3 text-white flex flex-col items-center md:items-start">
            <h2 className="text-2xl md:text-3xl font-bold text-blue-400 text-center md:text-right">
              پشتیبانی حرفه‌ای برای انجام فرآیندهای خرید تا نصب
            </h2>
            <p className="mt-2 text-gray-300 text-center md:text-right">
              برای ایجاد تجربه لذت‌بخش میزبانی، با پشتیبانی حرفه‌ای در کنارتان
              هستیم!
            </p>

            {/* ✅ لیست ویژگی‌ها */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-6 w-full">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-reverse space-x-2"
                >
                  <FaCheckCircle className="text-blue-400 text-lg" />
                  <span className="text-sm md:text-base">{feature}</span>
                </div>
              ))}
            </div>

            {/* ✅ بخش تماس */}
            <div className="flex flex-col md:flex-row items-center justify-center md:justify-start mt-6 gap-4">
              <div className="flex items-center space-x-reverse space-x-2 bg-[#14153D] px-6 py-3 rounded-lg">
                <span className="text-lg font-bold">021-123456789</span>
                <FaPhoneAlt className="text-secondary text-xl" />
              </div>
            </div>
            
          </div>
          <div className="w-full md:w-1/3 flex justify-center">
            <img
              src={repairman}
              alt="Business Growth"
              className="hidden md:block w-[300px] md:w-[300px] lg:w-[350px] absolute bottom-0 left-0 drop-shadow-lg overflow-visible"
            />
          </div>
        </div>
      </div>
    </Container>
  );
};

export default PromoBanner;
