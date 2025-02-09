// import React, { useState, useRef, useEffect } from "react";
// import Container from "../container/Container";
// import Icon1 from "../../assets/icons/collaps-best-prices.svg";
// import Icon2 from "../../assets/icons/collaps-gauranty.svg";
// import Icon3 from "../../assets/icons/collaps-lock.svg";
// import Icon4 from "../../assets/icons/collaps-speed.svg";
// import Icon5 from "../../assets/icons/collaps-support.svg";

// const featuresData = [
//   { title: "قیمت ایده آل", icon: Icon1 },
//   { title: "تضمین امنیت", icon: Icon2 },
//   { title: "سرعت و کیفیت بالا", icon: Icon3 },
//   { title: "پشتیبانی ۲۴/۷", icon: Icon4 },
//   { title: "گارانتی بازگشت وجه", icon: Icon5 },
// ];

// const IconFeature = () => {
//   const carouselRef = useRef(null);
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [itemsPerSlide, setItemsPerSlide] = useState(4);

//   useEffect(() => {
//     const updateItemsPerSlide = () => {
//       setItemsPerSlide(window.innerWidth >= 1024 ? 4 : 2);
//     };
//     updateItemsPerSlide();
//     window.addEventListener("resize", updateItemsPerSlide);
//     return () => window.removeEventListener("resize", updateItemsPerSlide);
//   }, []);

//   const maxIndex = featuresData.length - itemsPerSlide;

//   const goToSlide = (index) => {
//     if (index < 0) index = maxIndex; // اگر به چپ ترین نقطه برسیم، به انتها برو
//     if (index > maxIndex) index = 0; // اگر به راست‌ترین نقطه برسیم، به اول برگرد
//     setCurrentIndex(index);

//     if (carouselRef.current) {
//       carouselRef.current.style.transform = `translateX(-${index * 230}px)`;
//     }
//   };

//   const prevSlide = () => goToSlide(currentIndex - 1);
//   const nextSlide = () => goToSlide(currentIndex + 1);

//   return (
//     <Container>
//       <div className="relative w-full max-w-4xl mx-auto py-6 px-4 flex flex-col items-center justify-center bg-white shadow-md rounded-xl border border-gray-200">
//         {/* دکمه چپ (همیشه فعال باشد) */}
//         <button
//           onClick={prevSlide}
//           className="absolute z-40 left-2 top-1/2 transform -translate-y-1/2 p-3 rounded-full shadow-md bg-gray-400 hover:bg-gray-500 transition"
//         >
//           ◀
//         </button>

//         {/* اسلایدر */}
//         <div className="w-full overflow-hidden relative flex justify-center">
//           <div
//             ref={carouselRef}
//             className="flex transition-transform duration-500 ease-in-out"
//             style={{ width: `${featuresData.length * 230}px` }}
//           >
//             {featuresData.map((feature, index) => (
//               <div
//                 key={index}
//                 className="flex-none bg-white rounded-lg shadow-lg p-6 w-[220px] h-[220px] flex flex-col items-center justify-center text-center mx-2"
//               >
//                 {/* دایره برای آیکن */}
//                 <div className="relative w-20 h-20 flex items-center justify-center bg-gray-100 rounded-full">
//                   <img src={feature.icon} alt={feature.title} className="w-12 h-12" />
//                 </div>

//                 {/* عنوان ویژگی */}
//                 <h3 className="mt-4 text-lg font-bold text-blue-900">{feature.title}</h3>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* دکمه راست (همیشه فعال باشد) */}
//         <button
//           onClick={nextSlide}
//           className="absolute right-2 top-1/2 transform -translate-y-1/2 p-3 rounded-full shadow-md bg-gray-400 hover:bg-gray-500 transition"
//         >
//           ▶
//         </button>

//         {/* نقاط ناوبری */}
//         <div className="mt-6 flex space-x-2">
//           {Array.from({ length: maxIndex + 1 }).map((_, index) => (
//             <button
//               key={index}
//               onClick={() => goToSlide(index)}
//               className={`w-3 h-3 rounded-full transition-all duration-300 ${
//                 currentIndex === index ? "bg-blue-500 w-5" : "bg-gray-300"
//               }`}
//             ></button>
//           ))}
//         </div>
//       </div>
//     </Container>
//   );
// };

// export default IconFeature;
import React from "react";
import Container from "../container/Container";
import Icon1 from "../../assets/icons/collaps-best-prices.svg";
import Icon2 from "../../assets/icons/collaps-gauranty.svg";
import Icon3 from "../../assets/icons/collaps-lock.svg";
import Icon4 from "../../assets/icons/collaps-speed.svg";
import Icon5 from "../../assets/icons/collaps-support.svg";

const featuresData = [
  { title: "قیمت ایده آل و مناسب", icon: Icon1 },
  { title: "صرفه جویی در انرژی", icon: Icon2 },
  { title: "تضمین امنیت خدمت رسانی", icon: Icon3 },
  { title: "پشتیبانی تضمین شده", icon: Icon5 },
  { title: "انجام خدمات در محل", icon: Icon4 },
];

const IconFeature = () => {
  return (
    <Container>
      <div className="hidden md:block w-full max-w-4xl mt-[-120px] mx-auto py-4 px-4 bg-blue-50 shadow-md rounded-xl border border-gray-200">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {featuresData.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg p-6 flex flex-col items-center justify-center text-center h-[200px] 
              transition-transform duration-300 ease-in-out hover:scale-105"
            >
              {/* دایره برای آیکن */}
              <div className="relative w-20 h-20 flex items-center justify-center bg-gray-100 rounded-full">
                <img src={feature.icon} alt={feature.title} className="w-12 h-12" />
              </div>

              {/* عنوان ویژگی */}
              <h3 className="mt-4 text-lg font-bold text-blue-900">{feature.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
};

export default IconFeature;
