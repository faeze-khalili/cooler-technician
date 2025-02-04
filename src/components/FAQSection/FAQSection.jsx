import React, { useState } from "react";
import Container from "../container/Container";
import cloudLeft from "../../assets/img/3.png"; // تصویر ابر سمت چپ
import cloudRight from "../../assets/img/3.png"; // تصویر ابر سمت راست (اصلاح شد)
import { FaChevronDown } from "react-icons/fa"; // آیکون فلش برای باز/بسته شدن

const faqs = [
  { question: "چگونه کولر را نصب کنیم؟", answer: "برای نصب کولر، باید از یک تکنسین مجرب کمک بگیرید." },
  { question: "آیا کولرهای کم‌مصرف واقعاً مؤثرند؟", answer: "بله، این کولرها مصرف برق کمتری دارند و هزینه برق شما را کاهش می‌دهند." },
  { question: "گارانتی محصولات چگونه است؟", answer: "تمامی محصولات دارای ۲ سال گارانتی تعویض و ۵ سال خدمات پس از فروش هستند." },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="relative w-full my-10 bg-gradient-to-r from-blue-950 to-blue-900">
      <Container>
        <div className="flex justify-center items-center min-h-[500px]">
          {/* تصاویر معلق */}
          <img
            src={cloudLeft}
            alt="Cloud Left"
            className="absolute left-0 top-5 w-32 md:w-60 animate-float"
          />
          <img
            src={cloudRight}
            alt="Cloud Right"
            className="absolute right-0 bottom-5 w-32 md:w-60 animate-float"
          />

          {/* سکشن اصلی سوالات متداول */}
          <div className="w-full  bg-white bg-opacity-30 backdrop-blur-lg rounded-lg shadow-xl p-6 md:p-10">
            <h2 className="text-center text-2xl md:text-3xl font-bold text-gray-900">
              سوالات متداول
            </h2>
            <div className="w-16 h-1 bg-blue-500 mx-auto my-4"></div>

            {/* لیست سوالات */}
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="border border-gray-300 rounded-lg overflow-hidden"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex justify-between items-center p-4 bg-white text-gray-800 hover:bg-blue-100 transition"
                  >
                    <span className="font-medium">{faq.question}</span>
                    <FaChevronDown
                      className={`transform transition-transform ${
                        openIndex === index ? "rotate-180" : "rotate-0"
                      }`}
                    />
                  </button>
                  {openIndex === index && (
                    <div className="p-4 text-gray-700 bg-gray-50">{faq.answer}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default FAQSection;
