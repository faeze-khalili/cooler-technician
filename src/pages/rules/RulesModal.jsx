// components/RulesModal.jsx
import React from "react";

const RulesModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-2xl mx-4 rounded-lg shadow-xl overflow-y-auto max-h-[80vh] p-6 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="absolute left-3 top-3 text-gray-500 hover:text-red-600 text-xl font-bold"
          onClick={onClose}
        >
          ×
        </button>
        <h2 className="text-xl font-bold text-center mb-4">قوانین و مقررات</h2>
        <div className="max-w-4xl mx-auto p-6 bg-white text-gray-800 text-right text-sm leading-7">
          <h1 className="text-3xl font-bold mb-6 text-center">
            قوانین و مقررات استفاده از خدمات
          </h1>

          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-2">۱. پذیرش شرایط</h2>
            <p>
              ثبت‌نام، ورود یا استفاده از خدمات این پلتفرم به منزله پذیرش کامل و
              بدون قید و شرط تمامی مفاد این قوانین می‌باشد. عدم مطالعه این
              قوانین مسئولیت کاربر را از بین نمی‌برد.
            </p>
          </section>

          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-2">۲. ثبت اطلاعات صحیح</h2>
            <p>
              کاربر متعهد است تمامی اطلاعات واردشده در زمان ثبت‌نام و سفارش را
              به‌صورت صحیح و کامل وارد نماید. در صورت ثبت اطلاعات نادرست، تمامی
              مسئولیت‌ها، هزینه‌ها و تأخیرها بر عهده کاربر خواهد بود.
            </p>
          </section>

          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-2">
              ۳. فرآیند سفارش و لغو
            </h2>
            <p>
              پس از ثبت سفارش، امکان لغو آن تنها تا ۱۵ دقیقه از ثبت اولیه وجود
              دارد. در صورت لغو پس از این زمان، هزینه‌ای به عنوان جریمه از کاربر
              کسر خواهد شد. لغو مکرر سفارش منجر به محدودیت یا مسدودسازی حساب
              کاربری می‌شود.
            </p>
          </section>

          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-2">
              ۴. ارسال و تحویل کالا
            </h2>
            <p>
              ارسال کالا در بازه‌های زمانی مشخص انجام می‌شود. در صورتی که کاربر
              در محل حضور نداشته باشد یا پاسخ‌گو نباشد، هزینه ارسال مجدد به عهده
              وی خواهد بود.
            </p>
          </section>

          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-2">۵. شرایط نصب و ایمنی</h2>
            <p>
              نصب محصولات صرفاً توسط نصاب‌های مجاز صورت می‌گیرد. هرگونه نصب توسط
              افراد متفرقه باعث لغو گارانتی می‌شود. کاربر موظف است فضای نصب را
              از نظر ایمنی (برق، گاز، آب) آماده نماید.
            </p>
          </section>

          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-2">۶. پرداخت و ضمانت</h2>
            <p>
              پرداخت هزینه‌ها قبل از شروع فرآیند نصب الزامی است. در صورت پرداخت
              ناقص، خدمات ارائه نخواهد شد. کلیه خدمات شامل ضمانت مشخص‌شده در
              فاکتور می‌باشند.
            </p>
          </section>

          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-2">۷. سوءاستفاده و تخلف</h2>
            <p>
              هرگونه سوءاستفاده، ارائه اطلاعات جعلی، بدرفتاری با پرسنل یا نقض
              شرایط استفاده ممکن است منجر به تعلیق یا حذف دائمی حساب کاربری و
              پیگرد قانونی شود.
            </p>
          </section>

          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-2">۸. حریم خصوصی</h2>
            <p>
              اطلاعات شخصی کاربران نزد ما محفوظ است و فقط در چارچوب خدمات
              ارائه‌شده مورد استفاده قرار می‌گیرد. با این حال، کاربر موظف است از
              اطلاعات حساب خود محافظت نماید.
            </p>
          </section>

          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-2">۹. تغییر قوانین</h2>
            <p>
              این پلتفرم حق دارد در هر زمان و بدون اطلاع قبلی، قوانین را تغییر
              دهد. نسخه به‌روز همیشه در همین صفحه در دسترس خواهد بود و استفاده
              مداوم به منزله پذیرش تغییرات می‌باشد.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default RulesModal;
