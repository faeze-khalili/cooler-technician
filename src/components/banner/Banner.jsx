import React from "react";
import bannerImage from "../../assets/img/banner-image.png"; // مسیر تصویر
import Container from "../container/Container";
 

const Banner = () => {
  return (
    <Container>

    <section className="bg-gray-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto flex flex-col md:flex-row items-center">
        {/* تصویر در سمت چپ */}
        <div className="flex-shrink-0 mb-6 md:mb-0 md:mr-8">
          <img
            src={bannerImage}
            alt="Cooler Repair"
            className="w-full max-w-sm object-cover rounded-lg shadow-lg"
          />
        </div>

        {/* متن و دکمه در سمت راست */}
        <div className="text-center md:text-left">
          <h1 className="font-custom text-3xl sm:text-4xl font-bold text-gray-800 mb-4 text-right">
            تعمیرات کولر خود را به ما بسپارید.
          </h1>
          <p className="font-custom text-gray-600 mb-6 text-right">
            با استفاده از اپلیکیشن ما می‌توانید نقد و اقساط اقدام به تعمیرات اساسی کولر خود نمایید.
          </p>
          <button className="px-6 py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition">
            درخواست تعمیر
          </button>
        </div>
      </div>
    </section>
    </Container>
  );
};

export default Banner;
