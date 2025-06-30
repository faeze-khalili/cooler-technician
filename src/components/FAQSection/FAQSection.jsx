import React, { useState } from "react";
import Container from "../container/Container";
import faqImage from "../../assets/img/faq (2).png";
import { FaChevronDown } from "react-icons/fa";

const FAQSection = ({ faqs }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-blue-50 py-5 px-6 rounded-xl max-w-6xl mx-auto mt-5">
  
      <Container>
        <div
          className="grid grid-cols-1 lg:grid-cols-2 items-end justify-between gap-10"
          data-aos="fade-up"
        >
          {/* ✅ ستون چپ: تصویر */}
          <div className="relative w-full h-auto">
            <img
              src={faqImage}
              alt="FAQ Illustration"
              className="w-full object-cover"
              loading="lazy"
            />
          </div>

          {/* ✅ ستون راست: سوالات متداول */}
          <div className="relative w-full bg-white bg-opacity-70 backdrop-blur-lg rounded-2xl shadow-2xl p-6 md:p-10 border-r-4 border-blue-800">
            {/* عنوان */}
            <div className="relative mb-10">
              <h2 className="text-xl md:text-2xl lg:text-3xl font-extrabold text-blue-900 relative inline-block pr-4">
                سوالات متداول
                <span className="absolute bottom-[-10px] right-0 w-20 h-1 bg-[#00a491] rounded-full"></span>
              </h2>
            </div>

            {/* لیست سوالات */}
            <div className="space-y-5">
              {faqs?.length > 0 ? (
                faqs.map((faq, index) => (
                  <div
                    key={index}
                    className="border border-gray-200 rounded-xl overflow-hidden bg-white bg-opacity-90 backdrop-blur-md shadow-md hover:shadow-lg transition-all duration-300"
                  >
                    <button
                      onClick={() => toggleFAQ(index)}
                      className={`w-full flex justify-between items-center px-5 py-4 transition duration-300 text-right ${
                        openIndex === index
                          ? "bg-blue-50 text-blue-900 font-semibold"
                          : "text-gray-800 hover:bg-blue-100"
                      }`}
                    >
                      <span className="flex-1">{faq.question}</span>
                      <FaChevronDown
                        className={`ml-2 transition-transform duration-300 ease-in-out transform ${
                          openIndex === index
                            ? "rotate-180 text-[#00a491]"
                            : "rotate-0"
                        }`}
                      />
                    </button>

                    <div
                      className={`transition-all duration-500 ease-in-out overflow-hidden relative ${
                        openIndex === index
                          ? "max-h-96 opacity-100 py-4 px-5"
                          : "max-h-0 opacity-0 p-0"
                      } bg-gray-50 text-gray-700 border-t border-blue-100`}
                    >
                      {openIndex === index && (
                        <span className="absolute left-0 top-0 h-full w-1 bg-[#00a491] rounded-r-lg"></span>
                      )}
                      <p className="text-sm md:text-base leading-relaxed text-justify">
                        {faq.answer}
                      </p>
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
