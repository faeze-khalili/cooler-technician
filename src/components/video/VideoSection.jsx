import React from "react";
import { useNavigate } from "react-router-dom";
import { FaHeadset } from "react-icons/fa";
import ModernVideoPlayer from "./ModernVideoPlayer";
import Container from "../container/Container";

const VideoSection = () => {
  const navigate = useNavigate(); // اصلاح شده
  
  // این تابع برای هدایت به صفحه قوانین و مقررات استفاده می‌شود
  const handleRulesClick = () => {
    navigate("/instruction");
  };

  return (
    <div className="w-full p-0">
      <div
        className="relative bg-blue-50 py-5 px-6 rounded-xl max-w-6xl mx-auto mt-5"
        data-aos="fade-up"
      >
        <Container>
          <div className="flex flex-col md:flex-row justify-between items-center my-4 gap-10">
            <div className="w-full md:w-1/2" data-aos="fade-up">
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
                روی{" "}
                <a
                  href="/repair"
                  className="text-blue-600 hover:text-blue-800 font-semibold underline decoration-2 underline-offset-2 hover:decoration-blue-800 transition-colors duration-200"
                >
                  ثبت سفارش
                </a>{" "}
                کلیک کنید. فرآیند ثبت درخواست و خرید الکتروموتور تماماً از طریق
                همین سایت صورت خواهد گرفت. پس از دریافت الکتروموتور جدید
                نصاب‌های ما بین 7 تا 10 روز کاری در محل مورد نظر شما و با اعلام
                قبلی از طریق پیامک حضور یافته و در کمتر از 2 ساعت، موتور کولر را
                تعویض خواهند کرد.
              </p>

              {/* دکمه قوانین */}
              <div className="mt-6 flex justify-center md:justify-end">
                <button
                  onClick={handleRulesClick} 
                  className="
        relative px-6 py-3 
        bg-gradient-to-r from-blue-600 to-blue-800 
        text-white font-medium text-sm 
        rounded-lg shadow-md 
        hover:from-blue-700 hover:to-blue-900 
        hover:shadow-lg hover:scale-105 
        active:scale-95 
        transition-all duration-300 
        focus:outline-none focus:ring-4 focus:ring-blue-300 focus:ring-opacity-50
        overflow-hidden
        group
      "
                >
                  {/* Background animation effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 group-hover:animate-pulse"></div>

                  <span className="relative z-10 flex items-center gap-2">
                    قوانین و مقررات
                    <svg
                      className="w-4 h-4 transition-transform group-hover:translate-x-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </span>
                </button>
              </div>
            </div>

            {/* ویدیو پلیر سمت چپ */}
            <div className="w-full md:w-1/2 flex justify-center md:justify-start">
              <ModernVideoPlayer />
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
};

export default VideoSection;