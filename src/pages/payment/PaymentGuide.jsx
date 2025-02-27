import React, { useEffect } from "react";
import PaymentTabs from "../../components/payment/PaymentTabs";
import PageBanner from "../../components/banner/PageBanner.jsx";
import Header from "../../components/navbar/Navbar.jsx";
import Footer from "../../components/footer/Footer.jsx";
import Container from "../../components/container/Container.jsx";
import PaymentSummary from "../../components/payment/PaymentSummary.jsx";

import Payment3D from "../../assets/img/banner123.png";
import Installment3D from "../../assets/img/installment-3d.png";

import AOS from "aos";
import "aos/dist/aos.css";

import {
  AiOutlineHome,
  AiOutlineCloud,
  AiOutlineFileText,
} from "react-icons/ai";

const PaymentGuide = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000, // مدت زمان انیمیشن (۱ ثانیه)
      offset: 100, // وقتی 100px پایین بیاد، انیمیشن فعال بشه
      once: false, // فقط یکبار اجرا بشه
    });
  }, []);

  return (
    <>
      <Header />
      <div className="bg-blue-50 min-h-screen flex flex-col">
        {/* ✅ بنر صفحه */}
        <PageBanner
          title="محاسبه آنلاین هزینه ها"
          description="راهنمای پرداخت نقد و اقساط طرح تعویض موتور کولر"
          breadcrumbs={[
            { id: 1, text: "خانه", icon: <AiOutlineHome /> },
            { id: 2, text: "قوانین و مقررات", icon: <AiOutlineCloud /> },
            { id: 3, text: "راهنمای پرداخت", icon: <AiOutlineFileText /> },
          ]}
        />

        <Container className="flex-grow flex flex-col gap-12 p-12 my-10  bg-blue-100">
        <div className="w-full relative flex items-center justify-start gap-12 my-10">
            {/* عنوان */}
            <h2 className="relative text-lg px-8 py-4 bg-white shadow-lg lg:text-2xl font-bold text-blue-900 text-right rounded-lg">
              محاسبه آنلاین هزینه های تعویض موتور کولر های فرسوده{" "}
            </h2>
            <div className="absolute h-16 right-0 w-2 ml-4 bg-gradient-to-b from-secondary to-secondary rounded-r-2xl"></div>

            {/* خط عمودی کنار عنوان */}
          </div>
          <p className="text-gray-700 text-lg leading-relaxed">
            قبل از انتخاب شیوه پرداخت با ما هزینه های احتمالی را پیش بینی و سپس
            نسبت به انتخاب روش پرداخت اقدام نمایید.
          </p>
          <div
            className="mx-auto flex flex-col md:flex-row-reverse items-center justify-between rounded-lg p-8"
            data-aos="fade-up" // انیمیشن AOS
          >
            
            {/* تصویر */}
            <div className="w-full max-w-md md:w-1/2 flex justify-center rounded-full bg-gradient-to-r from-blue-950 to-blue-900 shadow-lg border-2">
              <img
                src={Payment3D}
                alt="پرداخت نقدی"
                className="w-full h-auto object-contain animate-float"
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
            {/* عنوان */}
            <h2 className="relative text-lg px-8 py-4 bg-white shadow-lg lg:text-2xl font-bold text-blue-900 text-right rounded-lg">
            راهنمای پرداخت هزینه های به صورت نقدی و اقساطی{" "}
            </h2>
            <div className="absolute h-16 right-0 w-2 ml-4 bg-gradient-to-b from-secondary to-secondary rounded-r-2xl"></div>

            {/* خط عمودی کنار عنوان */}
          </div>
          <p className="text-gray-700 text-lg leading-relaxed">
          شرایط پرداخت نقدی و اقساطی را مطالعه کرده و سپس نسبت به شیوه پرداخت
            تصمیم گرفته و اقدامات مقتضی را اعمال نمایید. در صورت پیش آمدن هر
            گونه سوال با همکاران ما در واحد پشتیبانی تماس حاصل نمایید.
          </p>
          

          {/* ✅ سکشن ۲ - متن چپ، عکس راست */}
          <div
            className="mx-auto flex flex-col md:flex-row-reverse items-center justify-between rounded-lg p-8"
            data-aos="fade-up" // انیمیشن AOS
          >
            {/* متن */}
            <div className="w-full md:w-1/2 text-center md:text-left">
              <div className="flex flex-col items-center gap-8 mt-8">
                <PaymentTabs />
              </div>
            </div>

            {/* تصویر */}
            <div className="w-full max-w-md md:w-1/2 flex justify-center rounded-full bg-gradient-to-r from-blue-950 to-blue-900 shadow-lg border-2">
              <img
                src={Installment3D}
                alt="پرداخت اقساطی"
                className="w-full h-auto object-contain animate-float"
              />
            </div>
          </div>
        </Container>
      </div>
      <Footer />
    </>
  );
};

export default PaymentGuide;
