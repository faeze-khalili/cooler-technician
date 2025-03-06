import React, { useState, useEffect, useRef } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import elec from "../../assets/img/elec.png";
import water from "../../assets/img/water.png";
import cost from "../../assets/img/14.png";
import cool from "../../assets/img/cool.png";

const stats = [
  {
    label: "کاهش مصرف برق",
    value: 85,
    color: "bg-white",
    glow: "shadow-blue-200",
    icon: elec,
    description: "با فناوری‌های جدید، مصرف برق تا 85٪ کاهش یافته و هزینه‌های برق شما کمتر می‌شود.",
  },
  {
    label: "کاهش مصرف آب",
    value: 75,
    color: "bg-white",
    glow: "shadow-blue-200",
    icon: water,
    description: "سیستم‌های جدید مدیریت آب باعث کاهش 75٪ مصرف آب و صرفه‌جویی در منابع می‌شوند.",
  },
  {
    label: "کاهش هزینه خانوار",
    value: 40,
    color: "bg-white",
    glow: "shadow-blue-200",
    icon: cost,
    description: "با کاهش مصرف انرژی و آب، هزینه‌های ماهانه خانوار تا ۴۰٪ کاهش پیدا می‌کند.",
  },
  {
    label: "افزایش خنک‌کنندگی",
    value: 90,
    color: "bg-white",
    glow: "shadow-blue-200",
    icon: cool,
    description: "سیستم‌های سرمایشی جدید عملکرد بهتری داشته و ۹۰٪ هوای مطبوع‌تری ایجاد می‌کنند.",
  },
];

const Counter = ({ end, trigger }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (trigger) {
      let start = 0;
      const step = Math.ceil(end / 80);
      const interval = setInterval(() => {
        start += step;
        if (start >= end) {
          setCount(end);
          clearInterval(interval);
        } else {
          setCount(start);
        }
      }, 20);

      return () => clearInterval(interval);
    }
  }, [trigger, end]);

  return (
    <span className="text-4xl font-extrabold text-blue-950">
      {count}%
    </span>
  );
};

const StatCard = ({ stat, index }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.6 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`relative ${stat.color} text-gray-800 p-6 rounded-3xl shadow-lg ${stat.glow} border border-gray-200 transition-transform transform hover:scale-105 hover:shadow-2xl`}
      data-aos="fade-up"
      data-aos-delay={index * 150}
    >
      {/* آیکن با پس‌زمینه روشن‌تر */}
      <div className="flex items-center justify-center p-5 bg-gray-100 rounded-full shadow-md">
        <img src={stat.icon} alt={stat.label} className="w-16 h-16 object-contain" />
      </div>

      {/* عدد و عنوان */}
      <div className="text-center mt-6">
        <Counter end={stat.value} trigger={isVisible} />
        <div className="border-b-2 border-dashed border-gray-300 mt-2 mx-6"></div>
        <p className="text-lg mt-4 font-semibold text-blue-900">{stat.label}</p>
      </div>

      {/* توضیحات */}
      <p className="text-sm mt-4 text-gray-600 text-center leading-relaxed">
        {stat.description}
      </p>
    </div>
  );
};

const ProjectList = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div className="w-full py-20 px-6">
      {/* عنوان زیبا و حرفه‌ای */}
      <div className="relative flex items-center justify-start gap-6 mb-12">
        <h2 className="relative text-xl lg:text-2xl px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-400 shadow-md font-bold text-white rounded-lg">
          تأثیرات فوق‌العاده پروژه ما
        </h2>
        <div className="absolute h-12 right-0 w-3 bg-gradient-to-b from-blue-500 to-blue-700 rounded-r-2xl"></div>
      </div>

      {/* نمایش کارت‌های آمار با طراحی ریسپانسیو */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, index) => (
          <StatCard key={index} stat={stat} index={index} />
        ))}
      </div>
    </div>
  );
};

export default ProjectList;
