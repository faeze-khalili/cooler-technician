import React from "react";
import Footer from "../../components/footer/Footer";
import Features from "../../components/features/Features";
import Banner from "../../components/banner/Banner";
import Navbar from "../../components/navbar/Navbar";
import ChartSection from "../../components/charts/chartMainPage/ChartSection";
import IconFeature from "../../components/IconFeature/IconFeature";
import PromoBanner from "../../components/banner/PromoBanner";
import CallBanner from "../../components/banner/CallBanner";
import CircleProgressSection from "../../components/circleProgressSection/CircleProgressSection";
import FAQSection from "../../components/FAQSection/FAQSection";
import repairman from "../../assets/img/reprep.webp";
import FeaturesSection1 from "../../components/features1/FeaturesSection1";
import BackToTopButton from "../../components/button/BackToTopButton";
import StepsTimeline from "../../components/stepsTimeline/StepsTimeline";
import CoolerComparisonBanner from "../../components/banner/CoolerComparisonBanner";
import GlobalFloatingActions from "../../components/button/GlobalFloatingActions";
import Bg from "../../assets/img/waves.webp"; 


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
const promoData = {
  title: "قبل از ثبت نام حتما مدارک مورد نیاز را آماده کنید",
  description:
    "مدارک لازم جهت ثبت نام نصابان و نصاب‌های محترم شامل موارد زیر می‌باشد:",
  features: [
    "سفته الکترونیک",
    "تصویر مدارک",
    "گارانتی محصول",
    "انجام هماهنگی‌ها",
    "تجربه‌ای عالی",
  ],
  image: repairman,
  phone: "021-123456789",
};

function Home() {
  return (
    <>
      <div className="bg-blue-50"
       style={{ 
            backgroundImage: `url(${Bg})`,
            
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            
      
           }}>
        <Navbar />
        <Banner />
        <StepsTimeline />

        {/* <IconFeature /> */}
        <CoolerComparisonBanner />
        <FeaturesSection1 />
        <CircleProgressSection />
        <CallBanner />

        <ChartSection />
        {/* <PromoBanner
          title={promoData.title}
          description={promoData.description}
          features={promoData.features}
          image={promoData.image}
          phone={promoData.phone}
        /> */}
        {/* <Features /> */}
         <FAQSection faqs={faqsData} /> 

        <Footer />
        <BackToTopButton />
        <GlobalFloatingActions />
      </div>
    </>
  );
}

export default Home;
