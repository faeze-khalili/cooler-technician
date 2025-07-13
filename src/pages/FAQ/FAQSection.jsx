// FaqSection.jsx
import React, { useState, useEffect } from "react";
import { FiChevronDown, FiChevronUp, FiSearch } from "react-icons/fi";
import AOS from "aos";
import "aos/dist/aos.css";
import Header from "../../components/navbar/Navbar";
import Footer from "../../components/footer/Footer";
import Container from "../../components/container/Container.jsx";
import PageBanner from "../../components/banner/PageBanner.jsx";
import faqsec from "../../assets/img/FAQ.webp";
import BackToTopButton from "../../components/button/BackToTopButton.jsx";
import GlobalFloatingActions from "../../components/button/GlobalFloatingActions.jsx";
import FAQPage from "../../assets/img/FAQs.jpg"

const faqs = [
  {
    question:
      "میزان صرفه‌جویی مصرف برق در الکتروموتور BLDC چه میزان خواهد بود؟",
    answer:
      "پس از نصب این موتور میزان مصرف برق کولر آبی ۵۰ درصد کاهش خواهد یافت.",
  },
  {
    question: "چه کولرهایی قابلیت شرکت در طرح تعویض را دارند؟",
    answer: "کولرهای آبی با ظرفیت هوادهی ۵۵۰۰ و ۷۰۰۰.",
  },
  {
    question: "آیا طرح ایکول روی سایر کولرهای آبی غیر از ارج نیز قابل اجراست؟",
    answer: "بله – در صورتی که دارای موتور ۵۵۰۰ و ۷۰۰۰ باشند.",
  },
  {
    question: "تعویض الکتروموتور چه مزایایی برای مصرف‌کننده دارد؟",
    answer: `
          • کاهش ۵۰ درصدی مصرف برق. میزان مصرف انرژی کولر آبی پس از تعویض از G و F به A++ ارتقا خواهد یافت.  
          • کاهش ۳۸ درصدی مصرف آب.  
          • تنظیم دور موتور از ۱ تا ۲۰ درجه.  
          • تنظیم دمای محیط به صورت دستی.  
          • تنظیم دمای محیط به‌صورت هوشمند و بدون دخالت کاربر.  
          • دارای ریموت کنترل RF که نیاز به نشانه‌گیری مستقیم ندارد.  
          • کاهش قابل توجه صدای کولر به دلیل ساختار موتور BLDC و حذف تسمه.  
          • نصب سریع و راحت موتور به‌صورت مستقیم روی شفت پروانه.  
          • فعال‌سازی پمپ آب از طریق پنل لمسی و ریموت کنترل، بدون کلیدهای قدیمی.  
          • حفظ فشار هوای خروجی از دریچه‌ها با تنظیم خودکار دور موتور، حتی در صورت باز یا بسته بودن دریچه‌ها.  
          • نیاز کمتر به تعمیر و نگهداری نسبت به موتورهای قدیمی.  
          • بازدهی سرمایش بالاتر نسبت به مدل‌های قدیمی.  
          • الکتروموتورهای BLDC طرح ایکول دارای ۲ سال گارانتی و ۱۰ سال خدمات پس از فروش هستند.  
          • امکان اتصال به پمپ تخلیه جهت خروج جرم و رسوبات کف کولر.
        `,
  },
  {
    question: "طرح تعویض در چه شهرهایی انجام می‌شود؟",
    answer: "در حال حاضر در شهر تهران.",
  },
  {
    question:
      "پس از خرید الکتروموتور جدید عملیات تعویض در چه زمانی انجام می‌شود؟",
    answer: "بین ۷ تا ۱۰ روز کاری.",
  },
  {
    question: "صرفه‌جویی آب در فناوری ایکول چگونه محقق می‌شود؟",
    answer:
      "به دلیل بازدهی بیشتر موتورهای جدید و استفاده از سیستم تنظیم دمای هوشمند، تا ۳۸ درصد در مصرف آب صرفه‌جویی خواهد شد.",
  },
  {
    question: "پس از عملیات تعویض، موتور قدیمی چه خواهد شد؟",
    answer:
      "موتور قدیمی متعلق به مشتری است. در صورت توافق با نصاب در مورد قیمت، موتور سالم یا معیوب قابل واگذاری به نصاب است.",
  },
  {
    question:
      "آیا امکان ثبت‌نام گروهی برای تعویض الکتروموتور در یک سفارش وجود دارد؟",
    answer:
      "بله، در صورتی که متقاضیان همه در یک نشانی باشند. در این صورت بهتر است قبل از ثبت‌نام با ما تماس بگیرید.",
  },
  {
    question: "مدارک لازم برای تحویل گرفتن موتور BLDC خریداری شده چیست؟",
    answer:
      "پیامک دریافت‌شده پس از خرید نهایی و ارائه آن به پیک حامل الکتروموتور.",
  },
  {
    question:
      "در هنگام حضور نصاب، مشتری چگونه از هویت و صحت مدارک وی مطلع می‌گردد؟",
    answer:
      "مشخصات سرویس‌کار پس از تعیین زمان نصب به شماره همراه متقاضی ارسال خواهد شد.",
  },
  {
    question: "شماره تماس مرکز تماس طرح ایکول چیست؟",
    answer: "شماره مرکز طرح ایکول 123456.",
  },
  {
    question: "ویژگی نصاب‌های طرح تعویض چیست؟",
    answer:
      "آموزش‌دیده و متخصص برای تعویض موتور و سرویس کولر آبی. قابل اطمینان برای حضور در حریم خصوصی متقاضیان تحت نظر شرکت ارج.",
  },
  {
    question: "مراحل طرح ایکول پس از مرحله خرید موتور جدید چیست؟",
    answer: `
          • دریافت پیامک حاوی معرفی نصاب تعویض.  
          • اعزام نصاب ظرف ۷ الی ۱۰ روز کاری و تعویض موتور در کمتر از ۲ ساعت.  
          • ارسال کد پایان کار توسط نصاب و تأیید آن توسط متقاضی.`,
  },
  {
    question: "پس از حضور نصاب، انجام عملیات تعویض موتور چقدر زمان خواهد برد؟",
    answer: "حدود ۲ ساعت.",
  },
  {
    question: "طرح ایکول چه مشکلاتی را از کولرهای آبی مرتفع می‌کند؟",
    answer: `
          • حذف موتور پرمصرف القایی که دو برابر موتورهای BLDC مصرف برق دارند.  
          • عدم نیاز به خاموش و روشن کردن مداوم کولر یا استفاده از کلیدهای تند و کند.  
          • بی‌نیاز از سرویس سالانه برای روغن‌کاری یا تعویض تسمه و فولی.  
          • کاهش قابل توجه صدای کولر به دلیل ساختار BLDC و حذف تسمه و فولی‌های نابلانس.  
          • نیاز کمتر به تعمیر و نگهداری نسبت به موتورهای قدیمی.`,
  },
  {
    question:
      "اطلاع‌رسانی مراحل اجرای طرح تعویض به مشتریان چگونه انجام می‌شود؟",
    answer: "از طریق لینک پیگیری سفارش در سایت و پیامک‌های ارسالی به متقاضی.",
  },
];

