import React from "react";

const HeroSection = () => {
  return (
    <section className="bg-purple-50 py-12 px-4 text-center">
      <div className="max-w-4xl mx-auto">
        <img src="path/to/lightbulb-icon.svg" alt="Idea" className="w-32 mx-auto" />
        <h1 className="text-4xl font-bold text-purple-700 mt-6">ایده‌پردازی و سرمایه‌گذاری</h1>
        <p className="text-gray-600 mt-4">رویداد اشتراک‌گذاری تجربیات و چالش‌های فناوری ایران</p>
      </div>
    </section>
  );
};

export default HeroSection;
