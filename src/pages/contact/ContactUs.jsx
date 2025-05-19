import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import {
  FiUser,
  FiPhone,
  FiMail,
  FiMessageCircle,
  FiSend,
} from "react-icons/fi";
import { MdSubject, MdAccessTime, MdLocationOn } from "react-icons/md";
import { BsTelephone } from "react-icons/bs";
import { AiOutlineMail } from "react-icons/ai";
import { BiSupport } from "react-icons/bi";
import { toast } from "react-toastify";
import contactImage from "../../assets/img/contact1.png";
import call from "../../assets/img/contactphone.png";
import date from "../../assets/img/contactdate.png";
import location from "../../assets/img/contactlocation.png";
import Header from "../../components/navbar/Navbar";
import Footer from "../../components/footer/Footer";
import Container from "../../components/container/Container.jsx";
import PageBanner from "../../components/banner/PageBanner.jsx";




const validationSchema = Yup.object({
  name: Yup.string().required("نام و نام خانوادگی الزامی است"),
  phone: Yup.string()
    .matches(/^09\d{9}$/, "شماره موبایل معتبر نیست")
    .required("شماره موبایل الزامی است"),
  email: Yup.string().email("ایمیل معتبر نیست").nullable(),
  subject: Yup.string().required("لطفاً یک موضوع انتخاب کنید"),
  message: Yup.string()
    .min(10, "پیام باید حداقل 10 کاراکتر باشد")
    .required("متن پیام الزامی است"),
});

