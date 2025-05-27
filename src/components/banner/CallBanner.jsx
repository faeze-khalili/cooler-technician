import React from "react";
import Container from "../container/Container";
import repairman from "../../assets/img/call.webp";
import { FaCheckCircle, FaPhoneAlt } from "react-icons/fa";

// const features = [
//   "مشاوره خرید ",
//   "گفتگو آنلاین",
//   "رصد فرآیند خرید",
//   "گارانتی محصول",
//   "انجام هماهنگی ها",
//   "تجربه ای عالی",
// ];

const PromoBanner = () => {
  return (
    <Container>
      <div className="max-w-6xl mt-10 flex flex-col md:flex-row justify-center items-center px-4 py-6 rounded-md bg-gradient-to-r from-blue-950 to-blue-900 shadow-lg border-2 border-white">
        <div className="w-full relative flex flex-col border-2 border-white md:flex-row items-center p-6 gap-8">
          {/* ✅ سکشن اطلاعات و تماس */}
          <div className="w-full md:w-2/3 text-white flex flex-col items-center md:items-start">
            <h2 className="text-2xl md:text-3xl font-bold text-blue-400 text-center md:text-right">
              پشتیبانی آنلاین{" "}
            </h2>
            <p className="mt-2 text-gray-300 text-center md:text-right">
              تیم پشتیبانی آنلاین ایکول از لحظه انتخاب تا نصب و خدمات پس از
              فروش، همراهی مطمئن و همیشگی برای شما خواهند بود.
            </p>

            {/* ✅ لیست ویژگی‌ها */}
            {/* <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-6 w-full">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-reverse space-x-2"
                >
                  <FaCheckCircle className="text-blue-400 text-lg" />
                  <span className="text-sm md:text-base">{feature}</span>
                </div>
              ))}
            </div> */}

            {/* ✅ بخش تماس */}
            <div className="flex flex-col md:flex-row items-center justify-center md:justify-start mt-6 gap-4">
              <span>مرکز تماس طرح ایکول:</span>
              <a href="tel:02144565496" className="inline-block">
                <div className="flex items-center space-x-reverse space-x-2 bg-[#14153D] px-6 py-3 rounded-lg hover:bg-[#1c1d4f] transition">
                  <span className="text-lg font-bold text-white">
                    021-44565495
                  </span>
                  <FaPhoneAlt className="text-secondary text-xl" />
                </div>
              </a>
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
