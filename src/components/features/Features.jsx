import React from "react";

const features = [
  { title: "مسیر استارتاپ", description: "ایجاد ارزش و توسعه کسب‌وکار" },
  { title: "محصول", description: "توسعه محصول متناسب با نیاز مشتریان" },
  { title: "رشد", description: "افزایش تعاملات و درآمد" },
];

const Features = () => {
  return (
    <div className="bg-purple-50 py-8 px-4">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
        {features.map((feature, index) => (
          <div key={index} className="bg-white shadow-md p-4 rounded text-center">
            <h3 className="text-lg font-bold text-purple-600">{feature.title}</h3>
            <p className="text-gray-600 mt-2">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Features;
