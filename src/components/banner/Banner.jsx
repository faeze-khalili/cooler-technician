import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import bannerImage from "../../assets/img/banner1.webp"; // تصویر اصلی
import bannerback from "../../assets/img/1.webp"; // پس‌زمینه
import img1 from "../../assets/img/small1.webp"; // تصویر کوچک ۱
import img2 from "../../assets/img/small2.webp"; // تصویر کوچک ۲
import img3 from "../../assets/img/small3.webp"; // تصویر کوچک ۳
import img4 from "../../assets/img/small4.webp"; // تصویر کوچک ۴
import ButtonCom from "../button/ButtonCom";
import Container from "../container/Container";
import { FaWrench, FaUser } from "react-icons/fa";

const Banner = () => {
  const mousePos = useRef({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    mousePos.current = { x: clientX, y: clientY };
  };

  return (
    <>
      {/* 🔥 Preload تصاویر پس‌زمینه و اصلی */}
      <link rel="preload" as="image" href={bannerback} />
      <link rel="preload" as="image" href={bannerImage} />

      <section
        className="relative mt-[-100px] flex items-center justify-center py-32 px-4 sm:px-6 lg:px-8 bg-opacity-100 md:min-h-screen sm:flex"
        style={{
          backgroundImage: `url(${bannerback})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          minHeight: "600px",
          width: "100%",
        }}
      >
        <Container>
          <div
            className="flex flex-wrap items-center justify-between mx-auto"
            data-aos="fade-up"
          >
            {/* متن و دکمه‌ها */}
            <div className="w-full md:w-1/2 text-center md:text-right">
              <span className="font-custom text-secondary mb-6 border-b border-secondary border-opacity-50 inline-block">
                پردازش داده‌های بزرگ ویژن تقدیم می‌کند...
              </span>
              <h1 className="font-custom text-2xl sm:text-4xl font-extrabold text-gray-100 mb-6">
                طرح بزرگ تعویض موتور کولرهای ارج
              </h1>
              <p className="font-custom text-gray-300 mb-8 leading-relaxed">
                در این طرح با قیمتی باورنکردنی و به‌صورت نقد و اقساط می‌توانید
                اقدام به تعویض کولرهای خود نمایید. با شرکت در این طرح، بازدهی
                کولرهای خود را افزایش داده و با قبض‌های نجومی خداحافظی می‌کنید.
              </p>

              {/* دکمه‌ها */}
              <div className="flex flex-col sm:flex-row justify-center md:justify-start items-center gap-4">
                <Link to="/repair" className="w-full sm:w-3/6 min-w-[200px]">
                  <ButtonCom className="w-full flex items-center justify-center gap-2 px-6 py-3 text-white rounded-lg shadow-md hover:border-blue-100 hover:text-secondary transition">
                    <FaWrench className="text-lg hover:text-secondary" />
                    <span>درخواست تعویض موتور کولر</span>
                  </ButtonCom>
                </Link>
                <Link to="/register" className="w-full sm:w-3/6 min-w-[200px]">
                  <ButtonCom className="w-full flex items-center justify-center gap-2 text-white px-6 py-3 rounded-lg shadow-md hover:border-blue-100 hover:text-secondary transition">
                    <FaUser className="text-lg hover:text-secondary" />
                    <span>ثبت نام سرویس کاران</span>
                  </ButtonCom>
                </Link>
              </div>
            </div>

            {/* تصویر اصلی + تصاویر کوچکتر */}
            <div
              className="relative w-full md:w-1/2 flex justify-center md:justify-end mt-10 md:mt-0"
              data-aos="fade-up"
            >
              <div className="relative" onMouseMove={handleMouseMove}>
                <img
                  src={bannerImage}
                  alt="Main"
                  loading="lazy"
                  width="400"
                  height="300"
                  className="max-w-xs sm:max-w-sm md:max-w-md w-full object-cover rounded-lg"
                  style={{
                    transform: `translate(${mousePos.current.x * -0.02}px, ${
                      mousePos.current.y * -0.02
                    }px)`,
                  }}
                />

                <div className="md:flex absolute inset-0 justify-center items-center">
                  <div className="w-full h-full flex justify-center items-center relative">
                    {[img1, img2, img3, img4].map((img, index) => (
                      <img
                        key={index}
                        src={img}
                        alt={`Small ${index + 1}`}
                        loading="lazy"
                        width="112"
                        height="112"
                        className={`animate-float w-20 h-20 md:w-28 md:h-28 absolute ${
                          index === 0
                            ? "top-[-10px] left-[-10px] transform translate-x-[-50%] translate-y-[-45%]"
                            : index === 1
                            ? "top-[-10px] right-[-10px] transform translate-x-[50%] translate-y-[-50%]"
                            : index === 2
                            ? "bottom-[-10px] left-[-10px] transform translate-x-[-50%] translate-y-[50%]"
                            : "bottom-[-10px] right-[-10px] transform translate-x-[50%] translate-y-[50%]"
                        }`}
                        style={{
                          transform: `translate(${
                            mousePos.current.x * -0.02
                          }px, ${mousePos.current.y * -0.02}px)`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default Banner;
