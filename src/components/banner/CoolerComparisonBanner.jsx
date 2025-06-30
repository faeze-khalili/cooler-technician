
import React from "react";
import { FaCheckCircle, FaTimesCircle, FaBolt } from "react-icons/fa";
import motorNew from "../../assets/img/banner10.png";
import motorOld from "../../assets/img/before.png";
import Container from "../container/Container";

const CoolerComparisonBanner = () => {
  return (
    <div
      className="relative bg-blue-50 py-5 px-6 rounded-xl max-w-6xl mx-auto mt-5"
      data-aos="fade-up"
    >
      <Container>
      <div className="relative flex items-center mb-4">
        <h3 className="relative bg-white text-lg lg:text-2xl px-8 py-4 shadow-lg font-bold text-blue-900 text-right rounded-lg">
          مقایسه موتور کولرهای جدید و قدیم
        </h3>
        <div className="absolute h-16 right-0 w-2 ml-4 bg-gradient-to-b from-secondary to-secondary rounded-r-2xl"></div>
      </div>
      {/* کارت‌ها */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-right justify-center mx-auto">
        {/* موتور جدید */}
        <div className="bg-white p-6 rounded-2xl shadow-md border border-blue-200 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-blue-700 mb-2 text-right">
              موتور جدید BLDC
            </h3>
            <img
              src={motorNew}
              alt="موتور جدید"
              className="w-40 h-40 mx-auto mb-6"
            />

            {/* مصرف آب */}
            <div className="mb-4">
              <p className="text-sm font-medium text-gray-700 mb-1">
                مصرف آب: 3.8 لیتر/ساعت
              </p>
              <div className="relative w-full bg-gray-200 rounded-full h-4">
                <div
                  className="absolute top-0 right-0 bg-blue-500 h-4 rounded-full text-white text-xs flex items-center justify-center"
                  style={{ width: "62%" }}
                >
                  62٪
                </div>
              </div>
            </div>

            {/* مصرف برق */}
            <div className="mb-4">
              <p className="text-sm font-medium text-gray-700 mb-1">
                مصرف برق: 300 وات
              </p>
              <div className="relative w-full bg-gray-200 rounded-full h-4">
                <div
                  className="absolute top-0 right-0 bg-green-500 h-4 rounded-full text-white text-xs flex items-center justify-center"
                  style={{ width: "50%" }}
                >
                  50٪
                </div>
              </div>
            </div>

            {/* برچسب انرژی */}
            <div className="mt-6 bg-green-100 border border-green-400 rounded-xl px-4 py-2 flex items-center gap-2 text-green-700 font-semibold text-sm justify-center">
              <FaBolt className="text-green-500" />
              <span>برچسب انرژی: ++A (بسیار کم‌مصرف)</span>
            </div>
          </div>

          <p className="mt-4 text-sm text-gray-600 text-center leading-relaxed">
            بی‌صداتر، مصرف کمتر، مجهز به کنترل هوشمند
          </p>
        </div>

        {/* موتور قدیمی */}
        <div className="bg-white p-6 rounded-2xl shadow-md border border-red-200 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-red-700 mb-2 text-right">
              موتور القایی قدیمی
            </h3>
            <img
              src={motorOld}
              alt="موتور قدیمی"
              className="w-40 h-40 mx-auto mb-6"
            />

            {/* مصرف آب */}
            <div className="mb-4">
              <p className="text-sm font-medium text-gray-700 mb-1">
                مصرف آب: 6 لیتر/ساعت
              </p>
              <div className="relative w-full bg-gray-200 rounded-full h-4">
                <div
                  className="absolute top-0 left-0 bg-[#920000] h-4 rounded-full text-white text-xs flex items-center justify-center"
                  style={{ width: "100%" }}
                >
                  100٪
                </div>
              </div>
            </div>

            {/* مصرف برق */}
            <div className="mb-4">
              <p className="text-sm font-medium text-gray-700 mb-1">
                مصرف برق: 600 وات
              </p>
              <div className="relative w-full bg-gray-200 rounded-full h-4">
                <div
                  className="absolute top-0 left-0 bg-[#920000] h-4 rounded-full text-white text-xs flex items-center justify-center"
                  style={{ width: "100%" }}
                >
                  100٪
                </div>
              </div>
            </div>

            {/* فاقد برچسب انرژی */}
            <div className="mt-6 bg-red-100 border border-red-400 rounded-xl px-4 py-2 flex items-center gap-2 text-[#920000] font-semibold text-sm justify-center">
              <FaTimesCircle className="text-red-500" />
              <span>برچسب انرژی: G (مصرف بالا)</span>
            </div>
          </div>

          <p className="mt-4 text-sm text-gray-600 text-center leading-relaxed">
            صدای زیاد، مصرف بالا، فاقد هوشمندسازی
          </p>
        </div>
      </div>
      </Container>
    </div>
  );
};

export default CoolerComparisonBanner;
