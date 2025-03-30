import React from "react";
import {
  HiOutlineUser,
  HiOutlineClipboardList,
  HiOutlineAdjustments,
  HiOutlineShoppingCart,
} from "react-icons/hi";

// آرایه مراحل
const steps = [
  {
    title: "راهنما",
    icon: <HiOutlineClipboardList size={28} />,
    description:
      "کاهش پسماندهای خانگی و جلوگیری از آلودگی خاک و آب با خرید و فروش مواد بازیافتی.",
    mt: "mt-0",
  },
  {
    title: "کاربری",
    icon: <HiOutlineUser size={28} />,
    description:
      "با انتخاب نوع کاربری مناسب، فرآیند ثبت‌نام و استفاده از سامانه راحت‌تر می‌شود.",
    mt: "mt-4 md:mt-0",
  },
  {
    title: "ثبت نام",
    icon: <HiOutlineAdjustments size={28} />,
    description:
      "فرآیند ثبت‌نام سریع و آسان برای شروع همکاری در پلتفرم سبزماند.",
    mt: "mt-4 md:mt-0",
  },
  {
    title: "خرید و فروش",
    icon: <HiOutlineShoppingCart size={28} />,
    description:
      "آغاز خرید و فروش هوشمندانه مواد بازیافتی با سودآوری و کمک به محیط زیست.",
    mt: "mt-4 md:mt-0",
  },
];

// کامپوننت نشانگر اشکی
const Marker = ({ icon, title }) => {
  return (
    <div className="relative w-20 h-28 flex flex-col items-center transition-all duration-300 hover:scale-105">
      {/* شکل اشکی با گرادیان */}
      <svg
        width="120"
        height="140"
        viewBox="0 0 64 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-xl"
      >
        <path
          d="M32 0C14.3 0 0 14.3 0 32C0 51.4 32 80 32 80C32 80 64 51.4 64 32C64 14.3 49.7 0 32 0Z"
          fill="#1662A3" // هر رنگ دلخواه
        />
      </svg>

      {/* دایره سفید با آیکن */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-white rounded-full p-8 w-14 h-14 flex flex-col items-center justify-center shadow-lg">
        <div className="text-[#00a491]">{icon}</div>
        <span className="text-[10px] text-[#00a491] font-semibold mt-1 whitespace-nowrap">
          {title}
        </span>
      </div>
    </div>
  );
};

const StepsTimeline = () => {
  return (
    <section className="relative py-20 px-4 overflow-hidden" dir="rtl">
      <div className="absolute top-0 left-0 w-full h-64 bg-[url('/wave-top.svg')] bg-no-repeat bg-cover" />

      {/* پس‌زمینه گرادیان ملایم */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#e6faf5] to-white -z-10" />

      <h2 className="text-3xl md:text-4xl font-bold text-center text-[#00a491] mb-16">
        مسیر راهنما و شروع در طرح
      </h2>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-12">
        {steps.map((step, index) => (
          <div
            key={index}
            className={`flex flex-col p-5 items-center text-center relative ${step.mt} md:flex-1`}
          >
            {/* نشانگر اشکی */}
            <Marker icon={step.icon} title={step.title} />

            {/* خط‌چین بین مراحل - در حالت دسکتاپ */}
            {index < steps.length - 1 && (
              <div
                className="
                  hidden md:block
                  absolute
                  top-[50px]
                 
                  w-16
                  h-0.5
                  border-t-2
                  border-dashed
                  border-[#00a491]
                "
              />
            )}

            {/* توضیحات هر مرحله */}
            <div className="mt-6 bg-white p-4 rounded-2xl shadow-md max-w-xs text-sm text-gray-700 leading-6 hover:shadow-xl transition-shadow duration-300">
              {step.description}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StepsTimeline;
