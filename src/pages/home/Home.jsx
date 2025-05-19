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
      <div className="bg-blue-50">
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
      </div>
    </>
  );
}

export default Home;
