import React, { useState } from "react";
import {
  FaRegFileAlt,
  FaUser,
  FaShoppingCart,
  FaTruck,
  FaCogs,
  FaShieldAlt,
  FaUndo,
  FaUserCheck,
  FaLock,
  FaCopyright,
  FaSyncAlt,
  FaPhoneAlt,
  FaBuilding,
  FaChevronDown,
  FaChevronUp,
  FaCheckCircle,
  FaInfoCircle,
  FaClock,
  FaExclamationTriangle,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { RiUserSettingsFill } from "react-icons/ri";


const Terms = () => {
  const [expandedSection, setExpandedSection] = useState(null);
  const [readConfirmed, setReadConfirmed] = useState(false);
  const navigate = useNavigate();

  // این تابع برای هدایت به صفحه قوانین و مقررات استفاده می‌شود
  const handleRulesClick = () => {
    navigate("/repair");
  }

  const toggleSection = (sectionId) => {
    setExpandedSection(expandedSection === sectionId ? null : sectionId);
  };

  const sections = [
    {
      id: 1,
      icon: FaRegFileAlt,
      title: "مقدمه",
      content: (
        <div className="space-y-6">
          <div className="prose prose-blue max-w-none">
            <p className="text-blue-700 leading-relaxed text-lg">
              به وب‌سایت رسمی <strong className="text-blue-900">ایـکول</strong> خوش آمدید. استفاده از این وب‌سایت، جهت ثبت سفارش
              محصول یا دریافت خدمات نصب، به‌منزله پذیرش کامل شرایط مندرج در این توافق
              نامه از سوی کاربر است.
            </p>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start space-x-3 space-x-reverse">
              <FaInfoCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <p className="text-blue-800 text-sm leading-relaxed">
                این مقررات با هدف حفظ شفافیت، صیانت از حقوق کاربران، و ارتقاء تجربه خرید تدوین شده ‌است.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 2,
      icon: FaUser,
      title: "تعاریف",
      content: (
        <div className="grid gap-4">
          {[
            { term: "کاربر یا مشتری", def: "شخصی حقیقی یا حقوقی که از خدمات ایکول استفاده می‌کند." },
            { term: "ایـکول", def: "برند ثبت‌شده سامانه فروش، ارسال و نصب موتورهای کم‌مصرف کولر آبی." },
            { term: "نصّاب مجاز", def: "فرد آموزش‌دیده و موردتایید شرکت ارج، معرفی‌شده توسط ایکول، جهت انجام فرآیند نصب." },
            { term: "پیک", def: "نیروی رسمی یا پیمانکار مورد اعتماد ایکول که مسئول تحویل سفارش به مشتری است." }
          ].map((item, index) => (
            <div key={index} className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-semibold text-blue-900 mb-2">{item.term}:</h4>
              <p className="text-blue-600 text-sm leading-relaxed">{item.def}</p>
            </div>
          ))}
        </div>
      )
    },
    {
      id: 3,
      icon: FaShoppingCart,
      title: "نحوه ثبت سفارش",
      content: (
        <div className="space-y-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h4 className="font-semibold text-blue-900 mb-4 flex items-center">
              <FaCheckCircle className="w-5 h-5 text-green-600 ml-2" />
              مراحل ثبت سفارش
            </h4>
            <div className="space-y-3">
              {[
                "مراجعه به وب‌سایت رسمی ایکول",
                "وارد کردن اطلاعات موردنیاز",
                "ثبت سفارش",
                "دریافت تأییدیه از طریق پیامک یا ایمیل"
              ].map((step, index) => (
                <div key={index} className="flex items-center">
                  <div className="w-8 h-8 bg-blue-900 text-white rounded-full flex items-center justify-center text-sm font-medium ml-3 flex-shrink-0">
                    {index + 1}
                  </div>
                  <p className="text-blue-700">{step}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <div className="flex items-start space-x-3 space-x-reverse">
              <FaExclamationTriangle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
              <p className="text-amber-800 text-sm">
                درج صحیح اطلاعات شخصی، آدرس، شماره تماس، و مشخصات کولر ضروری است.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 4,
      icon: FaTruck,
      title: "ارسال و تحویل کالا",
      content: (
        <div className="space-y-6">
          <p className="text-blue-700 leading-relaxed">
            محصولات پس از تأیید نهایی توسط پیک به آدرس ثبت‌شده مشتری ارسال می‌شود.
            زمان تحویل سفارش، بسته به موقعیت مکانی، هنگام ثبت سفارش به کاربر اعلام می‌شود.
          </p>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h4 className="font-semibold text-blue-900 mb-4">هزینه ارسال</h4>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h5 className="font-medium text-green-800 mb-2">رایگان</h5>
                <p className="text-sm text-green-700">هزینه ارسال به ‌صورت پیش‌فرض برعهده ایکول است</p>
              </div>
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <h5 className="font-medium text-red-800 mb-2">هزینه جداگانه</h5>
                <ul className="text-sm text-red-700 space-y-1">
                  <li>• عدم حضور مشتری در زمان هماهنگ‌شده</li>
                  <li>• ثبت آدرس یا اطلاعات اشتباه</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 5,
      icon: FaCogs,
      title: "نصب و خدمات در محل",
      content: (
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h4 className="font-semibold text-blue-900 mb-4">نصب استاندارد</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center">
                  <FaCheckCircle className="w-4 h-4 text-green-600 ml-2 flex-shrink-0" />
                  <span className="text-blue-700">نصب توسط نصاب‌های مجاز ایکول</span>
                </li>
                <li className="flex items-center">
                  <FaCheckCircle className="w-4 h-4 text-green-600 ml-2 flex-shrink-0" />
                  <span className="text-blue-700">هزینه نصب کاملاً رایگان</span>
                </li>
                <li className="flex items-center">
                  <FaCheckCircle className="w-4 h-4 text-green-600 ml-2 flex-shrink-0" />
                  <span className="text-blue-700">اطلاع‌رسانی قبل از مراجعه</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h4 className="font-semibold text-blue-900 mb-4">خدمات جانبی</h4>
              <ul className="space-y-2 text-sm text-blue-700">
                <li>• سرویس کامل کولر</li>
                <li>• تعویض پوشال</li>
                <li>• رسوب‌زدایی</li>
                <li>• شست‌وشو</li>
              </ul>
              <p className="text-xs text-blue-500 mt-3">
                نرخ خدمات در وب‌سایت درج شده است
              </p>
            </div>
          </div>
          
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <h5 className="font-medium text-red-800 mb-2">موقعیت‌های خاص</h5>
            <p className="text-red-700 text-sm">
              در صورت قرار داشتن کولر در موقعیت غیرایمن، لطفاً در قسمت "توضیحات سفارش" ثبت نمایید.
              هزینه مربوطه به‌صورت شفاف اعلام خواهد شد.
            </p>
          </div>
        </div>
      )
    },
    {
      id: 6,
      icon: FaShieldAlt,
      title: "گارانتی و خدمات پس از فروش",
      content: (
        <div className="space-y-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <div className="grid md:grid-cols-2 gap-6 text-center">
              <div>
                <div className="w-16 h-16 bg-blue-900 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-3">
                  2
                </div>
                <h4 className="font-semibold text-blue-900">سال گارانتی</h4>
              </div>
              <div>
                <div className="w-16 h-16 bg-blue-700 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-3">
                  10
                </div>
                <h4 className="font-semibold text-blue-900">سال خدمات پس از فروش</h4>
              </div>
            </div>
          </div>
          
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <h5 className="font-medium text-red-800 mb-3">موارد تحت پوشش گارانتی نیست:</h5>
            <ul className="text-sm text-red-700 space-y-1">
              <li>• نصب توسط افراد غیرمجاز</li>
              <li>• آسیب فیزیکی</li>
              <li>• نگهداری نادرست</li>
            </ul>
          </div>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start space-x-3 space-x-reverse">
              <FaInfoCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <p className="text-blue-800 text-sm">
                ارائه کارت گارانتی محصول برای دریافت خدمات الزامی است.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 7,
      icon: FaUndo,
      title: "شرایط لغو، مرجوعی و بازگشت وجه",
      content: (
        <div className="space-y-4">
          {[
            { status: "قبل از ارسال", desc: "لغو سفارش بدون کسر هزینه امکان‌پذیر است", color: "green" },
            { status: "بعد از ارسال/نصب", desc: "بازگشت وجه تنها در موارد خاص و با بررسی کارشناسی", color: "yellow" },
            { status: "هزینه‌های انجام‌شده", desc: "هزینه حمل و نصب غیرقابل استرداد است", color: "red" },
            { status: "لغو پس از ارسال", desc: "مستلزم پرداخت هزینه ارسال یا عودت بسته", color: "orange" }
          ].map((item, index) => (
            <div key={index} className={`${
              item.color === 'green' ? 'bg-green-50 border-green-200' :
              item.color === 'yellow' ? 'bg-yellow-50 border-yellow-200' :
              item.color === 'red' ? 'bg-red-50 border-red-200' :
              'bg-orange-50 border-orange-200'
            } border rounded-lg p-4`}>
              <h5 className={`font-medium mb-2 ${
                item.color === 'green' ? 'text-green-800' :
                item.color === 'yellow' ? 'text-yellow-800' :
                item.color === 'red' ? 'text-red-800' :
                'text-orange-800'
              }`}>{item.status}</h5>
              <p className={`text-sm ${
                item.color === 'green' ? 'text-green-700' :
                item.color === 'yellow' ? 'text-yellow-700' :
                item.color === 'red' ? 'text-red-700' :
                'text-orange-700'
              }`}>{item.desc}</p>
            </div>
          ))}
        </div>
      )
    },
    {
      id: 8,
      icon: FaUserCheck,
      title: "مسئولیت مشتریان",
      content: (
        <div className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            {[
              "وارد کردن اطلاعات دقیق و واقعی",
              "ارائه شماره همراه در دسترس",
              "پاسخگویی به تماس‌های هماهنگی",
              "استفاده از نصاب‌های مجاز"
            ].map((item, index) => (
              <div key={index} className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-blue-700 text-sm flex items-center">
                  <FaCheckCircle className="w-4 h-4 text-green-600 ml-2 flex-shrink-0" />
                  {item}
                </p>
              </div>
            ))}
          </div>
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-800 text-sm">
              <strong>تذکر مهم:</strong> نصب توسط اشخاص فاقد صلاحیت موجب ابطال گارانتی می‌شود.
            </p>
          </div>
        </div>
      )
    },
    {
      id: 9,
      icon: FaLock,
      title: "امنیت اطلاعات و حریم خصوصی",
      content: (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <FaLock className="text-3xl text-blue-700 mb-3" />
              <h4 className="font-semibold text-blue-900 mb-2">محرمانگی اطلاعات</h4>
              <p className="text-sm text-blue-700">
                اطلاعات کاربران نزد ایکول محرمانه بوده و صرفاً برای ارائه خدمات استفاده می‌شود.
              </p>
            </div>
            <div>
              <FaShieldAlt className="text-3xl text-blue-700 mb-3" />
              <h4 className="font-semibold text-blue-900 mb-2">امنیت مالی</h4>
              <p className="text-sm text-blue-700">
                اطلاعات مالی تنها از طریق درگاه بانکی رسمی پردازش شده و ذخیره نمی‌شود.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 10,
      icon: FaCopyright,
      title: "حقوق مالکیت معنوی",
      content: (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <div className="text-center">
            <FaCopyright className="text-4xl text-blue-700 mx-auto mb-4" />
            <h4 className="font-semibold text-blue-900 mb-4">حقوق محفوظ</h4>
            <p className="text-blue-700 leading-relaxed">
              کلیه محتویات، طراحی‌ها، تصاویر، متون و عناصر گرافیکی این وب‌سایت تحت
              مالکیت برند ایکول و شرکت نوآور تدبیر است. هرگونه کپی‌برداری یا استفاده
              تجاری بدون مجوز رسمی ممنوع است.
            </p>
          </div>
        </div>
      )
    },
    {
      id: 11,
      icon: FaSyncAlt,
      title: "اصلاح و به‌روزرسانی شرایط",
      content: (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <div className="text-center">
            <FaSyncAlt className="text-3xl text-blue-700 mx-auto mb-4" />
            <h4 className="font-semibold text-blue-900 mb-4">به‌روزرسانی مستمر</h4>
            <p className="text-blue-700 leading-relaxed">
              شرکت نوآور تدبیر این حق را دارد که در هر زمان، محتوای این سند را
              به‌روزرسانی نماید. نسخه جدید در همین صفحه منتشر شده و از زمان انتشار
              لازم‌الاجرا خواهد بود.
            </p>
          </div>
        </div>
      )
    },
    {
      id: 12,
      icon: FaPhoneAlt,
      title: "تماس با ما",
      content: (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <div className="text-center">
            <FaPhoneAlt className="text-3xl text-blue-700 mx-auto mb-4" />
            <h4 className="font-semibold text-blue-900 mb-4">پشتیبانی ۲۴ ساعته</h4>
            <p className="text-blue-700 leading-relaxed mb-4">
              در صورت نیاز به پشتیبانی یا طرح سوال، لطفا از طریق صفحه «تماس با ما» یا
              اطلاعات تماس مندرج در سایت با کارشناسان ایکول در ارتباط باشید.
            </p>
            <div className="bg-white border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-600">
                آماده پاسخگویی به سوالات شما هستیم
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 13,
      icon: FaBuilding,
      title: "شرایط ویژه مشتریان حقوقی و سازمانی",
      content: (
        <div className="space-y-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h4 className="font-semibold text-blue-900 mb-4">خدمات ویژه سازمانی</h4>
            <div className="grid md:grid-cols-2 gap-4">
              <ul className="space-y-2 text-sm text-blue-700">
                <li className="flex items-center">
                  <FaCheckCircle className="w-4 h-4 text-green-600 ml-2 flex-shrink-0" />
                  صدور پیش‌فاکتور
                </li>
                <li className="flex items-center">
                  <FaCheckCircle className="w-4 h-4 text-green-600 ml-2 flex-shrink-0" />
                  عقد قرارداد رسمی
                </li>
                <li className="flex items-center">
                  <FaCheckCircle className="w-4 h-4 text-green-600 ml-2 flex-shrink-0" />
                  شرایط ویژه پرداخت
                </li>
              </ul>
              <ul className="space-y-2 text-sm text-blue-700">
                <li className="flex items-center">
                  <FaCheckCircle className="w-4 h-4 text-green-600 ml-2 flex-shrink-0" />
                  برگه گارانتی رسمی
                </li>
                <li className="flex items-center">
                  <FaCheckCircle className="w-4 h-4 text-green-600 ml-2 flex-shrink-0" />
                  فاکتور سازمانی
                </li>
                <li className="flex items-center">
                  <FaCheckCircle className="w-4 h-4 text-green-600 ml-2 flex-shrink-0" />
                  گزارش نصب تفکیکی
                </li>
              </ul>
            </div>
          </div>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h5 className="font-medium text-blue-800 mb-2">مدارک مورد نیاز:</h5>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• اسناد حقوقی شرکت</li>
              <li>• معرفی نماینده رسمی</li>
              <li>• اطلاعات ثبتی سازمان</li>
            </ul>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-blue-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white border-2 border-blue-200 rounded-2xl mb-6 shadow-sm">
            <FaRegFileAlt className="text-2xl text-blue-700" />
          </div>
          <h1 className="text-3xl font-bold text-blue-900 mb-4">
            مقررات و شرایط استفاده از خدمات ایکول
          </h1>
          <p className="text-blue-600 max-w-2xl mx-auto leading-relaxed">
            لطفاً این شرایط را با دقت مطالعه کنید. استفاده از خدمات ما به منزله پذیرش کامل این مقررات است.
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8 bg-white border border-blue-200 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-blue-900">پیشرفت مطالعه</h3>
            <span className="text-sm text-blue-500 flex items-center">
              <FaClock className="w-4 h-4 ml-1" />
              {expandedSection ? `بخش ${expandedSection}` : 'شروع نکرده‌اید'}
            </span>
          </div>
          <div className="w-full bg-blue-100 rounded-full h-2">
            <div 
              className="bg-blue-900 h-2 rounded-full transition-all duration-500 ease-out"
              style={{ width: expandedSection ? `${(expandedSection / sections.length) * 100}%` : '0%' }}
            />
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-4 mb-8">
          {sections.map((section) => {
            const IconComponent = section.icon;
            const isExpanded = expandedSection === section.id;
            
            return (
              <div key={section.id} className="bg-white border border-blue-200 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden">
                <div
                  className={`p-6 cursor-pointer transition-all duration-200 ${
                    isExpanded ? 'bg-blue-900 text-white' : 'hover:bg-blue-50'
                  }`}
                  onClick={() => toggleSection(section.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 space-x-reverse">
                      <div className={`p-3 rounded-lg transition-colors duration-200 ${
                        isExpanded ? 'bg-white/10' : 'bg-blue-100'
                      }`}>
                        <IconComponent className={`text-xl ${
                          isExpanded ? 'text-white' : 'text-blue-600'
                        }`} />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold mb-1">
                          {section.id}. {section.title}
                        </h3>
                        <p className={`text-sm ${
                          isExpanded ? 'text-white/70' : 'text-blue-500'
                        }`}>
                          برای مشاهده جزئیات کلیک کنید
                        </p>
                      </div>
                    </div>
                    <div className={`transform transition-transform duration-200 ${
                      isExpanded ? 'rotate-180' : ''
                    }`}>
                      {isExpanded ? (
                        <FaChevronUp className="text-xl" />
                      ) : (
                        <FaChevronDown className="text-xl text-blue-400" />
                      )}
                    </div>
                  </div>
                </div>
                
                {isExpanded && (
                  <div className="p-6 border-t border-blue-100 animate-in slide-in-from-top-2 duration-300">
                    {section.content}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Confirmation Section */}
        <div className="bg-white border border-blue-200 rounded-xl shadow-sm p-8 text-center">
          <div className="mb-6">
            <FaCheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h3 className="text-2xl font-semibold text-blue-900 mb-4">تأیید مطالعه و پذیرش شرایط</h3>
            <p className="text-blue-600">
              با علامت زدن گزینه زیر، تأیید می‌کنید که این شرایط را مطالعه کرده و می‌پذیرید.
            </p>
          </div>
          
          <div className="flex items-center justify-center mb-6">
            <label className="flex items-center cursor-pointer group">
              <input
                type="checkbox"
                checked={readConfirmed}
                onChange={(e) => setReadConfirmed(e.target.checked)}
                className="w-5 h-5 text-blue-900 rounded border-2 border-blue-300 focus:ring-2 focus:ring-blue-900 focus:border-blue-900 ml-3"
              />
              <span className="text-lg font-medium text-blue-700 group-hover:text-blue-900 transition-colors">
                شرایط و قوانین را مطالعه کردم و می‌پذیرم
              </span>
            </label>
          </div>
          
          <button
            className={`px-8 py-4 rounded-xl font-medium text-lg transition-all duration-200 ${
              readConfirmed
                ? 'bg-blue-900 text-white hover:bg-blue-800 shadow-lg hover:shadow-xl transform hover:scale-[1.02]'
                : 'bg-blue-200 text-blue-500 cursor-not-allowed'
            }`}
            onClick={readConfirmed ? handleRulesClick : null}
            disabled={!readConfirmed}
          >
            {readConfirmed ? 'ادامه خرید' : 'لطفاً ابتدا شرایط را بپذیرید'}
          </button>
        </div>

        {/* Footer */}
        <div className="mt-12">
          <div className="bg-white border border-blue-200 rounded-xl p-8 text-center">
            <div className="flex items-center justify-center mb-6">
              <div className="w-12 h-12 bg-blue-900 rounded-full flex items-center justify-center ml-3">
                <FaShieldAlt className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-xl font-semibold text-blue-900">ایکول - اعتماد شما، مسئولیت ما</h4>
            </div>
            <p className="text-blue-600 leading-relaxed mb-8 max-w-2xl mx-auto">
              تیم ایکول متعهد به ارائه بهترین خدمات و حفظ حقوق مشتریان است. 
              در صورت هرگونه سوال یا ابهام، با کارشناسان ما در تماس باشید.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-3 mx-auto">
                  <FaShieldAlt className="w-8 h-8 text-blue-700" />
                </div>
                <p className="font-medium text-blue-900 mb-1">گارانتی معتبر</p>
                <p className="text-sm text-blue-500">2 سال گارانتی رسمی</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-3 mx-auto">
                  <RiUserSettingsFill className="w-8 h-8 text-blue-700" />
                </div>
                <p className="font-medium text-blue-900 mb-1">نصب تخصصی</p>
                <p className="text-sm text-blue-500">توسط نصاب‌های مجاز</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-3 mx-auto">
                  <FaPhoneAlt className="w-8 h-8 text-blue-700" />
                </div>
                <p className="font-medium text-blue-900 mb-1">پشتیبانی </p>
                <p className="text-sm text-blue-500">پشتیبانی در تمام مراحل خرید تا پایان نصب</p>
              </div>
            </div>
          </div>
          
          <div className="mt-6 text-center text-sm text-blue-500 border-t border-blue-200 pt-6">
            <p>
              آخرین به‌روزرسانی: {new Date().toLocaleDateString('fa-IR')} | 
              نسخه ۱.۲ | 
              © ۱۴۰4 ایکول - تمامی حقوق محفوظ است
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Terms;