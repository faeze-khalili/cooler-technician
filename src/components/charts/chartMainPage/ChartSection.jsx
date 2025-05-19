import React from "react";
import Container from "../../container/Container";
import chart from "../../../assets/img/chart.jpg"; // مسیر عکس چک شود

const ChartSection = () => {
  return (
    <section className="relative py-12 bg-gradient-to-b from-[#e9f1fc] to-[#f9fbff]">
      <Container>
        <div className="flex flex-col-reverse lg:flex-row-reverse items-center justify-between gap-10 lg:gap-16 bg-white/60 backdrop-blur-md border border-blue-200 shadow-lg rounded-3xl px-6 py-10">
          
          {/* تصویر نمودار */}
          <div className="w-full lg:w-1/2 flex justify-center items-center">
            <img
              src={chart}
              alt="نمودار صرفه‌جویی"
              className="w-full max-w-[420px] h-auto object-contain drop-shadow-xl"
              loading="lazy"
            />
          </div>

          {/* متن سمت راست */}
          <div className="w-full lg:w-1/2 text-center lg:text-right">
            <span className="inline-block font-medium text-secondary text-sm lg:text-base mb-3 border-b border-secondary border-opacity-40 pb-1">
              پایان قبض‌های نجومی برق!
            </span>
            <h2 className="text-2xl lg:text-4xl font-extrabold text-blue-900 mb-6 leading-tight">
              آمار دقیق صرفه‌جویی با موتورهای کم‌مصرف
            </h2>
            <p className="text-blue-900 text-sm lg:text-base leading-relaxed mb-4">
              با استفاده از تکنولوژی BLDC، مصرف برق کولر شما تا ۶۰٪ کاهش می‌یابد. 
              این نمودار عملکرد بهینه موتورهای ما را در طول سال مقایسه می‌کند.
            </p>
            <p className="text-blue-800 text-sm lg:text-base leading-relaxed">
              با تعویض به موقع موتور کولر، نه‌تنها هزینه برق شما کاهش می‌یابد، بلکه عمر دستگاه نیز افزایش پیدا می‌کند.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ChartSection;
