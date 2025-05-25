import React, { useRef } from "react";
import Container from "../container/Container";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import icon1 from "../../assets/icons/3.svg";
import icon2 from "../../assets/icons/4.svg";
import icon3 from "../../assets/icons/5.svg";
import icon4 from "../../assets/icons/6.svg";
import icon5 from "../../assets/icons/1.svg";
import faqImage from "../../assets/img/timeline.webp";
import SmartText from "./SmartText";

const steps = [
  {
    title: "صرفه‌جویی در مصرف برق و آب",
    icon: icon1,
    description:
      "کاهش 50 درصدی مصرف برق. میزان مصرف انرژی کولر آبی پس از تعویض از G و F به A++ ارتقا خواهد یافت. کاهش 38 درصدی مصرف آب.",
  },
  {
    title: "تنظیم دمای هوشمند",
    icon: icon5,
    description: "موتورهای جدید قابلیت تنظیم دمای دقیق و مطلوب محیط را دارند.",
  },
  {
    title: "تعویض موتور بدون نیاز به خرید کولر جدید.",
    icon: icon4,
    description:
      "با حفظ بدنه ی کولر، صرفاً موتور را تعویض کرده و عملکرد آن به تعمیر و نگهداری کمتری نیاز خواهد داشت. ",
  },
  {
    title: "انجام خدمت در محل",
    icon: icon2,
    description:
      "نصاب‌های حرفه‌ای در زمان مقرر به محل شما مراجعه کرده و خدمات را کامل انجام می‌دهند.",
  },
  {
    title: "۲ سال گارانتی و ۱۰ سال خدمات پس از فروش",
    icon: icon3,
    description:
      "خدمات ما شامل گارانتی معتبر ارج و خدمات پشتیبانی بلندمدت است.",
  },
];

const Marker = ({ icon }) => (
  <div className="w-20 h-20 z-10 rounded-full bg-white/60 border border-white shadow-xl flex items-center justify-center text-primary transition-transform hover:scale-105 duration-300">
    <img src={icon} alt="آیکون مرحله" className="w-14 h-14" />
  </div>
);

const StepsTimeline = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <div className="w-full p-0">
      <div
        className="relative bg-blue-50 py-5 px-6 rounded-xl max-w-6xl mx-auto mt-5"
        data-aos="fade-up"
      >
        <Container>
          {/* تیتر */}
          <div className="relative flex items-center my-5 lg:mt-[-50px]">
            <h3 className="relative text-lg lg:text-2xl px-8 py-4 shadow-lg font-bold text-blue-900 text-right rounded-lg">
              مزایای تعویض موتور کولرهای شما
            </h3>
            <div className="absolute h-16 right-0 w-2 bg-gradient-to-b from-secondary to-secondary rounded-r-2xl"></div>
          </div>

          {/* محتوا */}
          <div className="grid grid-cols-1 lg:grid-cols-1 gap-2 items-end">
            {/* اسلایدر مراحل */}
            <div className="relative w-full">
              <Swiper
                modules={[Autoplay, Navigation]}
                spaceBetween={30}
                slidesPerView={1}
                navigation={{
                  prevEl: prevRef.current,
                  nextEl: nextRef.current,
                }}
                onInit={(swiper) => {
                  swiper.params.navigation.prevEl = prevRef.current;
                  swiper.params.navigation.nextEl = nextRef.current;
                  swiper.navigation.init();
                  swiper.navigation.update();
                }}
                pagination={{ clickable: true }}
                autoplay={{ delay: 4000 }}
                breakpoints={{
                  480: { slidesPerView: 1 },
                  640: { slidesPerView: 2 },
                  768: { slidesPerView: 3 },
                  1024: { slidesPerView: 5 },
                }}
                dir="rtl"
              >
                {steps.map((step, index) => (
                  <SwiperSlide key={index}>
                    <div className="flex flex-col items-center text-center p-2">
                      <Marker icon={step.icon} />
                      <div className="mt-[-10px] bg-white p-4 pt-6 rounded-2xl shadow-lg text-gray-700 min-h-[150px] lg:min-h-[250px] flex flex-col transition duration-300 w-full max-w-[250px]">
                        <h4 className="text-[#1662A3] text-base font-semibold mb-2">
                          {step.title}
                        </h4>

                        <SmartText
                          text={step.description}
                          threshold={120}
                          clampLines={3}
                          maxHeight={100}
                        />
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* دکمه‌های ناوبری */}
              <div className="flex justify-center gap-4 mt-2">
                <button
                  ref={prevRef}
                  className="swiper-button-prev-custom w-10 h-10 bg-white border border-secondary rounded-full text-secondary shadow hover:bg-secondary hover:text-white transition"
                >
                  ‹
                </button>
                <button
                  ref={nextRef}
                  className="swiper-button-next-custom w-10 h-10 bg-white border border-secondary rounded-full text-secondary shadow hover:bg-secondary hover:text-white transition"
                >
                  ›
                </button>
              </div>
            </div>

            {/* تصویر کنار فقط در دسکتاپ */}
            {/* <div className="hidden lg:flex justify-center items-center">
            <img
              src={faqImage}
              alt="موتور کولر هوشمند"
              className="w-full max-w-[500px] h-auto object-contain drop-shadow-xl"
              loading="lazy"
            />
          </div> */}
          </div>
        </Container>
      </div>
    </div>
  );
};

export default StepsTimeline;
