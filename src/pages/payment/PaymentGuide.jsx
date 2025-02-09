import React from "react";
import PaymentTabs from "../../components/payment/PaymentTabs";
import PageBanner from "../../components/banner/PageBanner.jsx";
import Header from "../../components/navbar/Navbar.jsx";
import Footer from "../../components/footer/Footer.jsx";
import Container from "../../components/container/Container.jsx";
import PaymentSummary from "../../components/payment/PaymentSummary.jsx";

import {
  AiOutlineHome,
  AiOutlineCloud,
  AiOutlineFileText,
} from "react-icons/ai";

const PaymentGuide = () => {
  return (
    <>
      <Header />
      <div className="bg-blue-50 min-h-screen flex flex-col">
        {/* ✅ بنر صفحه */}
        <PageBanner
          title="راهنمای پرداخت نقدی و اقساطی طرح تعویض موتور کولرهای فرسوده"
          breadcrumbs={[
            { id: 1, text: "خانه", icon: <AiOutlineHome /> },
            { id: 2, text: "قوانین و مقررات", icon: <AiOutlineCloud /> },
            { id: 3, text: "راهنمای پرداخت", icon: <AiOutlineFileText /> },
          ]}
        />

        <Container className="flex-grow flex items-center justify-center">
          <div className="w-full max-w-4xl text-center py-12 px-6">
            {/* ✅ عنوان و توضیحات وسط صفحه */}
            <h1 className="text-2xl md:text-3xl font-bold text-blue-900 mb-4">
              راهنمای پرداخت
            </h1>
            <p className="text-gray-700 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              در این بخش، راهنمای پرداخت نقدی و اقساطی را مشاهده می‌کنید. بسته
              به نیاز خود می‌توانید نحوه پرداخت را انتخاب کرده و جزئیات فرآیند
              را بررسی کنید.
            </p>

            {/* ✅ نمایش کامپوننت‌های پرداخت (وسط‌چین‌شده) */}
            <div className="flex flex-col items-center gap-8">
              <PaymentSummary />
              <PaymentTabs />
            </div>
          </div>
        </Container>
      </div>
      <Footer />
    </>
  );
};

export default PaymentGuide;
