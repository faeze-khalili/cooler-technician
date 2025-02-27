import React, { useState } from "react";
import bannerImage from "../../assets/img/banner1.png"; // تصویر اصلی
import bannerback from "../../assets/img/1.jpg"; // پس‌زمینه
import img1 from "../../assets/img/small1.png"; // تصویر کوچک ۱
import img2 from "../../assets/img/small2.png"; // تصویر کوچک ۲
import img3 from "../../assets/img/small3.png"; // تصویر کوچک ۳
import img4 from "../../assets/img/small4.png"; // تصویر کوچک ۴
import ButtonCom from "../button/ButtonCom";
import Container from "../container/Container";
import { FaWrench, FaUser } from "react-icons/fa";
import { Link } from "react-router-dom";

const Banner = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // تابع برای گرفتن موقعیت موس
  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    setMousePos({ x: clientX, y: clientY });
  };
  return (
    <div>
      <section
        className="relative mt-[-100px] flex items-center justify-center py-32 px-4 sm:px-6 lg:px-8 bg-opacity-100 md:min-h-screen"
        style={{
          backgroundImage: `url(${bannerback})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          loading: "lazy",

        }}
      >
        <Container>
          <div className="flex flex-wrap items-center justify-between mx-auto">
            {/* متن و دکمه‌ها */}
            <div className="w-full md:w-1/2 text-center md:text-right">
              <span className="font-custom text-secondary mb-6 border-b border-secondary border-opacity-50 inline-block">
                پردازش داده‌های بزرگ ویژن تقدیم می‌کند...
              </span>
              <h1 className="font-custom text-2xl sm:text-4xl font-extrabold text-gray-100 mb-6">
                طرح بزرگ تعویض موتور کولرهای ارج
              </h1>
              <p className="font-custom text-gray-300 mb-8 leading-relaxed">
                در این طرح با قیمتی باورنکردنی و به‌صورت نقد و اقساط می‌توانید اقدام به تعویض کولرهای خود نمایید.
                با شرکت در این طرح، بازدهی کولرهای خود را افزایش داده و با قبض‌های نجومی خداحافظی می‌کنید.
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
            <div className="relative w-full md:w-1/2 flex justify-center md:justify-end mt-10 md:mt-0">
            <div className="relative" onMouseMove={handleMouseMove}>
            <img
                  src={bannerImage}
                  alt="Main"
                  loading="lazy"
                  className="max-w-xs sm:max-w-sm md:max-w-md w-full object-cover rounded-lg"
                  style={{
                    transform: `translate(${(mousePos.x * -0.02)}px, ${(mousePos.y * -0.02)}px)`,
                  }}
                />

                <div className="md:flex absolute inset-0 justify-center items-center">
                  <div className="w-full h-full flex justify-center items-center relative">
                    <img
                      src={img1}
                      alt="Small 1"
                      loading="lazy"
                      className="animate-float w-20 h-20 md:w-28 md:h-28 absolute top-[-10px] left-[-10px] transform translate-x-[-50%] translate-y-[-45%]"
                      style={{
                        transform: `translate(${(mousePos.x * -0.02)}px, ${(mousePos.y * -0.02)}px)`,
                      }}
                    />
                    <img
                      src={img2}
                      alt="Small 2"
                      loading="lazy"
                      className="animate-float w-20 h-20 md:w-28 md:h-28 absolute top-[-10px] right-[-10px] transform translate-x-[50%] translate-y-[-50%]"
                      style={{
                        transform: `translate(${(mousePos.x * -0.02)}px, ${(mousePos.y * -0.02)}px)`,
                      }}
                    />
                    <img
                      src={img3}
                      alt="Small 3"
                      loading="lazy"
                      className="animate-float w-20 h-20 md:w-28 md:h-28 absolute bottom-[-10px] left-[-10px] transform translate-x-[-50%] translate-y-[50%]"
                      style={{
                        transform: `translate(${(mousePos.x * -0.02)}px, ${(mousePos.y * -0.02)}px)`,
                      }}
                    />
                    <img
                      src={img4}
                      alt="Small 4"
                      loading="lazy"
                      className="animate-float w-20 h-20 md:w-28 md:h-28 absolute bottom-[-10px] right-[-10px] transform translate-x-[50%] translate-y-[50%]"
                      style={{
                        transform: `translate(${(mousePos.x * -0.2)}px, ${(mousePos.y * -0.2)}px)`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Banner;