const ContactUs = () => {
  const handleSubmit = (values, { resetForm }) => {
    try {
      console.log("✅ داده‌ها:", values);
      toast.success("پیام شما با موفقیت ارسال شد!");
      resetForm();
    } catch (error) {
      toast.error("ارسال پیام با خطا مواجه شد");
    }
  };
  return (
    <>
      <Header />
      <div className="bg-blue-50 min-h-screen flex flex-col">
        {/* ✅ بنر صفحه */}
        <PageBanner
          title="تماس با ما"
        //   description="پروژه‌ای برای کاهش هزینه‌ها و افزایش راندمان"
        />

        <Container>
    <section className="text-blue-900 py-12 px-4 sm:px-8 lg:px-20">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* تیتر اصلی */}
        <div className="text-center">
          <p className="text-gray-600 text-base sm:text-sm mb-2 text-right">
            در صورت نیاز به مشاوره، دریافت اطلاعات بیشتر، یا پیگیری درخواست‌های
            ثبت‌شده، از طریق راه‌های زیر با ما در ارتباط باشید.
          </p>
          <p className="text-[#00a491] font-semibold mt-2 text-right">
            تیم پشتیبانی ایکول آماده پاسخ‌گویی به پرسش‌های شماست.
          </p>
        </div>

        {/* اطلاعات تماس، ساعات کاری، آدرس */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm sm:text-base">
          <div className="bg-blue-50 p-6 rounded-xl shadow-md text-right space-y-2">
          <img src={call} alt="تماس" className="w-20 h-20 mx-auto mb-2" />

            <h4 className="text-blue-900 font-bold mb-2 flex items-center gap-2">
              <BsTelephone className="text-[#00a491]" /> اطلاعات تماس
            </h4>
            <p>
              شماره تماس: <strong>021-44565496</strong>
            </p>
            <p className="flex items-center gap-1">
              <AiOutlineMail className="text-[#00a491]" /> support@ecool.ir
            </p>
            <p className="flex items-center gap-1">
              <BiSupport className="text-[#00a491]" /> پشتیبانی آنلاین
            </p>
          </div>

          <div className="bg-blue-50 p-6 rounded-xl shadow-md text-right space-y-2">
          <img src={date} alt="تماس" className="w-20 h-20 mx-auto mb-2" />

            <h4 className="text-blue-900 font-bold mb-2 flex items-center gap-2">
              <MdAccessTime className="text-[#00a491]" /> ساعات پاسخ‌گویی
            </h4>
            <p>شنبه تا چهارشنبه: ۸ تا ۱۶</p>
            <p>پنج‌شنبه‌ها: ۸ تا ۱۲</p>
            <p className="text-red-500">
              جمعه و تعطیلات رسمی: پاسخ‌گویی نداریم
            </p>
          </div>

          <div className="bg-blue-50 p-6 rounded-xl shadow-md text-right space-y-2">
          <img src={location} alt="تماس" className="w-20 h-20 mx-auto mb-2" />

            <h4 className="text-blue-900 font-bold mb-2 flex items-center gap-2">
              <MdLocationOn className="text-[#00a491]" /> آدرس دفتر مرکزی
            </h4>
            <p>
              تهران، کیلومتر ۶ بزرگراه شهید لشگری (جاده مخصوص کرج)، کارخانه ارج
            </p>
          </div>
        </div>

        {/* فرم تماس */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="hidden lg:block">
            <img
              src={contactImage}
              alt="تماس با ما"
              className="w-full h-auto object-cover rounded-2xl shadow-xl"
            />
          </div>
          <div className="border border-blue-100 shadow-lg p-8 rounded-xl mt-10">
            <h3 className="text-xl font-bold text-blue-900 mb-6">
              📬 فرم تماس با ما
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              پیش از ارسال پیام، پیشنهاد می‌کنیم ابتدا به صفحه{" "}
              <a href="/faq" className="text-[#00a491] underline">
                سؤالات متداول
              </a>{" "}
              مراجعه کنید. اگر پاسخ را نیافتید، فرم زیر را تکمیل کنید:
            </p>

            <Formik
              initialValues={{
                name: "",
                phone: "",
                email: "",
                subject: "",
                message: "",
              }}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              <Form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* نام */}
                  <div>
                    <label className="flex items-center gap-2 mb-1 font-semibold">
                      <FiUser /> نام و نام خانوادگی *
                    </label>
                    <Field
                      name="name"
                      type="text"
                      className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#00a491] outline-none"
                      placeholder="مثال: علی رضایی"
                    />
                    <ErrorMessage
                      name="name"
                      component="div"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>

                  {/* موبایل */}
                  <div>
                    <label className="flex items-center gap-2 mb-1 font-semibold">
                      <FiPhone /> شماره موبایل *
                    </label>
                    <Field
                      name="phone"
                      type="tel"
                      className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#00a491] outline-none"
                      placeholder="0912xxxxxxx"
                    />
                    <ErrorMessage
                      name="phone"
                      component="div"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>

                  {/* ایمیل */}
                  <div>
                    <label className="flex items-center gap-2 mb-1 font-semibold">
                      <FiMail /> ایمیل (اختیاری)
                    </label>
                    <Field
                      name="email"
                      type="email"
                      className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#00a491] outline-none"
                      placeholder="you@example.com"
                    />
                    <ErrorMessage
                      name="email"
                      component="div"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>

                  {/* موضوع */}
                  <div>
                    <label className="flex items-center gap-2 mb-1 font-semibold">
                      <MdSubject /> موضوع پیام *
                    </label>
                    <Field
                      name="subject"
                      as="select"
                      className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#00a491] outline-none"
                    >
                      <option value="">-- انتخاب موضوع --</option>
                      <option value="order">پیگیری وضعیت سفارش</option>
                      <option value="advice">مشاوره پیش از خرید</option>
                      <option value="technical">گزارش مشکل فنی یا نصب</option>
                      <option value="partnership">
                        همکاری یا پیشنهاد تخصصی
                      </option>
                      <option value="other">سایر موارد</option>
                    </Field>
                    <ErrorMessage
                      name="subject"
                      component="div"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>
                </div>

                {/* متن پیام */}
                <div>
                  <label className="flex items-center gap-2 mb-1 font-semibold">
                    <FiMessageCircle /> متن پیام *
                  </label>
                  <Field
                    name="message"
                    as="textarea"
                    rows={5}
                    className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#00a491] outline-none resize-y"
                    placeholder="لطفاً توضیحات خود را کامل وارد کنید..."
                  />
                  <ErrorMessage
                    name="message"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                {/* دکمه ارسال */}
                <div className="text-center">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 bg-[#00a491] text-white font-bold px-6 py-3 rounded-lg hover:bg-[#01957f] transition duration-300"
                  >
                    <FiSend /> ارسال پیام
                  </button>
                </div>
              </Form>
            </Formik>
          </div>
        </div>
      </div>
    </section>
    </Container>
        </div>
        <Footer />  
        </>
  );
};

export default ContactUs;
