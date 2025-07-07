import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import bannerImage from "../../assets/img/banner10.png";
import ButtonCom from "../button/ButtonCom";
import Container from "../container/Container";
import { FaWrench, FaUser } from "react-icons/fa";
import backbanner from "../../assets/img/bannerback1.webp";
import mobileBanner from "../../assets/img/mobileBanner.jpg";
import arrow from "../../assets/img/arrow.png";
import { FaCalculator, FaTools, FaClipboardCheck } from "react-icons/fa";
import { SiGoogleforms } from "react-icons/si";
import OrderIcon from "../button/OrderIcon";

const Banner = () => {
  const [bgImage, setBgImage] = useState(mobileBanner);

  useEffect(() => {
    const updateBackground = () => {
      setBgImage(window.innerWidth < 768 ? mobileBanner : backbanner);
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
        <div
          className="relative z-10 flex flex-col md:flex-row-reverse items-center justify-between gap-10 lg:gap-14"
          data-aos="fade-up"
        >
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
            {/* <span className="font-custom md:text-right text-secondary mb-6 border-b border-secondary border-opacity-50 inline-block">
            طرح تعویض موتورهای فرسوده کولر آبی            </span> */}
            <h1 className="font-custom md:text-right text-2xl sm:text-4xl font-extrabold text-gray-100 mb-6">
              معرفی طرح تعویض ایکول
            </h1>
            <p className="font-custom md:text-right text-gray-300 mb-8 leading-relaxed text-justify">
              در طرح تعویض ایکول بدون نیاز به خرید کولر جدید، به راحتی می‌توانید
              با پرداخت کمترین هزینه موتور قدیمی و پرمصرف کولر آبی را با یک
              موتور پیشرفته و کم‌مصرف (BLDC) عوض کنید.
            </p>
          </div>
          {/* دکمه‌ها + فلش */}

          <div className="w-full md:w-1/6 md:mt-[-100px] flex flex-col justify-end items-center gap-8 md:gap-4 mt-8">
            {/* فلش فقط در دسکتاپ */}
            <img
              src={arrow}
              alt="arrow"
              className="w-16 mb-2 hidden md:block"
              loading="lazy"
            />
            <div className="grid grid-cols-2 md:grid-cols-1 gap-4 w-full">
              <NavLink to="/repair" className="w-full">
                <ButtonCom className="glowing-button !font-light text-white text-xs md:text-xs lg:!text-xs py-2.5 px-5 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 w-full">
                  <span className="flex items-center justify-center gap-2">
                    <OrderIcon className="w-4 h-4" />
                    ثبت سفارش
                  </span>
                </ButtonCom>
              </NavLink>
              <NavLink to="/loginU" className="w-full">
                <ButtonCom className="glowing-button !font-light text-white text-xs md:text-xs lg:!text-xs py-2.5 px-5 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 w-full">
                  <span className="flex items-center justify-center gap-2">
                    <FaClipboardCheck className="text-base" />
                    پیگیری سفارش{" "}
                  </span>
                </ButtonCom>
              </NavLink>

              <NavLink to="/paymentguide" className="w-full">
                <ButtonCom className="glowing-button !font-light text-white text-xs md:text-xs lg:!text-xs py-2.5 px-5 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 w-full">
                  <span className="flex items-center justify-center gap-2">
                    <FaCalculator className="text-base" />
                    محاسبه‌گر آنلاین
                  </span>
                </ButtonCom>
              </NavLink>

              <NavLink to="/technician" className="w-full">
                <ButtonCom className="glowing-button !font-light text-white text-xs md:text-xs lg:!text-xs py-2.5 px-5 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 w-full">
                  <span className="flex items-center justify-center gap-2">
                    <FaTools className="text-base" />
                    پنل نصاب
                  </span>
                </ButtonCom>
              </NavLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Banner;
