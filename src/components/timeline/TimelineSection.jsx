import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  FaProjectDiagram,
  FaUserPlus,
  FaTools,
  FaShippingFast,
  FaCheckCircle,
} from "react-icons/fa"; // آیکون‌های مرتبط

const timelineData = [
  {
    id: 1,
    date: "اسفند 1403",
    title: "شروع پروژه",
    description:
      "در این مرحله، برنامه‌ریزی اولیه انجام شده و تیم اجرایی برای راه‌اندازی پروژه و توسعه زیرساخت‌ها آماده می‌شود.",
    icon: <FaProjectDiagram className="text-2xl text-blue-900" />,
  },
  {
    id: 2,
    date: "فروردین 1404",
    title: "شروع ثبت نام نصابان و همکاران",
    description:
      "پلتفرم ثبت‌نام برای تکنسین‌ها و همکاران راه‌اندازی می‌شود تا افراد واجد شرایط بتوانند در این طرح شرکت کنند.",
    icon: <FaUserPlus className="text-2xl text-blue-900" />,
  },
  {
    id: 3,
    date: "اردیبهشت 1404",
    title: "شروع ثبت درخواست تعویض موتور",
    description:
      "کاربران می‌توانند درخواست‌های خود را برای تعویض موتور کولرهای فرسوده ارسال کنند و فرآیند بررسی درخواست آغاز می‌شود.",
    icon: <FaTools className="text-2xl text-blue-900" />,
  },
  {
    id: 4,
    date: "خرداد 1404",
    title: "ارسال درخواست‌ها به نصابان و شروع فرآیند",
    description:
      "درخواست‌های تایید شده به نصابان ارسال می‌شود و هماهنگی‌های لازم برای انجام عملیات تعویض موتور آغاز خواهد شد.",
    icon: <FaShippingFast className="text-2xl text-blue-900" />,
  },
  {
    id: 5,
    date: "شهریور 1404",
    title: "تعویض بیش از هزار موتور کولر فرسوده",
    description:
      "بیش از هزار کولر فرسوده با موفقیت تعویض شده و کاربران از عملکرد بهتر و بهینه‌تر کولرهای خود بهره‌مند می‌شوند.",
    icon: <FaCheckCircle className="text-2xl text-blue-900" />,
  },
];

const TimelineSection = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, offset: 100 });
  }, []);

  return (
    <div className="bg-blue-50 py-16 px-4 md:px-6">
      <div className="max-w-4xl mx-auto">
        {/* 🔹 عنوان سکشن */}
        <div className="relative flex items-center justify-start my-4">
          {/* عنوان */}
          <h2 className="relative text-lg px-8 py-4 bg-white shadow-lg lg:text-2xl font-bold text-blue-900 text-right rounded-lg">
            مراحل شروع پروژه{" "}
          </h2>
          <div className="absolute h-16 right-0 w-2 ml-4 bg-gradient-to-b from-secondary to-secondary rounded-r-2xl"></div>

          {/* خط عمودی کنار عنوان */}
        </div>

        {/* 🔹 تایم‌لاین */}
        <div className="relative">
          {/* ✅ خط تایم‌لاین وسط */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-[#F96E2A] h-full hidden md:block"></div>

          {timelineData.map((item, index) => (
            <div
              key={item.id}
              className={`relative flex flex-col md:flex-row items-center justify-between w-full mb-12 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
              data-aos="fade-up"
            >
              {/* ✅ آیکون تایم‌لاین چسبیده به خط */}
              <div className="absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-md border-2 border-[#F96E2A] flex items-center justify-center">
                {item.icon}
              </div>

              {/* ✅ کارت تایم‌لاین */}
              <div className="w-full md:w-5/12 bg-white p-4 rounded-lg shadow-lg hover:scale-105 transition-transform duration-300">
                {/* 🔹 تاریخ */}
                <span className="text-sm font-semibold bg-[#F96E2A] text-white px-3 py-1 rounded-md">
                  {item.date}
                </span>

                {/* 🔹 عنوان و توضیحات */}
                <h3 className="text-lg font-bold text-blue-900 mt-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-700 mt-1">{item.description}</p>
              </div>

              {/* ✅ دایره تایم‌لاین */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-5 h-5 bg-blue-900 rounded-full border-4 border-white hidden md:block"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TimelineSection;
