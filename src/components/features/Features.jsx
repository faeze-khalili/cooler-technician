import React, { useEffect } from "react";
import FeatureCard from "./FeatureCard";
import Container from "../container/Container"; // ✅ افزودن Container
import { FaBolt, FaFan, FaThermometerHalf } from "react-icons/fa"; // آیکون‌های ویژگی‌ها

const featuresData = [
  {
    title: "موتور ۳۵۰۰ ارج",
    subtitle: "بهینه و کم‌مصرف",
    price: "۳,۹۰۰,۰۰۰ تومان",
    features: [
      { icon: <FaBolt />, text: "مصرف برق کم و بهینه" },
      { icon: <FaFan />, text: "مناسب فضاهای کوچک" },
      { icon: <FaThermometerHalf />, text: "عملکرد عالی در آب و هوای معتدل" },
    ],
    isHighlighted: false,
  },
  {
    title: "موتور ۵۵۰۰ ارج",
    subtitle: "مناسب فضاهای متوسط",
    price: "۶,۹۰۰,۰۰۰ تومان",
    features: [
      { icon: <FaBolt />, text: "قدرت خنک‌کنندگی بالا" },
      { icon: <FaFan />, text: "پرتاب باد قوی و یکنواخت" },
      { icon: <FaThermometerHalf />, text: "مقاوم در برابر گرمای شدید" },
    ],
    isHighlighted: true, // ✅ کارت وسطی بزرگ‌تر خواهد شد
  },
  {
    title: "موتور ۷۵۰۰ ارج",
    subtitle: "قوی‌ترین موتور",
    price: "۹,۵۰۰,۰۰۰ تومان",
    features: [
      { icon: <FaBolt />, text: "خنک‌کنندگی فوق‌العاده سریع" },
      { icon: <FaFan />, text: "مناسب محیط‌های صنعتی و تجاری" },
      { icon: <FaThermometerHalf />, text: "دارای تکنولوژی تنظیم دمای هوشمند" },
    ],
    isHighlighted: false,
  },
];

const Features = () => {
  useEffect(() => {
    const cards = document.querySelectorAll(".card-animate");
    cards.forEach((card, index) => {
      setTimeout(() => {
        card.classList.add("opacity-100", "translate-y-0");
      }, index * 200);
    });
  }, []);

  return (
    <Container>
      <div className="text-center py-12">
        {/* عنوان کلی */}
        <div className="w-full my-6 relative flex items-center justify-start gap-12">
        {/* عنوان */}
        <h2 className="relative text-lg px-8 py-4 bg-white shadow-lg lg:text-2xl font-bold text-blue-900 text-right rounded-lg">
          بهترین موتور کولرها با بالاترین کارایی{" "}
        </h2>
        <div className="absolute h-16 right-0 w-2 ml-4 bg-gradient-to-b from-secondary to-secondary rounded-r-2xl"></div>

        {/* خط عمودی کنار عنوان */}
      </div>

        {/* لیست کارت‌ها */}
        <div
          className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8 px-4 md:px-8"
          data-aos="fade-up"
        >
          {featuresData.map((feature, index) => (
            <div
              key={index}
              className={`transition-transform duration-300 ease-in-out ${
                feature.isHighlighted
                  ? "scale-105 md:scale-110"
                  : "hover:scale-105"
              }`}
            >
              <FeatureCard {...feature} />
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
};

export default Features;
