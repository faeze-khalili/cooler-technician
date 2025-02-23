// import React from "react";
// import { CircularGauge } from "devextreme-react/circular-gauge";
// import Container from "../container/Container";
// import WindLeft from "../../assets/img/wind.png";
// import Button from "../button/ButtonCom";
// import { FaCheckCircle } from "react-icons/fa";
// import CircularProgress from "./CircularProgress";

// // import back1 from "../../assets/img/bb.svg"

// const topItems = [
//   { title: "افزایش خنک‌کنندگی", range: 100, unit: "%" },
//   { title: "میانگین صرفه‌جویی انرژی", range: 100, unit: "%" },
// ];

// const bottomItems = [
//   { title: "تعداد نصابان", range: 500, unit: "" },
//   { title: "تعداد موتور کولرهای تعویض‌شده", range: 5000, unit: "" },
// ];
// const features = [
//   "افزایش میزان خنک کنندگی کولر",
//   "کاهش محسوس مصرف انرژی",
//   "کاهش مصرف آب",
//   "کاهش هزینه های تعمیر",
// ];

// const CircleProgressSection = () => {
//   return (
//     <section className="relative py-16">
//       {/* ✅ ابر چپ */}
//       /*{" "}
//       <img
//         src={WindLeft}
//         alt="Cloud Left"
//         className="absolute left-0 top-10 w-30 md:w-[300px] animate-float"
//       />
//       <Container>
//         <div className="mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center glassmorphism bg-blue-70 bg-opacity-10 backdrop-blur-lg rounded-lg">
//           {/* ✅ ستون سمت چپ: متن توضیحی */}
//           <div className="w-full p-4 text-center sm:text-right">
//             <span className="font-custom text-secondary mb-4 border-b border-secondary border-opacity-50 inline-block">
//               با تعویض به موقع موتور کولر های خود با قبض‌های نجومی برق در
//               تابستان خداحافظی کنید!
//             </span>
//             <h1 className="font-custom text-4xl sm:text-4xl font-extrabold text-blue-950 mb-6">
//               کاهش محسوس مصرف انرژی
//             </h1>
//             <p className="font-custom text-justify text-blue-950 mb-6">
//               با کولر کم‌مصرف ما، هزینه‌های برق شما به شدت کاهش پیدا می‌کند.
//               نمودار سمت راست، کاهش مصرف انرژی در طول یک سال را نشان می‌دهد.
//             </p>
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
//               {features.map((feature, index) => (
//                 <div
//                   key={index}
//                   className="flex items-center space-x-reverse space-x-2 justify-start"
//                 >
//                   <FaCheckCircle className="text-blue-400 text-lg" />
//                   <span className="text-blue-950">{feature}</span>
//                 </div>
//               ))}
//             </div>
//             <Button className="mt-3 px-4 py-2 float-left text-blue-900 rounded-md shadow-md transition text-sm sm:text-base">
//               اطلاعات بیشتر
//             </Button>
//           </div>

//           {/* ✅ ستون سمت راست: گیج‌ها */}
//           <div className="">
//             {/* 🔹 ردیف بالا: گیج‌های رنگی */}
//             <div className="grid grid-cols-2 md:grid-cols-2 gap-8 place-items-center mb-8">
//               {topItems.map((item, index) => (
//                 <div key={index} className="flex flex-col items-center w-48">
//                   <CircularGauge
//                     value={item.range}
//                     size={{ width: 200, height: 200 }}
//                     animation={{
//                       enabled: true,
//                       duration: 2000,
//                       easing: "easeOutCubic",
//                     }}
//                     scale={{
//                       startValue: 0,
//                       endValue: item.range,
//                       tickInterval: 10,
//                       label: {
//                         customizeText(arg) {
//                           return `${arg.value} ${item.unit}`;
//                         },
//                       },
//                     }}
//                     rangeContainer={{
//                       ranges: [
//                         { startValue: 0, endValue: 40, color: "red" },
//                         { startValue: 40, endValue: 70, color: "yellow" },
//                         { startValue: 70, endValue: 100, color: "green" },
//                       ],
//                     }}
//                     valueIndicator={{
//                       type: "triangleMarker",
//                       color: "#F96E2A",
//                       size: 20,
//                     }}
//                     tooltip={{
//                       enabled: true,
//                       format: "fixedPoint",
//                       customizeTooltip(arg) {
//                         return { text: `${arg.value} ${item.unit}` };
//                       },
//                     }}
//                   />
//                   <p className="mt-4 text-lg font-bold text-blue-950 text-center">
//                     {item.title}
//                   </p>
//                 </div>
//               ))}
//             </div>

