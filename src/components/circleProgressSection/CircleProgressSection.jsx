import React, { useEffect, useState } from "react";
import {
  FaBolt,
  FaClock,
  FaCompressAlt,
  FaVolumeDown
} from "react-icons/fa";
import CircularProgress from "./CircularProgress";
import Container from "../container/Container";

const progressData = [
  {
    icon: <FaVolumeDown />,
    title: "میزان کاهش صدا",
    max: 100,
    value: 70,
    unit: "%",
    description: "کاهش آلودگی صوتی تا ۷۰٪ به لطف طراحی بدون لرزش",
  },
  {
    icon: <FaBolt />,
    title: "کاهش مصرف برق",
    max: 100,
    value: 50,
    unit: "%",
    description: "کاهش میانگین مصرف برق تا ۵۰٪ با استفاده از درایور هوشمند",
  },
  {
    icon: <FaClock />,
    title: "زمان تقریبی نصب",
    max: 24,
    value: 2,
    unit: "ساعت",
    description: "نصب کامل موتور در کمتر از ۲ ساعت توسط نصاب مجاز",
  },
  {
    icon: <FaCompressAlt />,
    title: "کاهش قطعات موردنیاز",
    max: 100,
    value: 30,
    unit: "%",
    description: "۳۰٪ قطعات کمتر نسبت به موتورهای سنتی؛ تعمیرات ساده‌تر",
  },
];

const CircleProgressSection = () => {
  const [progress, setProgress] = useState(progressData.map(() => 0));

  useEffect(() => {
    const onScroll = () => {
      const el = document.getElementById("progress-section");
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        setProgress(progressData.map((p) => p.value));
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
  <div
      className="relative bg-blue-50 py-5 px-6 rounded-xl max-w-6xl mx-auto mt-5"
      data-aos="fade-up"
    >
    <section id="progress-section" className="py-16">
      <Container>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
          {progressData.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center bg-white/70 backdrop-blur-md border border-white/30 rounded-xl shadow-lg p-5 w-full max-w-[230px] hover:shadow-xl transition"            >
              {/* دایره پیشرفت */}
              <CircularProgress value={progress[index]} max={item.max} unit={item.unit} />

              {/* آیکن و عنوان */}
              <div className="text-blue-900 font-bold mt-3 text-sm flex flex-col items-center gap-1">
                <span className="text-lg">{item.icon}</span>
                <span>{item.title}</span>
              </div>

              {/* توضیح متن پایین */}
              <p className="mt-2 text-xs text-blue-800 leading-snug">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
    </div>
  );
};

export default CircleProgressSection;
