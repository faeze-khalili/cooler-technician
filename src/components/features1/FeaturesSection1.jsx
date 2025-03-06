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
    title: "بررسی وضعیت کولر و نیاز به تعویض موتور",
    description:
      "در ابتدا، وضعیت کولر خود را بررسی کنید. اگر موتور عملکرد مناسبی ندارد یا مصرف انرژی بالا رفته است، تعویض آن را در نظر بگیرید.",
    icon: Icon1,
    width: 64,
    height: 64,
  },
  {
    title: "انتخاب نوع پرداخت",
    description:
      "نوع پرداخت خود را انتخاب کنید. در صورت پرداخت اقساطی، نیاز است ابتدا به بانک مراجعه کرده و اعتبار مورد نیاز را دریافت نمایید.",
    icon: Icon2,
    width: 64,
    height: 64,
  },
  {
    title: "ثبت درخواست در سامانه",
    description:
      "پس از تأیید اعتبار، درخواست تعویض موتور کولر را در سامانه ما ثبت کنید. فرم مربوطه را تکمیل کرده و وضعیت پرداخت را مشخص نمایید.",
    icon: Icon3,
    width: 64,
    height: 64,
  },
  {
    title: "هماهنگی زمان مراجعه تکنسین",
    description:
      "پس از ثبت درخواست، اپراتور ما جهت تعیین زمان مراجعه تکنسین با شما تماس خواهد گرفت. لطفاً تلفن همراه خود را در دسترس داشته باشید.",
    icon: Icon4,
    width: 64,
    height: 64,
  },
  {
    title: "حضور تکنسین و اجرای عملیات تعویض",
    description:
      "در زمان تعیین‌شده، تکنسین‌های ما در محل حاضر شده و عملیات تعویض موتور کولر را به صورت حرفه‌ای انجام خواهند داد.",
    icon: Icon5,
    width: 64,
    height: 64,
  },
  {
    title: "لذت از خنک‌کنندگی بیشتر و کاهش هزینه‌ها",
    description:
      "پس از تعویض موتور، از عملکرد بهتر کولر و کاهش مصرف برق و آب لذت ببرید. همچنین با پرداخت هزینه نهایی، فرآیند تکمیل می‌شود.",
    icon: Icon6,
    width: 64,
    height: 64,
  },
];

const FeaturesSection1 = () => {

  

  return (
    <div
      className="relative bg-blue-50 py-12 px-6 rounded-xl max-w-6xl mx-auto mt-12"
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
      <div className="pt-12">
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