//             {/* 🔹 ردیف پایین: گیج‌های آبی تیره */}

//               ))}
//             </div>
//           </div>
//         </div>
//       </Container>
//       {/* ✅ ابر راست */}
//       /*{" "}
//       <img
//         src={WindLeft}
//         alt="Cloud Right"
//         className="hidden absolute z-[1] right-0 bottom-[0] w-30 md:w-[300px] animate-float"
//       />
//     </section>
//   );
// };

// export default CircleProgressSection;
import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Container from "../container/Container";
import WindLeft from "../../assets/img/wind.png";
import Button from "../button/ButtonCom";
import { FaCheckCircle } from "react-icons/fa";
import CircularProgress from "./CircularProgress";

// داده‌های پراگرس بارها
const topItems = [
  { title: "افزایش خنک‌کنندگی", range: 100, percentage: 90, unit: "%" },
  { title: "میانگین صرفه‌جویی انرژی", range: 100, percentage: 85, unit: "%" },
];

const bottomItems = [
  { title: "تعداد نصابان", range: 500, percentage: 400, unit: "" },
  { title: "تعداد موتور کولرهای تعویض‌شده", range: 5000, percentage: 4200, unit: "" },
];

const features = [
  "افزایش میزان خنک‌کنندگی کولر",
  "کاهش محسوس مصرف انرژی",
  "کاهش مصرف آب",
  "کاهش هزینه‌های تعمیر",
];

const CircleProgressSection = () => {
  const [progressValues, setProgressValues] = useState(
    topItems.concat(bottomItems).map(() => 0) // مقدار اولیه همه ۰ هست
  );

  useEffect(() => {
    AOS.init({ duration: 1200, once: true, offset: 100 });

    const handleScroll = () => {
      const section = document.getElementById("progress-section");
      if (!section) return;

      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        // وقتی کاربر به این بخش اسکرول کرد، مقدار پراگرس‌ها رو تنظیم کن
        setProgressValues(topItems.concat(bottomItems).map((item) => item.percentage));
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="progress-section" className="relative py-16 text-blue-900">
      {/* ✅ تصویر ابر چپ */}
      <img
        src={WindLeft}
        alt="Cloud Left"
        className="absolute left-0 top-10 w-28 md:w-[250px] animate-float hidden md:block"
      />

      <Container>
        <div className="mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center bg-white/10 backdrop-blur-lg rounded-lg p-8 shadow-lg">
          {/* ✅ ستون متن توضیحات */}
          <div className="w-full text-center md:text-right">
            <span className="block text-secondary font-semibold mb-3">
              با تعویض به موقع موتور کولرهای خود، از قبض‌های نجومی برق خداحافظی کنید!
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-6">
              کاهش محسوس مصرف انرژی
            </h1>
            <p className="text-blue-900 text-opacity-90 mb-6 leading-relaxed">
              با کولرهای کم‌مصرف ما، هزینه‌های برق شما کاهش چشمگیری خواهد داشت.
              نمودارهای سمت راست میزان صرفه‌جویی و عملکرد کلی پروژه را نشان می‌دهد.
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

            <Button className="mt-3 px-5 py-2 text-blue-900 bg-white rounded-md shadow-md transition hover:bg-gray-200">
              اطلاعات بیشتر
            </Button>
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
                  <CircularProgress value={progressValues[index]} max={item.range} />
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
      <img
        src={WindLeft}
        alt="Cloud Right"
        className="absolute right-0 bottom-0 w-28 md:w-[250px] animate-float hidden md:block"
      />
    </section>
  );
};

export default CircleProgressSection;

