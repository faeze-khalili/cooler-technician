import React from "react";
import PageBanner from "../../components/banner/PageBanner.jsx";
import Header from "../../components/navbar/Navbar.jsx";
import Footer from "../../components/footer/Footer.jsx";
import Container from "../../components/container/Container.jsx";
import Timeline from "../../components/timeline/TimeLine1.jsx";
import {
  AiOutlineHome,
  AiOutlineCloud,
  AiOutlineFileText,
} from "react-icons/ai";
import { FaCheckCircle, FaPhoneAlt } from "react-icons/fa";
import Document from "../../components/FAQSection/Document";
import MainImage from "../../assets/img/reprep.png";
import cold from "../../assets/img/cold.png";
import Main from "../../assets/img/mainrule.png";
import TimelineSection from "../../components/timeline/TimelineSection.jsx";
import FAQSection from "../../components/FAQSection/FAQSection";

const faqsData = [
  {
    question: "چگونه کولر را نصب کنیم؟",
    answer: "برای نصب کولر، باید از یک تکنسین مجرب کمک بگیرید.",
  },
  {
    question: "آیا کولرهای کم‌مصرف واقعاً مؤثرند؟",
    answer:
      "بله، این کولرها مصرف برق کمتری دارند و هزینه برق شما را کاهش می‌دهند.",
  },
  {
    question: "گارانتی محصولات چگونه است؟",
    answer:
      "تمامی محصولات دارای ۲ سال گارانتی تعویض و ۵ سال خدمات پس از فروش هستند.",
  },
];

const features = [
  "سفته الکترونیک",
  "تصویر مدارک شناسایی",
  "گارانتی محصول",
  "انجام هماهنگی‌های لازم",
  "تجربه‌ای عالی",
];

const documents = [
  { id: 1, title: "تعاریف", content: "این بخش شامل تعاریف مهم می‌باشد." },
  {
    id: 2,
    title: "احراز هویت",
    content: "در این بخش، روند احراز هویت کاربران توضیح داده شده است.",
  },
  {
    id: 3,
    title: "مقررات حساب کاربری",
    content:
      "قوانین و مقررات مربوط به ایجاد و استفاده از حساب کاربری در این بخش توضیح داده شده است.",
  },
  {
    id: 4,
    title: "تحویل خدمات",
    content: "فرآیند تحویل و ارائه خدمات در این بخش شرح داده شده است.",
  },
];

const Rules = () => {
  return (
    <>
      <Header />
      <div className="container mx-auto bg-blue-50">
        {/* ✅ بنر صفحه */}
        <PageBanner
          title="شرایط همکاری و عقد قرارداد با مای ویز"
          breadcrumbs={[
            { id: 1, text: "خانه", icon: <AiOutlineHome /> },
            { id: 2, text: "قوانین و مقررات", icon: <AiOutlineCloud /> },
            { id: 3, text: "شرایط قرارداد", icon: <AiOutlineFileText /> },
          ]}
        />

        <Container>
          {/* ✅ سکشن با افکت گلس‌مورفیسم */}
          <section className="relative py-16 flex flex-col items-center">
            <h2 className="text-2xl font-bold text-blue-900 text-center mb-6">
              مراحل همکاری با نصابان
            </h2>

            {/* 🔹 تصویر پس‌زمینه */}
            <img
              src={cold}
              alt="Background"
              className="absolute bottom-[-20px] left-[-20px] w-40 md:w-60 animate-float hidden md:block"
            />

            <div className="relative mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 items-center bg-white bg-opacity-20 backdrop-blur-lg rounded-lg shadow-lg p-6 md:p-8 border border-white/30">
              {/* ✅ ستون چپ: تایم‌لاین */}
              <div className="w-full flex justify-center">
                <Timeline />
              </div>

              {/* ✅ ستون راست: تصویر اصلی */}
              <div className="w-full flex justify-center border-double border-4 border-blue-900 rounded-lg shadow-md transition-all duration-300 hover:scale-105 hover:shadow-xl">
                <img
                  src={Main}
                  alt="Illustration"
                  className="w-3/4 md:w-full max-w-md object-contain"
                />
              </div>
            </div>

            {/* 🔹 تصویر زیبایی (ابر) */}
            <img
              src={cold}
              alt="Wind Effect"
              className="absolute -top-10 right-0 w-40 md:w-60 animate-float hidden md:block"
            />
          </section>

          {/* ✅ سکشن اطلاعات و تماس */}
          <div className="relative w-full flex flex-col md:flex-row justify-center px-2 py-2 md:p-8 rounded-md bg-gradient-to-r from-blue-950 to-blue-900 shadow-lg border-2 border-white">
            {/* ✅ تصویر و اطلاعات در یک `div` قرار گرفته‌اند */}
            <div className="w-full flex flex-col border-2 border-white md:flex-row items-center p-6 gap-8">
              {/* ✅ تصویر سمت راست (در موبایل بالا قرار می‌گیرد) */}
              <div className="hidden md:flex w-full md:w-1/3 justify-center overflow-visible">
                <img
                  src={MainImage}
                  alt="Business Growth"
                  className="w-[300px] md:w-[300px] lg:w-[350px] absolute bottom-0 right-0 drop-shadow-lg overflow-visible"
                />
              </div>
              {/* ✅ متن و اطلاعات */}
              <div className="w-full md:w-2/3 text-white flex flex-col items-center md:items-start">
                <h2 className="text-2xl md:text-3xl font-bold text-blue-400 text-center md:text-right">
                  قبل از ثبت نام حتما مدارک مورد نیاز را آماده کنید
                </h2>
                <p className="mt-2 text-gray-300 text-center md:text-right">
                  مدارک لازم جهت ثبت نام نصابان و تکنسین‌های محترم شامل موارد
                  زیر می‌باشد:
                </p>

                {/* ✅ لیست ویژگی‌ها */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-6 w-full">
                  {features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-center space-x-reverse space-x-2"
                    >
                      <FaCheckCircle className="text-blue-400 text-lg" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                {/* ✅ بخش تماس */}
                <div className="flex flex-col md:flex-row items-center justify-center md:justify-start mt-6 gap-4">
                  <div className="flex items-center space-x-reverse space-x-2 bg-[#14153D] px-6 py-3 rounded-lg">
                    <span className="text-lg font-bold">021-123456789</span>
                    <FaPhoneAlt className="text-secondary text-xl" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ✅ سوالات متداول */}
          <section className="relative">
            <div className="mx-auto bg-white bg-opacity-20 backdrop-blur-lg shadow-lg rounded-xl  border border-white/30">
              {/* <h2 className="text-2xl font-bold text-blue-900 text-center mb-6">
                سوالات متداول
              </h2> */}
              <FAQSection faqs={faqsData} />
            </div>

            {/* ✅ تایم‌لاین زیگزاگی */}
            <div className="mt-12">
              <TimelineSection />
            </div>
          </section>
        </Container>
      </div>
      <Footer />
    </>
  );
};

export default Rules;
