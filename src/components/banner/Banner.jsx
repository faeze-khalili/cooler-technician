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
import ImageSlider from "./ImageSlider";
import Slider1 from "../../assets/img/Slider1.webp";
import Slider2 from "../../assets/img/Slider2.webp";
import Slider3 from "../../assets/img/Slider3.webp";
import Slider4 from "../../assets/img/Slider4.webp";
import Back from "../../assets/img/slider5.webp";

const Banner = () => {
  const [bgImage, setBgImage] = useState(mobileBanner);

  const sliderImages = [
    {
      src: Slider1,
      alt: "ecoool motor - تصویر اول",
    },
    {
      src: Slider2,
      alt: "ecoool motor - تصویر دوم",
    },
    {
      src: Slider3,
      alt: "ecoool motor - تصویر سوم",
    },
    {
      src: Slider4,
      alt: "ecoool motor - تصویر چهارم",
    },
  ];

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
      className="relative flex items-center justify-center mt-[-100px] py-16 px-4 sm:px-6 lg:px-16 bg-opacity-100 min-h-[600px] sm:min-h-[700px] lg:min-h-screen w-full bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <Container>
        <div
          className="relative mt-[50px] z-10 flex flex-col lg:flex-row-reverse items-center justify-between gap-10 lg:gap-14"
          data-aos="fade-up"
        >
          {/* تصویر */}
          <div className="w-full lg:w-2/6 flex justify-center lg:justify-end"
               >
            {/* <img
              src={bannerImage}
              alt="ecoool motor"
              loading="lazy"
              className="w-64 sm:w-80 lg:w-96 object-contain"
            /> */}

            <div className="p-0"
             style={{
                  backgroundImage: `url(${Back})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                  Height: "320px",
                  widows: "320px",
                }}>
            
          
            <ImageSlider
              images={sliderImages}
              autoSlide={true}
              slideInterval={4000}
              className="w-80 object-contain"
            />
          </div>

          </div>
          {/* متن */}
          <div className="w-full lg:w-3/6 text-center lg:text-right ">
            {/* <span className="font-custom lg:text-right text-secondary mb-6 border-b border-secondary border-opacity-50 inline-block">
            طرح تعویض موتورهای فرسوده کولر آبی            </span> */}
            <h1 className="font-custom lg:text-right text-2xl sm:text-4xl font-extrabold text-gray-100 mb-6">
              معرفی طرح تعویض ایکول
            </h1>
            <p className="font-custom lg:text-right text-gray-300 mb-8 leading-relaxed text-justify">
              در طرح تعویض ایکول بدون نیاز به خرید کولر جدید، به راحتی می‌توانید
              با پرداخت کمترین هزینه موتور قدیمی و پرمصرف کولر آبی را با یک
              موتور پیشرفته و کم‌مصرف (BLDC) عوض کنید.
            </p>
          </div>
          {/* دکمه‌ها + فلش */}

          <div className="w-full lg:w-1/6 lg:mt-[-100px] flex flex-col justify-end items-center gap-8 lg:gap-4 mt-8">
            {/* فلش فقط در دسکتاپ */}
            <img
              src={arrow}
              alt="arrow"
              className="w-16 mb-2 hidden lg:block"
              loading="lazy"
            />
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-4 w-full">
              <NavLink to="/repair" className="w-full">
                <ButtonCom className="glowing-button !font-light text-white text-xs lg:!text-xs py-2.5 px-5 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 w-full">
                  <span className="flex items-center justify-center gap-2">
                    <OrderIcon className="w-4 h-4" />
                    ثبت سفارش
                  </span>
                </ButtonCom>
              </NavLink>
              <NavLink to="/login-customer" className="w-full">
                <ButtonCom className="glowing-button !font-light text-white text-xs lg:!text-xs py-2.5 px-5 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 w-full">
                  <span className="flex items-center justify-center gap-2">
                    <FaClipboardCheck className="text-base" />
                    پیگیری سفارش{" "}
                  </span>
                </ButtonCom>
              </NavLink>

              <NavLink to="/paymentguide" className="w-full">
                <ButtonCom className="glowing-button !font-light text-white text-xs lg:!text-xs py-2.5 px-5 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 w-full">
                  <span className="flex items-center justify-center gap-2">
                    <FaCalculator className="text-base" />
                    محاسبه‌گر آنلاین
                  </span>
                </ButtonCom>
              </NavLink>

              <NavLink to="/login-technician" className="w-full">
                <ButtonCom className="glowing-button !font-light text-white text-xs lg:!text-xs py-2.5 px-5 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 w-full">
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