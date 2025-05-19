import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import bannerImage from "../../assets/img/banner10.png";
import ButtonCom from "../button/ButtonCom";
import Container from "../container/Container";
import { FaWrench, FaUser } from "react-icons/fa";
import backbanner from "../../assets/img/backbanner1.jpg";
import mobileBanner from "../../assets/img/mobileBanner.jpg";
import arrow from "../../assets/img/arrow.png";
import {FaCalculator, FaTools, FaClipboardCheck} from
"react-icons/fa";

const Banner = () => {
  const [bgImage, setBgImage] = useState(mobileBanner);

  useEffect(() => {
    const updateBackground = () => {
      setBgImage(window.innerWidth < 640 ? mobileBanner : backbanner);
    };

    updateBackground();
    window.addEventListener("resize", updateBackground);
    return () => window.removeEventListener("resize", updateBackground);
  }, []);

  return (
    <section
      className="relative flex items-center justify-center mt-[-100px] py-24 px-4 sm:px-6 lg:px-16 bg-opacity-100 min-h-[600px] sm:min-h-[700px] md:min-h-screen w-full bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <Container>
        <div className="relative z-10 flex flex-col md:flex-row-reverse items-center justify-between gap-10">
          {/* تصویر */}
          <div className="w-full md:w-2/6 flex justify-center md:justify-end">
            <img
              src={bannerImage}
              alt="ecoool motor"
              loading="lazy"
              className="w-64 sm:w-80 md:w-96 object-contain"
            />
          </div>
          {/* متن */}
          <div className="w-full md:w-3/6 text-center md:text-right ">
            <span className="font-custom md:text-right text-secondary mb-6 border-b border-secondary border-opacity-50 inline-block">
              طرح تعویض موتورکولرهای فرسوده
            </span>
            <h1 className="font-custom md:text-right text-2xl sm:text-4xl font-extrabold text-gray-100 mb-6">
              طرح تعویض ایکول
            </h1>
            <p className="font-custom md:text-right text-gray-300 mb-8 leading-relaxed">
              در طرح تعویض ایکول بدون نیاز به خرید کولر جدید، به راحتی می‌توانید
              با پرداخت کمترین هزینه موتور قدیمی و پرمصرف کولر آبی را با یک
              موتور پیشرفته و کم‌مصرف (BLDC) عوض کنید.
            </p>
          </div>
          {/* دکمه‌ها + فلش */}
         
          <div className="w-full md:w-1/6 md:mt-[-100px] flex flex-col justify-end items-center gap-4 mt-8">
            {/* فلش فقط در دسکتاپ */}
            <img src={arrow} alt="arrow" className="w-16 mb-2 hidden md:block" />

            <NavLink to="/calculator" className="w-full">
              <ButtonCom className="glowing-button text-white text-xs sm:text-sm md:text-base font-bold py-2.5 px-5 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 w-full">
                <span className="flex items-center justify-center gap-2">
                  <FaCalculator className="text-sm sm:text-base" />
                  محاسبه‌گر آنلاین
                </span>
              </ButtonCom>
            </NavLink>

            <NavLink to="/installer-panel" className="w-full">
              <ButtonCom className="glowing-button text-white text-xs sm:text-sm md:text-base font-bold py-2.5 px-5 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 w-full">
                <span className="flex items-center justify-center gap-2">
                  <FaTools className="text-sm sm:text-base" />
                  پنل نصاب
                </span>
              </ButtonCom>
            </NavLink>

            <NavLink to="/order-tracking" className="w-full">
              <ButtonCom className="glowing-button text-white text-xs sm:text-sm md:text-base font-bold py-2.5 px-5 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 w-full">
                <span className="flex items-center justify-center gap-2">
                  <FaClipboardCheck className="text-sm sm:text-base" />
                  ثبت / پیگیری 
                </span>
              </ButtonCom>
            </NavLink>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Banner;
