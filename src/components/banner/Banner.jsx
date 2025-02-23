import React from "react";
import bannerImage from "../../assets/img/banner1.png"; // مسیر تصویر
import cooler from "../../assets/img/cooler.png"; // مسیر تصویر

import bannerback from "../../assets/img/1.png";
import ButtonCom from "../button/ButtonCom";
import Container from "../container/Container";
import { FaWrench, FaUser } from "react-icons/fa";
import { Link } from "react-router-dom";

const Banner = () => {
  return (
    <div>
      <section
        className="bg-bannerback mt-[-100px] flex items-center justify-center py-48 px-1 sm:px-6 lg:px-8 bg-opacity-100 md:min-h-screen"
        style={{
          backgroundImage: `url(${bannerback})`, // تصویر پس‌زمینه
          backgroundSize: "cover",
          backgroundPosition: "right",
        }}
      >
        <Container>
          <div className="mx-10 my-1">
            <div className="container mx-auto flex justify-between content-center flex-col md:flex-row items-center gap-4">
              {/* تصویر در سمت چپ */}
              <div className="relative w-0 md:w-1/2  mb-2 md:mb-0 md:mr-8 md:block">
                {/* <img
                  src={bannerImage}
                  alt="Background"
                  className="max-w-lg w-full h-full object-cover rounded-lg z-10"
                /> */}
              </div>

              {/* متن و دکمه در سمت راست */}
              <div className="text-center w-full md:text-right order-last md:order-first md:w-1/2">
                <span className="font-custom text-secondary mb-8 border-b border-secondary border-opacity-50 inline-block">
                  پردازش داده‌های بزرگ ویژن تقدیم می‌کند...
                </span>
                <h1 className="font-custom text-2xl sm:text-4xl font-extrabold text-gray-100 mb-10">
                  طرح بزرگ تعویض موتور کولرهای ارج
                </h1>
                <p className="font-custom text-justify text-gray-300 mb-10">
                  در این طرح با قیمتی باورنکردنی و به‌صورت نقد و اقساط می‌توانید
                  اقدام به تعویض کولرهای خود نمایید. با شرکت در این طرح، بازدهی
                  کولرهای خود را افزایش داده و با قبض‌های نجومی خداحافظی
                  می‌کنید.
                </p>

                {/* دکمه‌ها */}
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4 w-full">
                  <Link to="/repair" className="w-full sm:w-3/6 min-w-[200px]">
                    <ButtonCom className="w-full flex items-center justify-center gap-2 px-6 py-3 text-white rounded-lg shadow-md hover:border-blue-100 hover:text-secondary  transition whitespace-nowrap">
                      <FaWrench className="text-lg hover:text-secondary" />
                      <span>درخواست تعویض موتور کولر</span>
                    </ButtonCom>
                  </Link>
                  <Link to="/register" className="w-full sm:w-3/6 min-w-[200px]">
                    <ButtonCom className="w-full flex items-center justify-center gap-2 text-white px-6 py-3 rounded-lg shadow-md hover:border-blue-100 hover:text-secondary transition whitespace-nowrap">
                      <FaUser className="text-lg hover:text-secondary" />
                      <span>ثبت نام سرویس کاران</span>
                    </ButtonCom>
                  </Link>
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
