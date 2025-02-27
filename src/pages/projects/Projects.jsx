import React from "react";
import Header from "../../components/navbar/Navbar";
import Footer from "../../components/footer/Footer";
import Container from "../../components/container/Container.jsx";
import ProjectBenefitCard from "../../components/projects/ProjectBenefitCard.jsx";
import ProjectList from "../../components/projects/ProjectsList.jsx";
import PageBanner from "../../components/banner/PageBanner.jsx";
import { motion } from "framer-motion";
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
} from "react-icons/fa";
// import { ReactComponent as tem } from "../../assets/icons/bb.svg";
import Button from "../../components/button/ButtonCom.jsx";
import MainImage from "../../assets/img/banner.png";

const benefits = [
  {
    icon: FaBolt,
    title: "کاهش مصرف برق",
    description: "مصرف برق تا ۳۰٪ کاهش پیدا می‌کند.",
    color: "bg-blue-500",
  },
  {
    icon: FaTint,
    title: "کاهش مصرف آب",
    description: "سیستم خنک‌کننده جدید آب کمتری مصرف می‌کند.",
    color: "bg-blue-500",
  },
  {
    icon: FaMoneyBillWave,
    title: "کاهش هزینه خانوار",
    description: "هزینه‌های خانوار تا ۴۰٪ کاهش می‌یابد.",
    color: "bg-blue-500",
  },
  {
    icon: FaSnowflake,
    title: "خنک‌کنندگی بیشتر",
    description: "سیستم جدید بازدهی سرمایشی بهتری دارد.",
    color: "bg-blue-500",
  },
];
// const features = [
//   "سفته الکترونیک",
//   "تصویر مدارک شناسایی",
//   "گارانتی محصول",
//   "انجام هماهنگی‌های لازم",
//   "تجربه‌ای عالی",
// ];

const Projects = () => {

  return (
    <>
      <Header />
      <div className="bg-blue-50 min-h-screen flex flex-col">
        {/* ✅ بنر صفحه */}
        <PageBanner
          title="معرفی پروژه"
          description="پروژه‌ای برای کاهش هزینه‌ها و افزایش راندمان"
          breadcrumbs={[
            { id: 1, text: "خانه", icon: <AiOutlineHome /> },
            { id: 2, text: "قوانین و مقررات", icon: <AiOutlineCloud /> },
            { id: 3, text: "راهنمای پرداخت", icon: <AiOutlineFileText /> },
          ]}
        />

        {/* ✅ بخش توضیحات پروژه */}
        <Container>
          <div className="flex flex-col md:flex-row items-center gap-28 py-8">
            {/* ✅ بخش متن سمت چپ */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="w-full md:w-1/2"
            >
              <span className="font-custom text-right text-secondary mb-8 border-b border-secondary border-opacity-50 inline-block">
                معرفی پروژه{" "}
              </span>
              <h3 className="text-3xl font-bold text-blue-900 text-right">
                چرا این پروژه مهم است؟
              </h3>
              <p className="mt-4 text-gray-700 leading-relaxed text-justify">
                این پروژه با هدف کاهش مصرف برق و آب، بهینه‌سازی هزینه‌ها و
                افزایش بهره‌وری در خنک‌کنندگی طراحی شده است. به کمک تکنولوژی‌های
                جدید، این پروژه می‌تواند تأثیر قابل‌توجهی در کیفیت زندگی مردم
                داشته باشد.
              </p>
              <p className="mt-4 text-gray-700 leading-relaxed text-justify">
                این پروژه با هدف کاهش مصرف برق و آب، بهینه‌سازی هزینه‌ها و
                افزایش بهره‌وری در خنک‌کنندگی طراحی شده است. به کمک تکنولوژی‌های
                جدید، این پروژه می‌تواند تأثیر قابل‌توجهی در کیفیت زندگی مردم
                داشته باشد.
              </p>
              <Button className="mt-6 px-6 py-3 transition-all rounded-lg shadow-lg font-semibold">
                اطلاعات بیشتر
              </Button>
            </motion.div>

            {/* ✅ بخش کارت‌ها سمت راست */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="w-full md:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {benefits.map((benefit, index) => (
                <ProjectBenefitCard key={index} {...benefit} />
              ))}
            </motion.div>
          </div>

          {/* ✅ سکشن اطلاعات و تماس */}
          <div className="relative w-full flex flex-col md:flex-row justify-center px-2 py-2 md:p-8 rounded-lg bg-gradient-to-r from-blue-950 to-blue-900 shadow-lg border-2 border-white">
            {/* ✅ تصویر و اطلاعات در یک `div` قرار گرفته‌اند */}
            <div
              className="w-full flex flex-col border-2 border-white md:flex-row items-center p-6 gap-8"
              data-aos="fade-up" // انیمیشن AOS
            >
              {/* ✅ تصویر سمت راست (در موبایل بالا قرار می‌گیرد) */}
              <div className="hidden md:flex w-full md:w-1/3 justify-center overflow-visible">
                <img
                  src={MainImage}
                  alt="Business Growth"
                  className="w-[300px] md:w-[300px] lg:w-[300px] absolute bottom-0 right-0 drop-shadow-lg overflow-visible"
                />
              </div>
              {/* ✅ متن و اطلاعات */}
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

                ✅ لیست ویژگی‌ها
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

        {/* ✅ بخش مزایای پروژه */}
        <Container>
          <div className="py-16">
            <h2
              className="text-3xl font-bold text-center text-blue-900"
              data-aos="fade-up"
            >
              مزایای پروژه
            </h2>
            <div className="w-16 h-1 bg-blue-500 mx-auto my-4"></div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-8">
              {benefits.map((benefit, index) => (
                <ProjectBenefitCard key={index} {...benefit} />
              ))}
            </div>
          </div>
        </Container>

        {/* ✅ بخش آمار و ارقام */}
        <Container>
          <ProjectList />
        </Container>

        <Footer />
      </div>
    </>
  );
};

export default Projects;