const highlight = (text, query) => {
  if (!query) return text;
  const parts = text.split(new RegExp(`(${query})`, "gi"));
  return parts.map((part, i) =>
    part.toLowerCase() === query.toLowerCase() ? (
      <mark key={i} className="bg-yellow-200 text-blue-900 font-bold">
        {part}
      </mark>
    ) : (
      part
    )
  );
};

const AccordionItem = ({ question, answer, index, isOpen, toggle, search }) => (
  <div
    className={`rounded-xl transition-all duration-300 ease-in-out ${
      isOpen ? "bg-blue-50 border-blue-400 shadow-md" : "bg-white"
    } border border-blue-100 shadow-md hover:shadow-md`}
    data-aos-delay={index * 80}
  >
    <button
      onClick={toggle}
      className="w-full flex justify-between items-center py-5 px-4 text-right group focus:outline-none"
    >
      <div className="flex-1 text-blue-900 font-semibold text-base md:text-lg group-hover:text-blue-700 transition">
        {highlight(question, search)}
        <div
          className={`h-1 mt-2 w-0 bg-gradient-to-r from-blue-500 to-blue-300 transition-all duration-300 ${
            isOpen ? "w-16" : "w-0"
          }`}
        ></div>
      </div>
      <div
        className={`text-xl transform transition-transform duration-300 ${
          isOpen
            ? "rotate-180 text-blue-500 scale-125"
            : "rotate-0 text-blue-900"
        }`}
      >
        <FiChevronDown />
      </div>
    </button>

    {isOpen && (
      <div className="px-4 pb-5">
        <p className="text-sm text-gray-700 leading-7">{answer}</p>
      </div>
    )}
  </div>
);

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    AOS.init({ once: true });
  }, []);

  const toggleIndex = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const filteredFaqs = faqs.filter((faq) =>
    faq.question.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Header />
      <main className="bg-blue-50 min-h-screen">
        <PageBanner
          title="سوالات متداول"
          description="پاسخ به برخی از سوالات در خصوص طرح تعویض"
          backgroundImage={FAQPage}
        />

        <div
          className="relative bg-blue-50 py-5 px-6 rounded-xl max-w-7xl mx-auto mt-5"
          data-aos="fade-up"
        >
          <Container>
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-10 text-blue-900 py-12 px-4 sm:px-8 lg:px-20">
              {/* ستون اصلی سوالات */}
              <div className="lg:col-span-2 space-y-12">
                {/* تیتر */}
                <div className="">
                  <div className="relative flex items-center my-5 mt-[-50px]">
                    <h3 className="relative bg-white text-lg lg:text-2xl px-8 py-4 shadow-md font-bold text-blue-900 text-right rounded-lg">
                      پاسخ به سوالات متداول
                    </h3>
                    <div className="absolute h-16 right-0 w-2 bg-gradient-to-b from-secondary to-secondary rounded-r-2xl"></div>
                  </div>
                </div>

                {/* فیلد جستجو */}
                <div className="relative mb-4">
                  <input
                    type="text"
                    placeholder="عبارتی برای جستجو وارد کنید..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pr-12 pl-4 py-3 rounded-lg border border-blue-200 focus:ring-2 focus:ring-secondary focus:outline-none shadow-md placeholder-gray-400 text-sm transition"
                  />
                  <FiSearch className="absolute right-4 top-3.5 text-blue-500 text-xl" />
                </div>

                {/* نتیجه جستجو */}
                {searchTerm && (
                  <p className="text-sm text-blue-600 text-center">
                    {filteredFaqs.length} سوال یافت شد
                  </p>
                )}

                {/* لیست سوالات */}
                <div className="rounded-lg border-blue-100 overflow-hidden">
                  {filteredFaqs.length > 0 ? (
                    filteredFaqs.map((faq, i) => (
                      <AccordionItem
                        key={i}
                        question={faq.question}
                        answer={faq.answer}
                        index={i}
                        isOpen={openIndex === i}
                        toggle={() => toggleIndex(i)}
                      />
                    ))
                  ) : (
                    <div className="p-6 text-center text-gray-400">
                      هیچ سوالی مطابق جستجوی شما یافت نشد.
                    </div>
                  )}
                </div>
              </div>

              {/* ستون تصویر */}
              <div className="hidden lg:block">
                <div className="sticky top-20">
                  <div className="shadow-md rounded-xl p-6 w-full max-w-xs mx-auto bg-white">
                    <img
                      src={faqsec}
                      alt="سوالات متداول"
                      className="w-full h-auto object-contain rounded-md"
                    />
                    <p className="mt-4 text-sm text-center text-gray-500">
                      اگر سوالی دارید، شاید جوابش اینجا باشه!
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </Container>
        </div>
      </main>

      <Footer />
      <BackToTopButton />
      <GlobalFloatingActions />
    </>
  );
};

export default FaqSection;
