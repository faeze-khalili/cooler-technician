import React from "react";
import Container from "../container/Container";
import repairman from "../../assets/img/call.webp";
import { FaCheckCircle, FaPhoneAlt } from "react-icons/fa";

const features = [
  "مشاوره خرید ",
  "گفتگو آنلاین",
  "رصد فرآیند خرید تا نصب",
  "گارانتی محصول",
  "انجام هماهنگی های لازم",
  "تجربه ای عالی"
];

const PromoBanner = () => {
  return (
    <Container>
      <div className="w-full relative flex justify-center px-4 py-8 rounded-md bg-gradient-to-r from-blue-950 to-blue-900 shadow-lg">
        <div className="w-full border-2 border-white rounded-md text-white shadow-xl flex flex-col md:flex-row items-center p-6 md:p-10 relative">
          {/* سکشن اطلاعات و دکمه‌ها */}
          <div className="flex-1 w-2/3 text-center md:text-right space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-blue-400">
پشتیبانی  حرفه ای برای انجام فرآیند های خرید تا نصب            </h2>
            <p className="mt-2 text-gray-300">
              برای ایجاد تجربه لذت‌بخش میزبانی، با پشتیبانی حرفه ای در کنارتان
              هستیم!
            </p>

            {/* لیست ویژگی‌ها */}
            <div className="w-2/3 grid grid-cols-1 sm:grid-cols-3 gap-2 mt-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-reverse space-x-2 justify-start"
                >
                  <FaCheckCircle className="text-blue-400 text-lg" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            {/* بخش تماس */}
            <div className="flex flex-col md:flex-row items-center justify-center md:justify-center mt-8 gap-4">
              {/* شماره تماس */}
              <div className="flex items-center space-x-reverse space-x-2 bg-[#14153D] px-6 py-3 rounded-lg">
                <span className="text-lg font-bold">021-123456789</span>
                <FaPhoneAlt className="text-secondary text-xl" />
              </div>
            </div>
          </div>
        </div>
        {/* تصویر سمت راست - مخفی در موبایل */}
        <div className="hidden sm:flex flex-1 justify-center md:justify-start overflow-visible">
          <img
            src={repairman}
            alt="Business Growth"
            className="w-[250px] md:w-[300px] lg:w-[400px] md:absolute md:bottom-0 md:left-0 drop-shadow-lg"
          />
        </div>
      </div>
    </Container>
  );
};

export default PromoBanner;
