import React, { useState } from "react";
import { GiFactory, GiCooler } from "react-icons/gi";
import motorImage from "../../assets/img/motorImage.webp"; 
import coolers from "../../assets/img/coolers.webp"
import { FiChevronRight } from "react-icons/fi";


const aboutData = [
  {
    icon: <GiFactory className="text-[#00a491] text-4xl" />,
    title: "آشنایی با الکتروموتور کولر آبی BLDC",
    image: motorImage,
    content: `الکتروموتور BLDC یا «موتور جریان مستقیم بدون جاروبک» نسل جدیدی از موتورهای الکتریکی است که به سرعت جایگزین موتورهای نسل قبل خود یعنی موتورهای القایی می‌شوند. این الکتروموتورها از صنایع بزرگ گرفته تا وسایلی مانند خودرو، موتور سیکلت، ماشین لباسشویی، پهپاد و... مورد استفاده قرار می‌گیرند. از چندی پیش در شرکت ارج نیز در برخی از محصولات مانند کولر آبی نصب شده و عملکرد بسیار خوبی داشته‌‌اند.
همکار و شریک تجاری ارج در این فناوری، یک شرکت دانش‌بنیان ایرانی به نام شرکت فناوران سپهران موتور است که از سال 1396 فعالیت خود را در زمینه طراحی و تولید الکتروموتورهای BLDC  آغاز کرده. این شرکت با بهره‌گیری از دانش متخصصان داخلی، فناوری‌های پیشرفته و تعهد به کیفیت، توانسته جایگاه ویژه‌ای در صنعت الکتروموتور کسب کند. در حال حاضر فناوران سپهران موتور، یکی از شرکت‌های دانش بنیان زیرمجموعه گروه صنعتی ارج می‌باشد. 
`,
  },
  {
    icon: <GiCooler className="text-[#00a491] text-4xl" />,
    title: "تفاوت موتور القایی با موتور BLDC",
    image: coolers,
    content: `در الکتروموتورهای قدیمی که به موتورهایی القایی معروفند از Brush  یا جاروبک استفاده می‌شود. این قطعه که اغلب از جنس گرافیت یا مس بوده در واقع یک رساناست که وظیفه انتقال جریان الکتریکی بین قطعات متحرک و ثابت موتور را بر عهده دارد. زمانی که قطعه متحرک (روتور) شروع به چرخش می‌کند برای تولید جریان الکتریکی باید ارتباط دائمی بین سیم‌پیچ‌های آن و بخش ثابت (استاتور) برقرار باشد. اینجا است که جاروبک‌ها نقش خود را ایفا می‌کنند و به وسیله تماس فیزیکی با سطح روتور، جریان الکتریکی را منتقل می‌کنند. این موتورها علاوه بر مصرف بالای انرژی نیاز به تعمیر و نگهداری منظم برای تمیز کردن یا تعویض جاروبک‌ها را دارند. بعلاوه موتورهای قدیمی کولرهای آبی با یاتاقان کار می‌کنند که نیاز به روغن‌کاری منظم و چک کردن تسمه و فولی دارند.
اما در موتورهای BLDC  یا «موتورهای جریان مستقیم بدون جاروبک» برای تبدیل انرژی الکتریکی به مکانیکی به جای استفاده از جاروبک، مدارهای الکتریکی پیشرفته‌ای برای تغییر و تنظیم جریان الکتریکی در سیم‌پیچها بکار رفته است. در این موتورها جریان الکتریکی به سیم‌پیچ‌های روتور انجام انتقال نمی‌یابد. روتور از جنس مغناطیس دائم ساخته شده و سیم‌پیچ‌ها روی استاتور ثابت هستند و نمی‌چرخند. به همین دلیل نیاز به جاروبک برای عمل کموتاسیون وجود ندارد. از طرف دیگر در موتورها BLDC، درایورهای هوشمند یا همان کنترل‌کننده‌های سرعت  (Electronic Speed Controllers: ESC) به‌طور دقیق سرعت و توان مصرفی موتور را تنظیم می‌کنند. این درایورها، به جای اینکه موتور را همیشه در دور ثابت نگه دارند، با توجه به بار و نیاز کولر، میزان جریان و ولتاژ ورودی به موتور را تغییر می‌دهند. به عبارت دیگر، موتور تنها زمانی که به سرعت بیشتری نیاز دارد ولتاژ و جریان بیشتری دریافت می‌کند. این امر باعث می‌شود که موتور همیشه در حالت بهینه خود عمل کند و مصرف انرژی کاهش یابد. از آنجا که موتورBLDC با ماکسیمم گشتاور کار می‌کند بازدهی بالاتر را با جریان الکتریکی کمتر مقدور می‌سازد. به همین خاطر مصرف برق آنها در کولرهای آبی نصف موتورهای القایی است. قابلیت کنترل‌پذیری بالای این موتورها به دلیل استفاده از مکانیزم‌های فیدبک برای رسیدن به گشتاور دلخواه و دقیق است. این موتورها بخاطر عدم استفاده از جاروبک طول عمر بیشتری داشته و صدای کمتری ایجاد می‌کنند. همچنین نیاز به بازدید منظم و سرویس سالانه ندارند.
`,
  },
];

const MotorComparison = () => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const handleToggle = (index) => {
    setExpandedIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-20">
      <div className="max-w-7xl mx-auto space-y-16">
        {aboutData.map((item, index) => {
          const isEven = index % 2 === 0;
          const isOpen = expandedIndex === index;
          const words = item.content.split(" ");
          const preview = words.slice(0, 100).join(" ") + " ...";

          return (
            <div
              key={index}
              className={`flex flex-col md:flex-row ${
                !isEven ? "md:flex-row-reverse" : ""
              } items-center gap-8`}
              data-aos={isEven ? "fade-right" : "fade-left"}
            >
              {/* تصویر */}
              <div className="w-full md:w-1/3">
                <img
                  src={item.image}
                  alt={item.title}
                  className="rounded-xl object-cover w-full max-h-[400px]"
                />
              </div>

              {/* متن */}
              <div className="w-full md:w-2/3 text-right">
                <div className="flex items-center gap-3 mb-3">
                  {item.icon}
                  <h3 className="text-xl font-bold text-blue-900 relative inline-block">
                    {item.title}
                    <span className="absolute bottom-[-10px] right-0 w-14 h-1 bg-[#00a491] rounded-full"></span>
                  </h3>
                </div>

                <p
                  className={`transition-all duration-500 ease-in-out overflow-hidden text-sm sm:text-base text-gray-800 text-justify ${
                    isOpen ? "max-h-[1000px]" : "max-h-[140px]"
                  }`}
                >
                  {item.content}
                </p>

                <button
                  onClick={() => handleToggle(index)}
                  className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#00a491] hover:text-blue-800 transition group"
                >
                  {isOpen ? "بستن" : "مطالعه بیشتر"}
                  <FiChevronRight
                    className={`transition-transform duration-300 transform ${
                      isOpen ? "rotate-0" : "rotate-90"
                    }`}
                  />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default MotorComparison;
