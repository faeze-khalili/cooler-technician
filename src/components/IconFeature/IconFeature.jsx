import React, { useEffect } from "react";
import Container from "../container/Container";
import Icon1 from "../../assets/icons/collaps-best-prices.svg";
import Icon2 from "../../assets/icons/collaps-gauranty.svg";
import Icon3 from "../../assets/icons/collaps-lock.svg";
import Icon4 from "../../assets/icons/collaps-speed.svg";
import Icon5 from "../../assets/icons/collaps-support.svg";
import { BiChevronDown } from "react-icons/bi";
import AOS from "aos";
import "aos/dist/aos.css";

const featuresData = [
  { title: "قیمت ایده آل و مناسب", icon: Icon1 },
  { title: "صرفه جویی در انرژی", icon: Icon2 },
  { title: "تضمین امنیت خدمت رسانی", icon: Icon3 },
  { title: "پشتیبانی تضمین شده", icon: Icon5 },
  { title: "انجام خدمات در محل", icon: Icon4 },
];

const IconFeature = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000, // مدت زمان انیمیشن
      offset: 100, // فعال شدن بعد از اسکرول 100 پیکسل
      once: true, // فقط یکبار اجرا بشه
    });
  }, []);

  return (
    <Container>
      <div
        className="hidden md:block w-full max-w-4xl mt-[-100px] mx-auto py-4 px-4 bg-blue-50 shadow-md rounded-xl border border-gray-200 relative"
        data-aos="fade-up"
      >
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {featuresData.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-6 flex flex-col items-center justify-center text-center h-[200px] 
              transition-transform duration-300 ease-in-out hover:scale-105"
            >
              {/* دایره برای آیکن */}
              <div className="relative w-20 h-20 flex items-center justify-center bg-blue-50 rounded-full">
                <img
                  src={feature.icon}
                  alt={feature.title}
                  className="w-12 h-12"
                />
              </div>

              {/* عنوان ویژگی */}
              <h3 className="mt-4 text-lg font-bold text-blue-900">
                {feature.title}
              </h3>
            </div>
          ))}
        </div>

        {/* زبانه نیم‌دایره برای بیرون‌زدگی */}
        <div className="absolute left-1/2 bottom-[-28px] w-16 h-8 bg-blue-50 rounded-b-full -translate-x-1/2 flex items-center justify-center shadow-md">
          <BiChevronDown size={28} className="text-blue-900" />
        </div>
      </div>
    </Container>
  );
};

export default IconFeature;
