import React from "react";
import { FaTimes } from "react-icons/fa";

const RulesModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center px-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-2xl w-full max-w-4xl h-[90vh] overflow-hidden relative text-right"
        onClick={(e) => e.stopPropagation()}
      >
        {/* دکمه بستن */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 text-blue-800 hover:text-red-600 text-xl"
        >
          <FaTimes />
        </button>

        {/* محتوای قوانین */}
        <div className="p-6 lg:p-10 overflow-y-auto h-full text-sm leading-relaxed text-gray-800 space-y-6">
          <h2 className="text-xl font-bold text-blue-800 text-center mb-4">
            📜 راهنمای رسمی و قوانین همکاری با نصاب‌های طرح ایکول
          </h2>

          <section>
            <h2 className="text-blue-900 font-bold text-lg border-b pb-1">۱. مقدمه</h2>
            <p>
              این سند شامل ضوابط و مقررات همکاری نصاب‌های مجاز با برند ایکول در اجرای طرح تعویض موتور کولرهای آبی است. پذیرش همکاری به معنای پذیرش کامل این قوانین و تعهد به اجرای دقیق آن‌هاست.
            </p>
          </section>

          <section>
            <h2 className="text-blue-900 font-bold text-lg border-b pb-1">۲. ثبت‌نام و احراز هویت</h2>
            <ul className="list-disc pr-5 space-y-1">
              <li>تمامی نصابان موظف‌اند هنگام ثبت‌نام در پنل ایکول، مشخصات کامل خود شامل اطلاعات شناسنامه‌ای، نشانی، شماره تماس، تصویر کارت ملی و مدارک شغلی را به‌درستی و به‌صورت کامل وارد کنند.</li>
              <li>هرگونه نقص یا عدم تطابق اطلاعات ممکن است منجر به تعلیق یا عدم تایید همکاری شود.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-blue-900 font-bold text-lg border-b pb-1">۳. معرفی طرح</h2>
            <p>
              طرح تعویض ایکول با هدف ارتقاء عملکرد کولرهای آبی از طریق جایگزینی موتورهای القایی قدیمی با موتورهای کم‌مصرف BLDC اجرا می‌شود. تمامی فرآیند ثبت سفارش و خرید توسط مشتریان به‌صورت آنلاین انجام شده و پس از آن، از طریق پنل، سفارش نصب در اختیار نصاب‌های مجاز قرار می‌گیرد.
            </p>
          </section>

          <section>
            <h2 className="text-blue-900 font-bold text-lg border-b pb-1">۴. وظایف نصاب</h2>
            <ul className="list-disc pr-5 space-y-1">
              <li>استفاده از گوشی هوشمند با سیستم‌عامل بروز و اینترنت فعال برای انجام نصب الزامی است.</li>
              <li>حضور در محل مشتری طبق برنامه زمان‌بندی‌شده که توسط سامانه اعلام می‌شود.</li>
              <li>ارائه کارت شناسایی معتبر و معرفی رسمی از شرکت ارج.</li>
              <li>بررسی وضعیت فنی کولر پیش از نصب و گزارش هر مشکل از طریق پنل یا تماس با پشتیبانی.</li>
              <li>در صورت خطرآفرین بودن محل نصب، از انجام نصب خودداری و موضوع گزارش شود.</li>
              <li>نصاب باید تمامی ابزارهای موردنیاز نصب را شخصاً و کامل همراه داشته باشد.</li>
              <li>نصب مطابق دستورالعمل فنی BLDC انجام شود.</li>
              <li>واگذاری نصب به شخص ثالث حتی با هماهنگی شفاهی ممنوع است.</li>
              <li>آموزش استفاده از موتور یا ریموت به مشتری در صورت نیاز الزامی است.</li>
              <li>ارسال کد پایان کار و دریافت تأیید مشتری.</li>
              <li>تغییر برنامه نصب تنها در فورس‌ماژور طبق قرارداد قابل انجام است.</li>
              <li>در شرایط خاص ممکن است حجم کاری یا برنامه نصاب تغییر یابد.</li>
              <li>عدم فعالیت در روز خاص باید حداقل ۴۸ ساعت قبل اعلام شود.</li>
              <li>عدم اعلام به‌موقع موجب حذف سفارش یا تعلیق همکاری می‌شود.</li>
              <li>در پروژه‌های بزرگ‌تر، تعامل حرفه‌ای و پاسخ‌گویی به مسئول پروژه الزامی است.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-blue-900 font-bold text-lg border-b pb-1">۵. هزینه‌ها و پرداخت‌ها</h2>
            <ul className="list-disc pr-5 space-y-1">
              <li>هزینه نصب استاندارد توسط ایکول پرداخت می‌شود؛ مشتری پرداختی ندارد.</li>
              <li>خدمات جانبی باید طبق نرخ اعلام‌شده انجام گیرد.</li>
              <li>ارائه فاکتور رسمی بابت خدمات جانبی الزامی است.</li>
              <li>مشتری آزاد در انتخاب روش پرداخت (نقدی یا کارت به کارت) است.</li>
              <li>هزینه مراجعه مجدد فقط با هماهنگی رسمی با ایکول قابل دریافت است.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-blue-900 font-bold text-lg border-b pb-1">۶. رعایت استانداردها و اخلاق حرفه‌ای</h2>
            <p>نصاب موظف است در ظاهر، پوشش، رفتار و گفتار خود، شأن شرکت ارج را حفظ کند.</p>
            <p>تخلفات منجر به قطع همکاری، تعلیق پنل، پیگیری قانونی و ثبت سابقه منفی می‌شوند، از جمله:</p>
            <ul className="list-disc pr-5 space-y-1">
              <li>انجام خدمات خارج از سفارش</li>
              <li>ثبت اطلاعات نادرست</li>
              <li>دریافت وجه خارج از چارچوب اعلام‌شده</li>
              <li>اجبار به نوع خاصی از پرداخت</li>
              <li>رفتار نامناسب با مشتری</li>
              <li>حضور بدون هماهنگی</li>
              <li>تأخیر غیرموجه</li>
            </ul>
            <p>اطلاعات مشتری محرمانه بوده و استفاده تبلیغاتی، شخصی یا انتقال نرم‌افزار ممنوع و پیگرد قانونی دارد.</p>
          </section>

          <section>
            <h2 className="text-blue-900 font-bold text-lg border-b pb-1">۷. ارتباط با پشتیبانی</h2>
            <ul className="list-disc pr-5">
              <li>در صورت بروز مشکل فنی، اختلاف یا ابهام، نصاب باید از طریق پنل یا تماس با پشتیبانی در ارتباط باشد.</li>
              <li>شماره تماس مرکز پشتیبانی نصابان: 00000000000</li>
            </ul>
          </section>

          <section>
            <h2 className="text-blue-900 font-bold text-lg border-b pb-1">۸. پایان کار و ثبت اطلاعات</h2>
            <ul className="list-disc pr-5 space-y-1">
              <li>پس از نصب، ثبت کد پایان کار در پنل و دریافت تأییدیه مشتری الزامی است.</li>
              <li>تا زمان ثبت و تأیید پایان کار، تسویه حساب انجام نخواهد شد.</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default RulesModal;
