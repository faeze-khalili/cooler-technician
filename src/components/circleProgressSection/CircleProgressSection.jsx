import React, { useState, useEffect } from "react";
import Container from "../container/Container";
// import WindLeft from "../../assets/img/wind.webp";
import Button from "../button/ButtonCom";
import { FaCheckCircle } from "react-icons/fa";
import CircularProgress from "./CircularProgress";

// داده‌های پراگرس بارها
const topItems = [
  { title: "میزان کاهش صدا", range: 100, percentage: 70, unit: "%" },
  { title: "میانگین صرفه‌جویی انرژی", range: 100, percentage: 50, unit: "%" },
];

const bottomItems = [
  { title: "زمان تقریبی نصب", range: 24, percentage: 2, unit: "ساعت" },
  { title: "تعداد قطعات", range: 5000, percentage: 2000, unit: "" },
];

const features = [
  "کاهش بیش از ۷۰٪ آلودگی صوتی کولر",
  " تا ۵۰٪ کاهش مصرف برق",
  "نصب در کمتر از ۲ ساعت",
  "۳۰٪ قطعات کمتر نسبت به موتورهای سنتی",
];

const CircleProgressSection = () => {
  const [progressValues, setProgressValues] = useState(
    topItems.concat(bottomItems).map(() => 0) // مقدار اولیه همه ۰ هست
  );

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById("progress-section");
      if (!section) return;

      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        // وقتی کاربر به این بخش اسکرول کرد، مقدار پراگرس‌ها رو تنظیم کن
        setProgressValues(
          topItems.concat(bottomItems).map((item) => item.percentage)
        );
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="progress-section" className="relative max-w-7xl mx-auto mt-6 text-blue-900">
      {/* ✅ تصویر ابر چپ */}
      {/* <img
        src={WindLeft}
        alt="Cloud Left"
        className="absolute left-0 top-10 w-28 md:w-[250px] animate-float hidden md:block"
        loading="lazy"
        width={250}
        height={150}
      /> */}

      <Container>
        <div
          className="mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center  backdrop-blur-lg rounded-lg p-8"
          data-aos="fade-up"
        >
          {/* ✅ ستون متن توضیحات */}
          <div className="w-full text-center md:text-right">
            <span className="block text-secondary font-semibold mb-3">
              با تعویض به موقع موتور کولرهای خود، از قبض‌های نجومی برق خداحافظی
              کنید!
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-6">
              کاهش محسوس مصرف انرژی
            </h1>
            <p className="text-blue-900 text-opacity-90 mb-6 leading-relaxed">
              با کولرهای کم‌مصرف ما، هزینه‌های برق شما کاهش چشمگیری خواهد داشت.
              نمودارهای سمت راست میزان صرفه‌جویی و عملکرد کلی پروژه را نشان
              می‌دهد.
            </p>

            {/* ✅ لیست ویژگی‌ها */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2">
                  <FaCheckCircle className="text-blue-700 text-lg" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            {/* <Button className="mt-3 px-5 py-2 text-blue-900 bg-white rounded-md shadow-md transition hover:bg-gray-200">
              اطلاعات بیشتر
            </Button> */}
          </div>

          {/* ✅ ستون پراگرس بارها */}
          <div className="w-full flex flex-col items-center justify-center">
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-2 gap-10 items-center justify-center">
              {topItems.concat(bottomItems).map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center justify-center max-w-md"
                  data-aos="fade-up"
                >
                  <CircularProgress
                    value={progressValues[index]}
                    max={item.range}
                  />
                  <p className="mt-3 text-lg font-bold text-blue-900 text-center">
                    {item.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>

      {/* ✅ تصویر ابر راست */}
      {/* <img
        src={WindLeft}
        alt="Cloud Right"
        className="absolute right-0 bottom-0 w-28 md:w-[250px] animate-float hidden md:block"
        loading="lazy"
        width={250}
        height={150}
      /> */}
    </section>
  );
};

export default CircleProgressSection;
