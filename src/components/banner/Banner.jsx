import React from "react";
import bannerImage from "../../assets/img/banner-image.png"; // مسیر تصویر
import bannerback from "../../assets/img/back.jpg";
import ButtonCom from "../button/ButtonCom";
import Container from "../container/Container";
import { FaWrench } from "react-icons/fa";
import { Link } from "react-router-dom";

const Banner = () => {
  return (
    <div>
      <section
        className="bg-bannerback py-10 px-4 sm:px-6 lg:px-8 bg-opacity-55"
        // style={{
        //   backgroundImage: `url(${bannerback})`, // تصویر پس‌زمینه
        //   backgroundSize: "cover",
        //   backgroundPosition: "center",
        // }}
      >
        <Container>
          <div className="mx-12">
            <div className="container mx-auto flex justify-between flex-col md:flex-row items-center gap-10">
              {/* تصویر در سمت چپ */}
              <div className="flex-shrink-0 mb-6 md:mb-0 md:mr-8">
                <img
                  src={bannerImage}
                  alt="Cooler Repair"
                  className="w-full max-w-sm object-cover rounded-lg"
                />
              </div>

              {/* متن و دکمه در سمت راست */}
              <div className="text-center md:text-right order-last md:order-first">
                <span className="font-custom text-secondary mb-8 border-b border-secondary border-opacity-50 inline-block">
                  پردازش داده های بزرگ ویژن تقدیم می کند...
                </span>
                <h1 className="font-custom text-4xl sm:text-4xl font-extrabold text-blue-950 mb-10">
                  تعمیرات کولر خود را به ما بسپارید...
                </h1>
                <p className="font-custom text-gray-600 mb-10">
                  با استفاده از اپلیکیشن ما می‌توانید نقد و اقساط اقدام به
                  تعمیرات اساسی کولر خود نمایید. راه‌اندازی و طراحی وب، قلب تپنده کسب‌و‌کارها در عصر امروز است. با استفاده از سایت می‌توانید کسب‌و‌کار و چرخه درآمدی خود را چندین برابر کنید و به‌سرعت از رقیبان خود پیشی بگیرید. رسام با ارائه خدمات حرفه‌ای طراحی وب آماده همکاری برای رشد و بهبود کسب‌و‌کار شماست.
                </p>
                <div className="flex justify-center md:justify-start">
                  <Link to="/repair">
                    <ButtonCom>
                      <FaWrench className="text-lg hover:text-secondary" />
                      <span>درخواست تعمیر</span>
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
