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
import elec from "../../assets/img/Why.png";
import MainImage from "../../assets/img/reprep.webp";
import ProjectPhoto from "../../assets/img/Replace.jpg";
import BackToTopButton from "../../components/button/BackToTopButton";
import FAQSection from "../../components/FAQSection/FAQSection";
import { Link } from "react-router-dom";
import GlobalFloatingActions from "../../components/button/GlobalFloatingActions.jsx";
import VideoSection from "../../components/video/VideoSection.jsx";

const faqsData = [
  {
    question: "طرح تعویض در چه شهرهایی انجام می‌شود؟",
    answer: "در حال حاضر در شهر تهران.",
  },
  {
    question:
      "پس از خرید الکتروموتور جدید عملیات تعویض در چه زمانی انجام می‌شود؟",
    answer: "بین ۷ تا ۱۰ روز کاری.",
  },
  {
    question: "صرفه‌جویی آب در فناوری ایکول چگونه محقق می‌شود؟",
    answer:
      "به دلیل بازدهی بیشتر موتورهای جدید و استفاده از سیستم تنظیم دمای هوشمند، تا ۳۸ درصد در مصرف آب صرفه‌جویی خواهد شد.",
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
          backgroundImage={ProjectPhoto}
        />

        <Container>
          {/* <div className="flex flex-col md:flex-row justify-between items-center my-4 md:my-12 gap-28 p-8">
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
                در طرح تعویض ایکول بدون نیاز به خرید کولر جدید، به راحتی
                می‌توانید با پرداخت کمترین هزینه موتور قدیمی و پرمصرف کولر آبی
                را با یک موتور پیشرفته و کم‌مصرف (BLDC) عوض کنید. برای این کار
                روی «ثبت درخواست تعویض» کلیک کنید. فرآیند ثبت درخواست و خرید
                الکتروموتور تماماً از طریق همین سایت صورت خواهد گرفت. پس از
                دریافت الکتروموتور جدید نصاب‌های ما بین 7 تا 10 روز کاری در محل
                مورد نظر شما و با اعلام قبلی از طریق پیامک حضور یافته و در کمتر
                از 2 ساعت، موتور کولر را تعویض خواهند کرد.
              </p>
            </div>

            <div className="w-full md:w-1/2" data-aos="fade-up">
              <div className="relative w-full h-auto">
                <img
                  src={elec}
                  alt="صرفه‌جویی در مصرف برق"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div> */}

          <VideoSection />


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
                  راهنمای شرکت در طرح ایکول{" "}
                </h3>
                <p className="mt-2 text-gray-300 text-center md:text-right leading-relaxed text-sm md:text-base">
                  این طرح برای تمامی کولرهای آبی 5500 و 7500 قابل اجراست. در
                  سایت ایکول به راحتی وارد منوی{" "}
                  <Link
                    to="/repair"
                    className="text-secondary hover:underline font-medium"
                  >
                    ثبت سفارش
                  </Link>{" "}
                  شده و پس از وارد نمودن اطلاعات درخواستی مراحل ثبت نام و خرید
                  آغاز می‌گردد. برای کسب اطلاعات بیشتر می‌توانید از منوهای صفحه
                  اصلی استفاده کنید یا از{" "}
                  <Link
                    to="tel:02144516007"
                    className="text-secondary hover:underline font-medium"
                  >
                    پشتیبانی
                  </Link>{" "}
                  کمک بگیرید.
                </p>

                {/* <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-6 w-full">
                  {features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-center space-x-reverse space-x-2"
                    >
                      <FaCheckCircle className="text-blue-400 text-lg" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div> */}

                {/* ✅ بخش تماس */}
                {/* <div
                  className="flex flex-col md:flex-row items-center justify-center md:justify-start mt-6 gap-4"
                  data-aos="fade-up" // انیمیشن AOS
                >
                  <div className="flex items-center space-x-reverse space-x-2 bg-[#14153D] px-6 py-3 rounded-lg">
                    <span className="text-lg font-bold">021-123456789</span>
                    <FaPhoneAlt className="text-secondary text-xl" />
                  </div>
                </div> */}
              </div>
            </div>
          </div>
          <FAQSection faqs={faqsData} />
        </Container>

        {/* ✅ بخش آمار و ارقام */}

        <Footer />

        <BackToTopButton />
        <GlobalFloatingActions />
      </div>
    </>
  );
};

export default Projects;
