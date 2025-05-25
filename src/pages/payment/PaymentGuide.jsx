import React from "react";
import PageBanner from "../../components/banner/PageBanner.jsx";
import Header from "../../components/navbar/Navbar.jsx";
import Footer from "../../components/footer/Footer.jsx";
import Container from "../../components/container/Container.jsx";
import PaymentSummary from "../../components/payment/PaymentSummary.jsx";
import BackToTopButton from "../../components/button/BackToTopButton";
import Payment3D from "../../assets/img/payment1.webp";
import GlobalFloatingActions from "../../components/button/GlobalFloatingActions.jsx";

import {
  AiOutlineHome,
  AiOutlineCloud,
  AiOutlineFileText,
} from "react-icons/ai";
import GlobalFloatingActions from "../../components/button/GlobalFloatingActions.jsx";

const PaymentGuide = () => {
  return (
    <>
      <Header />
      <div className="bg-blue-50 min-h-screen flex flex-col">
        {/* ✅ بنر صفحه */}
        <PageBanner
          title="محاسبه گر آنلاین"
          description="قیمت بسته کامل/تعرفه خدمات ایکول "
        />
          <div
          className="relative bg-blue-50 py-5 px-6 rounded-xl max-w-6xl mx-auto mt-5"
          data-aos="fade-up"
        >

        <Container className="flex-grow flex flex-col gap-12 p-12 my-10  bg-blue-100">
          <div className="w-full relative flex items-center justify-start gap-12 my-10">
            {/* عنوان */}
            <h2 className="relative text-lg px-8 py-4 bg-white shadow-lg lg:text-2xl font-bold text-blue-900 text-right rounded-lg">
              محاسبه گر آنلاین{" "}
            </h2>
            <div className="absolute h-16 right-0 w-2 ml-4 bg-gradient-to-b from-secondary to-secondary rounded-r-2xl"></div>

            {/* خط عمودی کنار عنوان */}
          </div>
          <p className="text-gray-700 text-lg leading-relaxed">
            در طرح ایکول هزینه ایاب و ذهاب نصاب و تعویض موتور رایگان است. در
            صورت تقاضای شما برای دریافت خدمات جانبی، هزینه آن را بر اساس تعرفه
            اعلام شده به نصاب پرداخت خواهید نمود.
          </p>
          <div
            className="mx-auto flex flex-col md:flex-row-reverse items-center justify-between rounded-lg p-8"
            data-aos="fade-up" // انیمیشن AOS
          >
            {/* تصویر */}
            <div className="w-full max-w-md max-h-md md:w-1/2 flex justify-center rounded-full shadow-lg border-2">
              <img
                src={Payment3D}
                alt="پرداخت نقدی"
                className="w-full h-auto object-contain animate-float"
                loading="lazy"
                width="400"
                height="300"
              />
            </div>
            {/* متن */}
            <div className="w-full md:w-1/2 text-center md:text-right">
              <div className="flex flex-col items-center gap-8 mt-8">
                <PaymentSummary />
              </div>
            </div>
          </div>
          <div className="w-full relative flex items-center justify-start gap-12 my-10">
        </div>

          {/* ✅ سکشن ۲ - متن چپ، عکس راست */}
          <div
            className="mx-auto flex flex-col md:flex-row-reverse items-center justify-between rounded-lg p-8"
            data-aos="fade-up" // انیمیشن AOS
          >
            
           
          </div>
        </Container>
        </div>
      </div>
      <Footer />
      <BackToTopButton />
      <GlobalFloatingActions />
    </>
  );
};

export default PaymentGuide;
