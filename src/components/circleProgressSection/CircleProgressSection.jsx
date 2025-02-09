import React from "react";
import { CircularGauge } from "devextreme-react/circular-gauge";
import Container from "../container/Container";
import WindLeft from "../../assets/img/wind.png";
import Button from "../button/ButtonCom";
import { FaCheckCircle } from "react-icons/fa";
// import back1 from "../../assets/img/bb.svg"

const topItems = [
  { title: "افزایش خنک‌کنندگی", range: 100, unit: "%" },
  { title: "میانگین صرفه‌جویی انرژی", range: 100, unit: "%" },
];

const bottomItems = [
  { title: "تعداد نصابان", range: 500, unit: "" },
  { title: "تعداد موتور کولرهای تعویض‌شده", range: 5000, unit: "" },
];
const features = [
  "افزایش میزان خنک کنندگی کولر",
  "کاهش محسوس مصرف انرژی",
  "کاهش مصرف آب",
  "کاهش هزینه های تعمیر",
];
const CircleProgressSection = () => {
  return (
    <section className="relative py-16">
      {/* ✅ ابر چپ */}
      /*{" "}
      <img
        src={WindLeft}
        alt="Cloud Left"
        className="absolute left-0 top-10 w-30 md:w-[300px] animate-float"
      />
      <Container>
        <div className="mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center glassmorphism bg-blue-70 bg-opacity-10 backdrop-blur-lg rounded-lg">
          {/* ✅ ستون سمت چپ: متن توضیحی */}
          <div className="w-full p-4 text-center sm:text-right">
            <span className="font-custom text-secondary mb-4 border-b border-secondary border-opacity-50 inline-block">
              با تعویض به موقع موتور کولر های خود با قبض‌های نجومی برق در
              تابستان خداحافظی کنید!
            </span>
            <h1 className="font-custom text-4xl sm:text-4xl font-extrabold text-blue-950 mb-6">
              کاهش محسوس مصرف انرژی
            </h1>
            <p className="font-custom text-justify text-blue-950 mb-6">
              با کولر کم‌مصرف ما، هزینه‌های برق شما به شدت کاهش پیدا می‌کند.
              نمودار سمت راست، کاهش مصرف انرژی در طول یک سال را نشان می‌دهد.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-reverse space-x-2 justify-start"
                >
                  <FaCheckCircle className="text-blue-400 text-lg" />
                  <span className="text-blue-950">{feature}</span>
                </div>
              ))}
            </div>
            <Button className="mt-3 px-4 py-2 float-left text-blue-900 rounded-md shadow-md transition text-sm sm:text-base">
              اطلاعات بیشتر
            </Button>
          </div>

          {/* ✅ ستون سمت راست: گیج‌ها */}
          <div className="">
            {/* 🔹 ردیف بالا: گیج‌های رنگی */}
            <div className="grid grid-cols-2 md:grid-cols-2 gap-8 place-items-center mb-8">
              {topItems.map((item, index) => (
                <div key={index} className="flex flex-col items-center w-48">
                  <CircularGauge
                    value={item.range}
                    size={{ width: 200, height: 200 }}
                    animation={{
                      enabled: true,
                      duration: 2000,
                      easing: "easeOutCubic",
                    }}
                    scale={{
                      startValue: 0,
                      endValue: item.range,
                      tickInterval: 10,
                      label: {
                        customizeText(arg) {
                          return `${arg.value} ${item.unit}`;
                        },
                      },
                    }}
                    rangeContainer={{
                      ranges: [
                        { startValue: 0, endValue: 40, color: "red" },
                        { startValue: 40, endValue: 70, color: "yellow" },
                        { startValue: 70, endValue: 100, color: "green" },
                      ],
                    }}
                    valueIndicator={{
                      type: "triangleMarker",
                      color: "#F96E2A",
                      size: 20,
                    }}
                    tooltip={{
                      enabled: true,
                      format: "fixedPoint",
                      customizeTooltip(arg) {
                        return { text: `${arg.value} ${item.unit}` };
                      },
                    }}
                  />
                  <p className="mt-4 text-lg font-bold text-blue-950 text-center">
                    {item.title}
                  </p>
                </div>
              ))}
            </div>

            {/* 🔹 ردیف پایین: گیج‌های آبی تیره */}
            <div className="grid grid-cols-2 md:grid-cols-2 gap-8 place-items-center">
              {bottomItems.map((item, index) => (
                <div key={index} className="flex flex-col items-center w-48">
                  <CircularGauge
                    value={item.range}
                    size={{ width: 200, height: 200 }}
                    animation={{
                      enabled: true,
                      duration: 2000,
                      easing: "easeOutCubic",
                    }}
                    scale={{
                      startValue: 0,
                      endValue: item.range,
                      tickInterval: item.range / 5,
                      label: {
                        customizeText(arg) {
                          return `${arg.value} ${item.unit}`;
                        },
                      },
                    }}
                    rangeContainer={{
                      backgroundColor: "#1E3A8A",
                    }}
                    valueIndicator={{
                      type: "triangleMarker",
                      color: "#F96E2A",
                      size: 20,
                    }}
                    tooltip={{
                      enabled: true,
                      format: "fixedPoint",
                      customizeTooltip(arg) {
                        return { text: `${arg.value} ${item.unit}` };
                      },
                    }}
                  />
                  <p className="mt-4 text-lg font-bold text-blue-950 text-center">
                    {item.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
      {/* ✅ ابر راست */}
      /*{" "}
      <img
        src={WindLeft}
        alt="Cloud Right"
        className="hidden absolute z-[1] right-0 bottom-[0] w-30 md:w-[300px] animate-float"
      />
    </section>
  );
};

export default CircleProgressSection;
