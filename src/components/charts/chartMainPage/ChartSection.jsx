import React from "react";
import Container from "../../container/Container";
import Chart from "./BldcComparisonChart";

const ChartSection = () => {
  return (
    <div
      className="relative bg-blue-50 py-5 px-6 rounded-xl max-w-6xl mx-auto mt-5"
      data-aos="fade-up"
    >
      <Container>
        <div className="flex flex-col-reverse lg:flex-row-reverse items-center justify-between gap-10 lg:gap-8  backdrop-blur-md rounded-3xl py-10">
          {/* تصویر نمودار */}
          <div className="w-full lg:w-1/2 flex justify-center items-center">
            {/* <img
              src={chart}
              alt="نمودار صرفه‌جویی"
              className="w-full max-w-[420px] h-auto object-contain drop-shadow-xl"
              loading="lazy"
            /> */}
            <Chart />
          </div>

          {/* متن سمت راست */}
          <div className="w-full lg:w-1/2 text-center lg:text-right">
            <span className="inline-block font-medium text-secondary text-sm lg:text-base mb-3 border-b border-secondary border-opacity-40 pb-1">
              پایان قبض‌های نجومی برق!
            </span>
            <h2 className="text-xl lg:text-2xl font-extrabold text-blue-900 mb-6 leading-tight">
              آمار و ارقام دقیق صرفه جویی موتورهای جدید{" "}
            </h2>
            <p className="text-blue-900 text-sm lg:text-base leading-relaxed mb-4">
              موتورهای جدید <strong>BLDC</strong> به میزان قابل توجهی مصرف انرژی
              الکتریکی را کاهش می‌دهند. بررسی‌های فنی این امر را ناشی از سه علت
              می‌داند:
            </p>

            <ul className="list-disc pr-5 text-blue-900 text-sm lg:text-base leading-relaxed space-y-2 mb-6">
              <li>
                <strong>ساختار موتور:</strong> به جای استفاده از جاروبک برای
                ارتباط دائمی بین سیم‌پیچ‌ها و استاتور، روتور از جنس مغناطیس دائم
                ساخته شده و سیم‌پیچ‌ها روی استاتور ثابت هستند.
              </li>
              <li>
                <strong>تنظیم دمای هوشمند:</strong> از طریق ترموستات که باعث
                کاهش دور یا خاموش شدن کولر در هنگام رسیدن به دمای مطلوب می‌شود.
              </li>
              <li>
                <strong>درایور هوشمند:</strong> به‌طور دقیق سرعت و توان مصرفی
                موتور را تنظیم می‌کند. درایور به جای اینکه موتور را همیشه در دور
                ثابت نگه دارد با توجه به بار و نیاز کولر، میزان جریان و ولتاژ
                ورودی به موتور را تغییر می‌دهد.
              </li>
            </ul>

           
          </div>
        </div>
      </Container>
    </div>
  );
};

export default ChartSection;
