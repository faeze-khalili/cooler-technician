import React, { useState } from "react";
import Container from "../container/Container";
import faqImage from "../../assets/img/quest2.png";
import { FaChevronDown } from "react-icons/fa";

const FAQSection = ({ faqs }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="relative w-full mt-10 py-2 px-4 md:px-8 rounded-lg shadow-xl">
      <Container>
        <div
          className="relative grid grid-cols-1 lg:grid-cols-2 items-center gap-10 min-h-[500px]"
          data-aos="fade-up"
        >
          {/* ✅ ستون چپ: تصویر */}
          <div className="relative flex justify-center">
            <img
              src={faqImage}
              alt="FAQ Illustration"
              className="w-full max-w-[700px] h-auto object-contain animate-float drop-shadow-xl"
              loading="lazy"
              width="700"
              height="300"
            />
          </div>

          {/* ✅ ستون راست: سوالات متداول */}
          <div className="relative w-full bg-opacity-30 backdrop-blur-lg rounded-lg shadow-xl p-6 md:p-10 border-r-4 border-blue-800">
            {/* عنوان */}
            <div className="relative my-6 flex items-center justify-start">
              <h2 className="relative text-lg md:text-xl lg:text-2xl px-6 py-3 shadow-lg font-bold text-blue-900 text-right rounded-lg">
                سوالات متداول
              </h2>
              <div className="absolute h-16 right-0 w-2 ml-4 bg-gradient-to-b from-blue-700 to-blue-400 rounded-r-2xl"></div>
            </div>

            {/* لیست سوالات */}
            <div className="space-y-4">

              {faqs?.length > 0 ? (
                faqs.map((faq, index) => (
                  <div
                    key={index}
                    className="border border-gray-300 rounded-lg overflow-hidden bg-white bg-opacity-90 backdrop-blur-md shadow-sm"
                  >
                          <div className="absolute right-0 top-0 h-full w-2 bg-gradient-to-b from-blue-900 to-blue-400 rounded-r-2xl"></div>

                    <button
                      onClick={() => toggleFAQ(index)}
                      className="w-full flex justify-between items-center p-4 text-gray-800 hover:bg-blue-100 transition duration-300"
                    >
                      <span className="font-medium text-right flex-1">{faq.question}</span>
                      <FaChevronDown
                        className={`ml-2 transform transition-transform duration-300 ${
                          openIndex === index ? "rotate-180 text-blue-800" : "rotate-0"
                        }`}
                      />
                    </button>

                    <div
                      className={`transition-all duration-500 ease-in-out overflow-hidden relative ${
                        openIndex === index ? "max-h-96 opacity-100 p-4" : "max-h-0 opacity-0 p-0"
                      } bg-gray-50 text-gray-700`}
                    >
                      {openIndex === index && (
                        <span className="absolute left-0 top-0 h-full w-1 bg-blue-700 rounded-r-lg"></span>
                      )}
                      <p className="text-sm md:text-base">{faq.answer}</p>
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
