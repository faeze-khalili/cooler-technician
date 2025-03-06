import React, { useState } from "react";
import Container from "../container/Container";
import faqImage from "../../assets/img/quest1.webp"; // تصویر ابر سمت چپ
import { FaChevronDown } from "react-icons/fa"; // آیکون فلش برای باز/بسته شدن

const FAQSection = ({ faqs }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="relative w-full mt-10 bg-gradient-to-r from-blue-950 to-blue-900 py-2 rounded-lg shadow-xl">
      <Container>
        <div
          className="relative grid grid-cols-1 md:grid-cols-2 items-center gap-x-16 min-h-[500px]"
          data-aos="fade-up"
        >
          {/* ✅ ستون چپ: تصویر */}
          <div className="w-full flex justify-start">
            <img
              src={faqImage} // عکس رو ایمپورت کن و اینجا بذار
              alt="FAQ Illustration"
              className="w-full max-w-[500px] h-auto object-contain animate-float"
              loading="lazy"
              width="500"
              height="300"
            />
          </div>

          {/* ✅ ستون راست: سوالات متداول */}
          <div className="w-full  bg-white bg-opacity-30 backdrop-blur-lg rounded-lg shadow-xl p-6 md:p-10">
            <div className="relative my-6 flex items-center justify-start">
              {/* عنوان */}
              <h2 className="relative text-lg px-8 py-4 bg-white shadow-lg lg:text-2xl font-bold text-blue-900 text-right rounded-lg">
                سوالات متداول
              </h2>
              <div className="absolute h-16 right-0 w-2 ml-4 bg-gradient-to-b from-secondary to-secondary rounded-r-2xl"></div>
            </div>
            {/* ✅ لیست سوالات */}
            <div className="space-y-4">
              {faqs?.length > 0 ? (
                faqs.map((faq, index) => (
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
                        className={`transform transition-transform duration-300 ${
                          openIndex === index ? "rotate-180" : "rotate-0"
                        }`}
                      />
                    </button>

                    {/* ✅ انیمیشن باز و بسته شدن با max-height */}
                    <div
                      className={`transition-all duration-300 ease-in-out overflow-hidden ${
                        openIndex === index
                          ? "max-h-40 opacity-100 p-4"
                          : "max-h-0 opacity-0 p-0"
                      } bg-gray-50 text-gray-700`}
                    >
                      {faq.answer}
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center text-gray-500">
                  هیچ سوالی برای نمایش وجود ندارد.
                </p>
              )}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default FAQSection;
