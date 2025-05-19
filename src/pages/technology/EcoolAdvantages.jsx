import React from "react";
import {
  FaBolt, FaWater, FaFan, FaThermometerHalf,
  FaRobot, FaSatelliteDish, FaVolumeMute, FaBalanceScale,
  FaCogs, FaToggleOn, FaWind, FaTools,
  FaSnowflake, FaShieldAlt, FaRecycle, FaCheckCircle,
} from "react-icons/fa";

const advantages = [
  {
    icon: <FaBolt />,
    title: "کاهش ۵۰٪ مصرف برق",
    desc: "ارتقاء رتبه انرژی کولر از G و F به A++ با موتور BLDC ایکول.",
  },
  {
    icon: <FaWater />,
    title: "کاهش ۳۸٪ مصرف آب",
    desc: "صرفه‌جویی در مصرف منابع آبی، کمک به محیط زیست.",
  },
  {
    icon: <FaFan />,
    title: "تنظیم دور موتور از ۱ تا ۲۰",
    desc: "جایگزینی برای حالت دو دور سنتی کند/تند.",
  },
  {
    icon: <FaThermometerHalf />,
    title: "تنظیم دمای محیط به‌صورت دستی",
    desc: "کنترل دما با توجه به نیاز کاربران.",
  },
  {
    icon: <FaRobot />,
    title: "تنظیم هوشمند دما",
    desc: "سیستم هوشمند کنترل دما بدون دخالت کاربر.",
  },
  {
    icon: <FaSatelliteDish />,
    title: "ریموت کنترل RF",
    desc: "کنترل از هر جای خانه بدون نیاز به نشانه‌گیری مستقیم.",
  },
  {
    icon: <FaVolumeMute />,
    title: "کاهش صدای کولر",
    desc: "به دلیل حذف تسمه و فولی در ساختار جدید.",
  },
  {
    icon: <FaBalanceScale />,
    title: "رفع مشکل بالانس نبودن فولی",
    desc: "افزایش پایداری عملکرد کولر.",
  },
  {
    icon: <FaCogs />,
    title: "نصب مستقیم موتور",
    desc: "نصب سریع روی شفت پروانه، بدون نیاز به تسمه.",
  },
  {
    icon: <FaToggleOn />,
    title: "کنترل پمپ آب با پنل و ریموت",
    desc: "دیگر نیازی به کلیدهای سنتی کولر نیست.",
  },
  {
    icon: <FaWind />,
    title: "ثبات فشار هوای خروجی",
    desc: "تنظیم اتومات دور موتور در واکنش به دریچه‌های باز/بسته.",
  },
  {
    icon: <FaTools />,
    title: "نیاز کمتر به تعمیر و نگهداری",
    desc: "برخلاف کولرهای سنتی، سرویس منظم لازم نیست.",
  },
  {
    icon: <FaSnowflake />,
    title: "افزایش بازدهی سرمایش",
    desc: "عملکرد خنک‌کنندگی بهتر نسبت به موتورهای قدیمی.",
  },
  {
    icon: <FaShieldAlt />,
    title: "۲ سال گارانتی و ۱۰ سال خدمات",
    desc: "پشتیبانی رسمی توسط شرکت ارج از تاریخ نصب.",
  },
  {
    icon: <FaRecycle />,
    title: "قابلیت اتصال به پمپ تخلیه",
    desc: "برای پاکسازی رسوبات و جرم ته‌نشین‌شده کف کولر.",
  },
  {
    icon: <FaCheckCircle />,
    title: "صرفه‌جویی بلندمدت و بهینه‌سازی عملکرد",
    desc: "طراحی مدرن موتور BLDC در کاهش هزینه‌های عملیاتی موثر است.",
  },
];

const EcoolAdvantages = () => {
  return (
    <section className="bg-blue-50 py-16 px-4 sm:px-6 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-extrabold text-blue-900 text-center mb-10">
          مزایای فناوری ایکول برای کولرهای آبی
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {advantages.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-6 text-right border-r-4 border-[#00a491] hover:shadow-xl transition"
            >
              <div className="flex items-center justify-start mb-4">
                <div className="text-[#00a491] text-3xl ml-4">{item.icon}</div>
                <h3 className="text-blue-900 font-bold text-lg">{item.title}</h3>
              </div>
              <p className="text-gray-700 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EcoolAdvantages;
