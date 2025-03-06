import React from "react";
import Container from "../container/Container";
import { FaCheckCircle, FaPhoneAlt } from "react-icons/fa";
import Button from "../button/ButtonCom";

const PromoBanner = ({ title, description, features, image, phone }) => {
  return (
    <Container>
      <div className="w-full flex flex-col md:flex-row justify-center px-4 py-6 md:p-8 rounded-md bg-gradient-to-r from-blue-950 to-blue-900 shadow-lg border-2 border-white">
        <div className="relative w-full flex flex-col border-2 border-white md:flex-row items-center p-6 gap-8">
          {/* ✅ تصویر سمت راست (در موبایل بالا قرار می‌گیرد) */}
          <div className="hidden md:flex w-full md:w-1/3 justify-center overflow-visible">
            <img
              src={image}
              alt="Business Growth"
              className="w-[300px] md:w-[300px] lg:w-[350px] absolute bottom-0 right-0 drop-shadow-lg overflow-visible"
              loading="lazy"
              width="400"
              height="300"
            />
          </div>

          {/* ✅ متن و اطلاعات */}
          <div className="w-full md:w-2/3 text-white flex flex-col items-center md:items-start">
            <h2 className="text-2xl md:text-3xl font-bold text-blue-400 text-center md:text-right">
              {title}
            </h2>
            <p className="mt-2 text-gray-300 text-center md:text-right">
              {description}
            </p>

            {/* ✅ لیست ویژگی‌ها */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-6 w-full">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-reverse space-x-2"
                >
                  <FaCheckCircle className="text-blue-400 text-lg" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            {/* ✅ بخش تماس و دکمه ثبت نام */}
            <div className="flex flex-col md:flex-row items-center justify-between md:justify-start mt-6 gap-4">
              <div className="flex items-center space-x-reverse space-x-2 bg-[#14153D] px-6 py-3 rounded-lg">
                <span className="text-lg font-bold">{phone}</span>
                <FaPhoneAlt className="text-secondary text-xl" />
              </div>
              <div className="flex items-center space-x-reverse space-x-2 bg-[#14153D] px-6 py-3 rounded-lg">
                <span className="text-lg font-bold">{phone}</span>
                <FaPhoneAlt className="text-secondary text-xl" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default PromoBanner;
