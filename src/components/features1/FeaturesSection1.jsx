import React, { useEffect } from "react";
import FeatureCard from "./FeatureCard1";


// **به جای PNG از WebP استفاده کن**
import Icon1 from "../../assets/img/1-1.webp";
import Icon2 from "../../assets/img/1-2.webp";
import Icon3 from "../../assets/img/1-3.webp";
import Icon4 from "../../assets/img/1-4.webp";
import Icon5 from "../../assets/img/1-5.webp";
import Icon6 from "../../assets/img/1-6.webp";

const features = [
  {
    title: "کلیک روی لینک ثبت نام",
    description:
      "برای شروع فرآیند، روی لینک ثبت‌نام کلیک کرده و وارد فرم درخواست تعویض موتور شوید.",
    icon: Icon1,
    width: 64,
    height: 64,
  },
  {
    title: "درج مشخصات فردی",
    description:
      "مشخصات فردی شامل نام، شماره تماس و آدرس دقیق خود را با دقت وارد نمایید.",
    icon: Icon2,
    width: 64,
    height: 64,
  },
  {
    title: "تعیین نوع موتور کولر (5500/7000)، تعداد و خدمات جانبی",
    description:
      "مدل موتور کولر مورد نظر، تعداد دستگاه‌ها و در صورت نیاز خدمات جانبی را مشخص نمایید.",
    icon: Icon3,
    width: 64,
    height: 64,
  },
  {
    title: "دریافت فاکتور/پرداخت",
    description:
      "پس از ثبت اطلاعات، فاکتور برای شما صادر می‌شود. می‌توانید مبلغ را به صورت نقدی پرداخت نمایید.",
    icon: Icon4,
    width: 64,
    height: 64,
  },
  {
    title: "تعیین زمان دریافت موتور و حضور نصاب",
    description:
      "پس از پرداخت، زمان تحویل موتور و حضور نصاب توسط پشتیبانی هماهنگ خواهد شد.",
    icon: Icon5,
    width: 64,
    height: 64,
  },
  {
    title: "مراجعه نصاب و تعویض موتور",
    description:
      "در زمان مقرر، نصاب به محل مراجعه کرده و عملیات تعویض موتور را با دقت انجام می‌دهد.",
    icon: Icon6,
    width: 64,
    height: 64,
  },
];


const FeaturesSection1 = () => {

  

  return (
    <div
      className="relative bg-blue-50 py-5 px-6 rounded-xl max-w-6xl mx-auto mt-5"
      data-aos="fade-up"
    >
      {/* بخش عنوان */}
      <div className="relative flex items-center">
        <h3 className="relative text-lg px-8 py-4 bg-white shadow-lg lg:text-2xl font-bold text-blue-900 text-right rounded-lg">
          مراحل تعویض موتور کولرهای شما
        </h3>
        <div className="absolute h-16 right-0 w-2 ml-4 bg-gradient-to-b from-secondary to-secondary rounded-r-2xl"></div>
      </div>

      {/* محتوای سکشن */}
      <div className="pt-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturesSection1;
