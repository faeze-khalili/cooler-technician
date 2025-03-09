import React, { useEffect } from "react";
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
import cold from "../../assets/img/cold.webp";
import Main from "../../assets/img/mainrule.webp";
import TimelineSection from "../../components/timeline/TimelineSection.jsx";
import FAQSection from "../../components/FAQSection/FAQSection";
import BackToTopButton  from "../../components/button/BackToTopButton"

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
          title="شرایط همکاری"
          description="شرایط عقد قرارداد و همکاری نصابان و تکنسین های محترم"
          breadcrumbs={[
            { id: 1, text: "خانه", icon: <AiOutlineHome /> },
            { id: 2, text: "قوانین و مقررات", icon: <AiOutlineCloud /> },
            { id: 3, text: "شرایط قرارداد", icon: <AiOutlineFileText /> },
          ]}
        />

        <Container>
          {/* ✅ سکشن با افکت گلس‌مورفیسم */}
          <section className="relative py-16 flex flex-col items-center justify-between">
            <div className="w-full my-6 relative flex items-center justify-start gap-12">
              {/* عنوان */}
              <h2 className="relative text-lg px-8 py-4 bg-white shadow-lg lg:text-2xl font-bold text-blue-900 text-right rounded-lg">
                مراحل همکاری با تکنسین های محترم{" "}
              </h2>
              <div className="absolute h-16 right-0 w-2 ml-4 bg-gradient-to-b from-secondary to-secondary rounded-r-2xl"></div>

              {/* خط عمودی کنار عنوان */}
            </div>

            {/* 🔹 تصویر پس‌زمینه */}
            <img
              src={cold}
              alt="Background"
              className="absolute bottom-[-20px] left-[-20px] w-40 md:w-60 animate-float hidden md:block"
              loading="lazy"
              width="160"
              height="160"
            />

            <div className="relative mx-auto grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-x-20 items-center bg-white bg-opacity-20 backdrop-blur-lg rounded-lg shadow-lg p-6 md:p-8 border border-white/30">
              {/* ✅ ستون چپ: تایم‌لاین */}
              <div
                className="w-full flex justify-start"
                data-aos="fade-up" // انیمیشن AOS
              >
                <Timeline />
              </div>

              <div
                className="flex justify-center rounded-full bg-gradient-to-r from-blue-950 to-blue-900 shadow-lg border-2 transition-all duration-300 hover:scale-105 hover:shadow-xl"
                data-aos="fade-up"
              >
                <img
                  src={Main}
                  alt="Illustration"
                  className="w-full max-w-[400px] h-auto animate-float hidden md:block"
                  loading="lazy"
                  width="400"
                  height="300"
                />
              </div>
            </div>
          </section>

          <div
            className="mx-auto bg-opacity-20"
            data-aos="fade-up" // انیمیشن AOS
          >
            <FAQSection faqs={faqsData} />
          </div>

          {/* ✅ سوالات متداول */}
          <section className="relative">
            {/* ✅ تایم‌لاین زیگزاگی */}
            <div className="mt-12">
              <TimelineSection />
            </div>
          </section>
        </Container>
      </div>
      <Footer />
      <BackToTopButton />

    </>
  );
};

export default Rules;
