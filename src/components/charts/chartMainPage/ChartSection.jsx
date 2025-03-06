import React from "react";
import ChartComponent from "./ChartComponent";
import WindLeft from "../../../assets/img/wind.webp";
import Container from "../../container/Container";
import Button from "../../button/ButtonCom";

const ChartSection = () => {
  return (
    <div
      className="relative flex flex-col items-center justify-center my-8"
      data-aos="fade-up"
    >
      {/* ابر سمت چپ */}
      <img
        src={WindLeft}
        alt="Cloud Right"
        width={250}
        height={150}
        loading="lazy"
        className="hidden absolute z-[-1] right-0 bottom-10 w-30 md:w-[300px] animate-float"
      />
      <Container>
        {/* محتوای سکشن */}
        <div className="flex flex-col gap-20 sm:flex-row-reverse items-center justify-between w-full  bg-blue-50 bg-opacity-10 backdrop-blur-md rounded-lg overflow-hidden px-6 py-8">
          {/* بخش نمودار */}
          <div className="w-full sm:w-1/2 flex justify-center float-left">
            <ChartComponent />
          </div>

          {/* توضیحات متنی */}
          <div className="w-full sm:w-1/2 p-4 text-center sm:text-right mt-6 sm:mt-0">
            <span className="font-custom text-secondary mb-8 border-b border-secondary border-opacity-50 inline-block">
              با تعویض به موقع موتور کولر های خود با قبض های نجومی برق در
              تابستان خداحافظی کنید{" "}
            </span>
            <h2 className="font-custom text-4xl sm:text-4xl font-extrabold text-blue-950 mb-10">
              کاهش محسوس مصرف انرژی{" "}
            </h2>
            <p className="font-custom text-justify text-blue-900 mb-10">
              با کولر کم‌مصرف ما، هزینه‌های برق شما به شدت کاهش پیدا می‌کند.
              نمودار سمت راست، **کاهش مصرف انرژی در طول یک سال** را نشان می‌دهد.
              <br></br>
              با کولر کم‌مصرف ما، هزینه‌های برق شما به شدت کاهش پیدا می‌کند.
              نمودار سمت راست، **کاهش مصرف انرژی در طول یک سال** را نشان می‌دهد.
            </p>

            <Button className="mt-3 px-4 py-2 text-blue-900 rounded-md shadow-md  transition text-sm sm:text-base float-left">
              اطلاعات بیشتر
            </Button>
          </div>
        </div>
      </Container>

      {/* ابر سمت راست */}
      <img
        src={WindLeft}
        alt="Cloud Right"
        width={250}
        height={150}
        loading="lazy"
        className="hidden absolute z-[-1] right-0 bottom-10 w-30 md:w-[300px] animate-float"
      />
    </div>
  );
};

export default ChartSection;
