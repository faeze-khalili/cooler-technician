import React from "react";
import "aos/dist/aos.css";

const ProjectBenefitCard = ({ icon, title, description }) => {
  return (
    <div
      className="relative bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-xl p-4 w-full max-w-sm text-center border border-gray-300 transition-all transform hover:scale-105 hover:shadow-2xl"
      data-aos="fade-up"
      data-aos-delay="200"
    >
      {/* ✅ افکت نور ملایم پشت کارت */}
      <div className="absolute -top-14 mt-10 left-1/2 -translate-x-1/2 w-28 h-28 bg-with blur-[60px] opacity-50 rounded-full" />

      {/* ✅ آیکون کمی بالاتر برای تعادل بهتر */}
      <div className="w-20 h-20 bg-gray-100 bg-opacity-80 rounded-full flex items-center justify-center mx-auto shadow-inner border border-white/50">
        <img src={icon} alt={title} className="w-14 h-14 object-contain" />
      </div>

      {/* ✅ عنوان و توضیحات */}
      {/* <h3 className="text-sm font-semibold text-blue-900 mt-6">{title}</h3> */}
      <p
        className="text-gray-600 text-sm mt-3 leading-relaxed transition-opacity duration-500 ease-in-out group-hover:opacity-100"
      >
        {description}
      </p>
    </div>
  );
};

export default ProjectBenefitCard;
