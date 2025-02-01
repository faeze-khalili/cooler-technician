import React from "react";
import { FaWrench } from "react-icons/fa";

const features = [
  { title: "مسیر استارتاپ", description: "ایجاد ارزش و توسعه کسب‌وکار" },
  { title: "محصول", description: "توسعه محصول متناسب با نیاز مشتریان" },
  { title: "رشد", description: "افزایش تعاملات و درآمد" },
];

const Features = () => {
  return (
    <>
      <div className="bg-purple-50 py-8 px-4">
        {/* <div
          className={`absolute top-0 left-0 w-20 h-28 bg-primary-blue -translate-x-1/4 -translate-y-1/2 rotate-[-5deg] z-[-1] rounded-lg md:w-24 md:h-32 transition-all duration-300 ${
            isScrolled ? "w-12 h-12" : "w-16 h-16"
          }`}
        ></div> */}
        <div className="bg-white p-4 max-w-4xl mx-auto grid grid-cols-1 border border-secondary md:grid-cols-3 gap-4 rounded-lg">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white shadow-md p-4 rounded text-center"
            >
              <FaWrench className="text-lg p-4 text-primary-blue hover:text-secondary border border-secondary rounded-full" />
              <FaWrench className="text-lg p-4 text-primary-blue hover:text-secondary border border-secondary rounded-full" />

              <h3 className="text-lg font-bold text-blue-800">
                {feature.title}
              </h3>
              <p className="text-gray-600 mt-2">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Features;
