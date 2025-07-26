import React, { useState } from "react";
import Container from "../container/Container";
import faqImage from "../../assets/img/faq (2).png";
import { FaChevronDown, FaExternalLinkAlt, FaQuestionCircle } from "react-icons/fa";

const FAQSection = ({ faqs }) => {
  const [openIndex, setOpenIndex] = useState(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const readMoreLink = "/faq";

  return (
    <div className="relative bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50 py-12 px-6 rounded-3xl max-w-7xl mx-auto mt-8 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 bg-blue-400 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-20 w-32 h-32 bg-teal-400 rounded-full blur-2xl"></div>
        <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-cyan-400 rounded-full blur-lg"></div>
      </div>

      <Container>
        <div
          className="grid grid-cols-1 lg:grid-cols-2 items-center justify-between gap-8 lg:gap-12"
          data-aos="fade-up"
        >
          {/* Left Column: Image with enhanced styling */}
          <div className="relative group">
            <div className="relative overflow-hidden transform transition-all duration-500 group-hover:scale-105">
              <div className="absolute inset-0"></div>
              <img
                src={faqImage}
                alt="FAQ Illustration"
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
            </div>
            
            {/* Floating decoration */}
            <div className="absolute -top-6 -right-6 w-12 h-12 bg-gradient-to-br from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-xl rotate-12 transform transition-transform duration-500 group-hover:rotate-45">
              <FaQuestionCircle className="text-white text-lg" />
            </div>
          </div>

          {/* Right Column: FAQ with modern design */}
          <div className="relative w-full">
            {/* Modern glass card */}
            <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-6 md:p-8 border border-white/50">
              {/* Enhanced title */}
              <div className="relative mb-8">
                  <div className="flex items-center gap-3 mb-3">
                    <FaQuestionCircle className="text-secondary text-sm md:text-base" />
                  <h3 className="text-xl font-bold text-blue-900 relative inline-block">
                    سوالات متداول
                    <span className="absolute bottom-[-10px] right-0 w-14 h-1 bg-[#00a491] rounded-full"></span>
                  </h3>
                </div>
              </div>

              {/* FAQ List with modern styling */}
              <div className="space-y-3 mb-6">
                {faqs?.length > 0 ? (
                  faqs.map((faq, index) => (
                    <div
                      key={index}
                      className={`group relative overflow-hidden rounded-xl transition-all duration-500 ${
                        openIndex === index
                          ? "bg-gradient-to-r from-blue-50 to-teal-50 shadow-lg scale-[1.02]"
                          : "bg-white/90 shadow-md hover:shadow-lg hover:scale-[1.01]"
                      }`}
                      onMouseEnter={() => setHoveredIndex(index)}
                      onMouseLeave={() => setHoveredIndex(null)}
                    >
                      {/* Question Button */}
                      <button
                        onClick={() => toggleFAQ(index)}
                        className={`w-full flex justify-between items-center px-4 py-3 md:px-5 md:py-4 transition-all duration-300 text-right relative overflow-hidden ${
                          openIndex === index
                            ? "text-blue-900 font-bold"
                            : "text-gray-800 hover:text-blue-800 font-semibold"
                        }`}
                      >
                        {/* Hover effect background */}
                        <div className={`absolute inset-0 bg-gradient-to-r from-blue-100 to-teal-100 transition-all duration-300 ${
                          hoveredIndex === index && openIndex !== index ? "opacity-50" : "opacity-0"
                        }`}></div>
                        
                        <span className="flex-1 relative z-10 text-sm md:text-base">
                          {faq.question}
                        </span>
                        
                        <div className={`ml-2 p-1.5 md:p-2 rounded-full transition-all duration-500 ${
                          openIndex === index
                            ? "bg-gradient-to-br from-teal-400 to-cyan-400 shadow-lg"
                            : "bg-gray-100 group-hover:bg-blue-100"
                        }`}>
                          <FaChevronDown
                            className={`text-xs md:text-sm transition-all duration-500 ${
                              openIndex === index
                                ? "rotate-180 text-white"
                                : "rotate-0 text-gray-600 group-hover:text-blue-600"
                            }`}
                          />
                        </div>
                      </button>

                      {/* Answer Section */}
                      <div
                        className={`transition-all duration-700 ease-in-out overflow-hidden ${
                          openIndex === index
                            ? "max-h-80 opacity-100 pb-4"
                            : "max-h-0 opacity-0"
                        }`}
                      >
                        <div className="relative px-4 md:px-5">
                          {/* Decorative line */}
                          <div className="absolute right-4 md:right-5 top-0 w-0.5 h-full bg-gradient-to-b from-teal-400 via-blue-400 to-cyan-400 rounded-full"></div>
                          
                          <div className="pl-4 md:pl-6 pr-3">
                            <div className="bg-white/70 backdrop-blur-sm rounded-xl p-3 md:p-4 shadow-inner border border-blue-100/50">
                              <p className="text-xs md:text-sm leading-relaxed text-gray-700 text-justify">
                                {faq.answer}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <FaQuestionCircle className="text-3xl text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500 text-base">
                      هیچ سوالی برای نمایش وجود ندارد.
                    </p>
                  </div>
                )}
              </div>

              {/* Read More Link - Enhanced */}
              <div className="relative mt-6">
                <div className="text-left">
                  <a
                    href={readMoreLink}
                    className="group inline-flex items-center gap-2 bg-blue-900 hover:from-blue-700 hover:via-blue-800 hover:to-teal-700 text-white font-bold px-5 py-3 md:px-6 md:py-3 rounded-2xl shadow-xl hover:shadow-2xl transform transition-all duration-500 hover:scale-105 hover:-translate-y-1 relative overflow-hidden"
                  >
                    {/* Animated background */}
                    <div className="absolute inset-0 bg-gradient-to-r from-teal-400 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    
                    <span className="relative z-10 text-sm md:text-base">مطالعه بیشتر</span>
                    <FaExternalLinkAlt className="relative z-10 text-xs md:text-sm transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                    
                    {/* Shine effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  </a>
                </div>
                
               
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default FAQSection;