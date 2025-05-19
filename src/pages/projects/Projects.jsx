import React from "react";
import Header from "../../components/navbar/Navbar";
import Footer from "../../components/footer/Footer";
import Container from "../../components/container/Container.jsx";
import ProjectBenefitCard from "../../components/projects/ProjectBenefitCard.jsx";
import ProjectList from "../../components/projects/ProjectsList.jsx";
import PageBanner from "../../components/banner/PageBanner.jsx";
import {
  AiOutlineHome,
  AiOutlineCloud,
  AiOutlineFileText,
} from "react-icons/ai";
import {
  FaBolt,
  FaTint,
  FaMoneyBillWave,
  FaSnowflake,
  FaPhoneAlt,
  FaCheckCircle,
} from "react-icons/fa";
import elec from "../../assets/img/elec.png";
import water from "../../assets/img/water.png";
import cost from "../../assets/img/14.png";
import cool from "../../assets/img/cool.png";
import Button from "../../components/button/ButtonCom.jsx";
import MainImage from "../../assets/img/reprep.webp";
import BackToTopButton from "../../components/button/BackToTopButton";
import FAQSection from "../../components/FAQSection/FAQSection";

const benefit = [
  {
    icon: elec,
    title: "کاهش مصرف برق",
    description: "مصرف برق تا ۳۰٪ کاهش پیدا می‌کند.",
    color: "bg-blue-500",
  },
  {
    icon: water,
    title: "کاهش مصرف آب",
    description: "سیستم خنک‌کننده جدید آب کمتری مصرف می‌کند.",
    color: "bg-blue-500",
  },
  {
    icon: cost,
    title: "کاهش هزینه خانوار",
    description: "هزینه‌های خانوار تا ۴۰٪ کاهش می‌یابد.",
    color: "bg-blue-500",
  },
  {
    icon: cool,
    title: "خنک‌کنندگی بیشتر",
    description: "سیستم جدید بازدهی سرمایشی بهتری دارد.",
    color: "bg-blue-500",
  },
];
const features = [
  "بررسی وضعیت کولر",
  "انتخاب نوع پرداخت",
  "ثبت درخواست در سامانه",
  "تحویل موتور کولر",
  "هماهنگی زمان مراجعه نصاب",
  "حضور نصاب ",
  "لذت از خنک‌کنندگی",
 
];

const faqsData = [
  {
    question: "چگونه کولر را نصب کنیم؟",
    answer: "برای نصب کولر، باید از یک نصاب مجرب کمک بگیرید.",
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

const Projects = () => {
  return (
    <>
      <Header />
      <div className="bg-blue-50 min-h-screen flex flex-col">
        {/* ✅ بنر صفحه */}
        <PageBanner
          title="معرفی طرح تعویض ایکول"
          description="«کولرت رو نو کن، بدون خرید کولر!»"
         
        />

        <Container>
          <div className="flex flex-col md:flex-row items-center gap-28 p-8">
            <div
              className="w-full md:w-1/2"
              data-aos="fade-up" // انیمیشن AOS
            >
              <span className="font-custom text-right text-secondary mb-8 border-b border-secondary border-opacity-50 inline-block">
                معرفی پروژه{" "}
              </span>
              <h3 className="text-3xl font-bold text-blue-900 text-right">
              چرا باید طرح ایکول را انتخاب کنیم؟

              </h3>
              <p className="mt-4 text-gray-700 leading-relaxed text-justify">
              در طرح تعویض ایکول بدون نیاز به خرید کولر جدید، به راحتی می‌توانید با پرداخت کمترین هزینه موتور قدیمی و پرمصرف کولر آبی را با یک موتور پیشرفته و کم‌مصرف (BLDC) عوض کنید. برای این کار روی «ثبت درخواست تعویض» کلیک کنید. فرآیند ثبت درخواست و خرید الکتروموتور تماماً از طریق همین سایت صورت خواهد گرفت. پس از دریافت الکتروموتور جدید نصاب‌های ما بین 7 تا 10 روز کاری در محل مورد نظر شما و با اعلام قبلی از طریق پیامک حضور یافته و در کمتر از 2 ساعت، موتور کولر را تعویض خواهند کرد. 

              </p>
             
             
            </div>

            <div
              className="w-full md:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-6"
              data-aos="fade-up" // انیمیشن AOS
            >
              {benefit.map((item, index) => (
                <ProjectBenefitCard key={index} {...item} />
              ))}
            </div>
          </div>

          <div className="relative w-full flex flex-col md:flex-row justify-center px-2 py-2 md:p-8 rounded-lg bg-gradient-to-r from-blue-950 to-blue-900 shadow-lg border-2 border-white">
            <div
              className="w-full flex flex-col border-2 border-white md:flex-row items-center p-6 gap-8"
              data-aos="fade-up" // انیمیشن AOS
            >
              <div className="hidden md:flex w-full md:w-1/3 justify-center overflow-visible">
                <img
                  src={MainImage}
                  alt="Business Growth"
                  className="w-[300px] md:w-[300px] lg:w-[300px] absolute bottom-0 right-0 drop-shadow-lg overflow-visible"
                />
              </div>
              <div
                className="w-full md:w-2/3 text-white flex flex-col items-center md:items-start"
                data-aos="fade-up" // انیمیشن AOS
              >
                <h3 className="text-2xl md:text-3xl text-blue-400 text-center md:text-right">
                  راهنمای شرکت در طرح
                </h3>
                <p className="mt-2 text-gray-300 text-center md:text-right">
                  ما با شما هستیم تا با خیالی آسوده در طرح ما شرکت کرده و نسبت
                  به تعویض موتور کولر های خود اقدام نمایید. جهت اطلاع از هزینه
                  ها و نحوه پرداخت به صفحه محاسبه آنلاین مراجعه نمایید.
                </p>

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
                <div
                  className="flex flex-col md:flex-row items-center justify-center md:justify-start mt-6 gap-4"
                  data-aos="fade-up" // انیمیشن AOS
                >
                  <div className="flex items-center space-x-reverse space-x-2 bg-[#14153D] px-6 py-3 rounded-lg">
                    <span className="text-lg font-bold">021-123456789</span>
                    <FaPhoneAlt className="text-secondary text-xl" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>

        {/* ✅ بخش آمار و ارقام */}
      
        <Footer />
        <BackToTopButton />
      </div>
    </>
  );
};

export default Projects;
