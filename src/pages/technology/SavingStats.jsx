import React from "react";

const SavingStats = () => {
  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* عنوان */}
        <h2 className="text-3xl font-extrabold text-blue-900 mb-8 text-center">
          آمار و ارقام صرفه‌جویی
        </h2>

        {/* متن توضیحی */}
        <div className="bg-blue-50 border-r-4 border-[#00a491] p-6 rounded-lg shadow mb-12 text-gray-700 leading-loose text-justify">
          <p className="mb-4">
            موتورهای جدید BLDC به میزان قابل توجهی مصرف انرژی الکتریکی را کاهش می‌دهند. بررسی‌های فنی این امر را ناشی از سه علت می‌داند:
          </p>
          <ul className="list-disc pr-6 space-y-3">
            <li>
              <strong>ساختار موتور:</strong> به جای استفاده از جاروبک، روتور از مغناطیس دائم ساخته شده و سیم‌پیچ‌ها روی استاتور ثابت هستند.
            </li>
            <li>
              <strong>ترموستات هوشمند:</strong> تنظیم دمای محیط به صورت خودکار باعث خاموش شدن موتور یا کاهش دور در زمان رسیدن به دمای مطلوب می‌شود.
            </li>
            <li>
              <strong>درایور هوشمند:</strong> کنترل دقیق جریان و ولتاژ بر اساس بار کولر و نیاز محیط، موتور را در حالت بهینه نگه می‌دارد.
            </li>
          </ul>
          <p className="mt-4">
            نمودارهای زیر که بر اساس آزمایش‌ها و بررسی‌های فنی تهیه شده‌اند، به‌وضوح نشان‌دهنده کاهش ۵۰٪ مصرف برق پس از نصب موتورهای BLDC هستند.
          </p>
        </div>

        {/* جای نمودارها */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center shadow-inner text-gray-400 text-lg">
            📊 نمودار مصرف برق
          </div>
          <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center shadow-inner text-gray-400 text-lg">
            📊 نمودار کنترل دما
          </div>
          <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center shadow-inner text-gray-400 text-lg">
            📊 نمودار عملکرد درایور
          </div>
        </div>
      </div>
    </section>
  );
};

export default SavingStats;
