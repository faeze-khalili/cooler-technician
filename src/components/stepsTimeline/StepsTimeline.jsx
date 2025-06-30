import React, { useRef } from "react";
import Container from "../container/Container";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import icon1 from "../../assets/icons/3.svg";
import icon2 from "../../assets/icons/4.svg";
import icon3 from "../../assets/icons/5.svg";
import icon4 from "../../assets/icons/6.svg";
import icon5 from "../../assets/icons/1.svg";
import ProjectBenefitCard from "../projects/ProjectBenefitCard";

const benefit = [
  {
    title: "صرفه‌جویی در مصرف برق و آب",
    icon: icon1,
    description: "کاهش 50 درصدی در مصرف برق و 40 درصدی در مصرف آب",
  },
  {
    title: "تنظیم دمای هوشمند",
    icon: icon5,
    description: "تنظیم هوشمند دور موتور براساس دمای تنظیم شده بر روی پنل",
  },
  {
    title: "تعویض موتور بدون نیاز به خرید کولر جدید.",
    icon: icon4,
    description: "کاهش هزینه تعمیر و نگهداری کولر و کاهش خرابی قطعات",
  },
  {
    title: "انجام خدمت در محل",
    icon: icon2,
    description: "انجام کلیه مراحل تعویض توسط نصاب های مجرب در کوتاهترین زمان",
  },
  {
    title: "۲ سال گارانتی و ۱۰ سال خدمات پس از فروش",
    icon: icon3,
    description: "2 سال گارانتی و 10 سال خدمات پس از فروش شرکت ارج",
  },
];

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
            <h3 className="relative bg-white text-lg lg:text-2xl px-8 py-4 shadow-lg font-bold text-blue-900 text-right rounded-lg">
              مزایای تعویض موتور کولر
            </h3>
            <div className="absolute h-16 right-0 w-2 bg-gradient-to-b from-secondary to-secondary rounded-r-2xl"></div>
          </div>

          {/* محتوا */}
          <div className="grid grid-cols-1 lg:grid-cols-1 gap-2 items-center justify-center">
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
                autoplay={{ delay: 4000 }}
                breakpoints={{
                  480: { slidesPerView: 2 },
                  640: { slidesPerView: 2 },
                  768: { slidesPerView: 3 },
                  1024: { slidesPerView: 5 },
                }}
                watchOverflow={true}
                dir="rtl"
              >
                {benefit.map((item, index) => (
                  <SwiperSlide
                    key={index}
                    className="flex justify-center items-center p-2 pb-4"
                  >
                    <ProjectBenefitCard {...item} />
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* دکمه‌های ناوبری */}
              <div className="flex justify-center gap-4 mt-2 md:hidden">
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
          </div>
        </Container>
      </div>
    </div>
  );
};

export default StepsTimeline;
