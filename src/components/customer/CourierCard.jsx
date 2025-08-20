import React, { useState } from "react";
import { FaUserAlt, FaPhoneAlt, FaIdCard, FaTools } from "react-icons/fa";
import logo from "../../assets/img/arjlogo.png";
import ecoollogo from "../../assets/img/Farsi.png";

const CourierCard = ({ orderInfo }) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="flex flex-col items-center gap-6 p-2">
      {/* کارت هویت پیک */}
      <div className="bg-gradient-to-br from-blue-100 via-white to-blue-50 border border-blue-200 rounded-lg shadow-lg overflow-hidden max-w-xl w-full relative">
        {/* واترمارک پس‌زمینه */}
        <div
          className="absolute inset-0 opacity-5 bg-no-repeat bg-center bg-contain pointer-events-none z-0"
          style={{
            backgroundImage: `url(${logo})`,
            backgroundSize: "60%",
            backgroundPosition: "center",
          }}
        />

        {/* محتوای کارت */}
        <div className="relative z-10">
          {/* هدر کارت */}
          <div className="flex flex-row items-center justify-between px-4 bg-gradient-to-r from-blue-600 to-blue-800 text-white text-center py-2">
            <div>
              <h3 className="text-sm font-bold">کارت هویت پیک</h3>
              <p className="text-xs opacity-90">خدمات فنی ارج</p>
            </div>
            <img
              src={ecoollogo}
              alt="ecool logo"
              className="w-16 h-auto"
              loading="lazy"
            />
          </div>

          {/* بدنه کارت */}
          <div className="p-4">
            <div className="flex items-start justify-between gap-4">
              {/* اطلاعات نصاب */}
              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-2 text-blue-800">
                  <div className="flex items-center gap-2 text-blue-800">
                    <FaUserAlt className="text-xs" />
                    <span className="text-xs text-gray-600">کد شناسایی:</span>
                  </div>
                  <p className="font-bold text-sm text-gray-800">
                    {orderInfo?.CourierInfo?.Id || "نامشخص"}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-blue-800">
                  <div className="flex items-center gap-2 text-blue-800">
                    <FaUserAlt className="text-xs" />
                    <span className="text-xs text-gray-600">
                      نام و نام خانوادگی:
                    </span>
                  </div>
                  <p className="font-bold text-sm text-gray-800">
                    {orderInfo?.CourierInfo?.Name || "نامشخص"}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-blue-800">
                  <div className="flex items-center gap-2 text-blue-800">
                    <FaPhoneAlt className="text-xs" />
                    <span className="text-xs text-gray-600">شماره تماس:</span>
                  </div>
                  <p
                    className="font-bold text-sm text-gray-800"
                    dir="ltr"
                    style={{ textAlign: "right" }}
                  >
                    {orderInfo?.CourierInfo?.PhoneNumber || "نامشخص"}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-blue-800">
                  <div className="flex items-center gap-2 text-blue-800">
                    <FaTools className="text-xs" />
                    <span className="text-xs text-gray-600">کد تحویل:</span>
                  </div>
                  <p
                    className="font-bold text-sm text-gray-800"
                    dir="ltr"
                    style={{ textAlign: "right" }}
                  >
                    {orderInfo?.DeliveryConfirmationCode || "نامشخص"}
                  </p>
                </div>
              </div>

              {/* عکس پیک */}
              <div className="flex-shrink-0">
                {orderInfo?.TechnicianInfo?.Photo ? (
                  <img
                    src={`data:image/jpeg;base64,${orderInfo.TechnicianInfo.Photo}`}
                    alt="تصویر پیک"
                    className="w-24 h-auto rounded border-2 border-blue-300 object-cover cursor-pointer transition-transform duration-300 hover:scale-105"
                    onClick={() => setShowModal(true)}
                  />
                ) : (
                  <div className="w-20 h-24 bg-gray-200 border-2 border-blue-300 rounded flex items-center justify-center">
                    <FaUserAlt className="text-gray-400 text-2xl" />
                  </div>
                )}
              </div>
            </div>

            {/* خط جداکننده */}
            <div className="border-t border-blue-200 mt-4 pt-3">
              <div className="flex justify-between items-center text-xs text-gray-600">
                <span>تاریخ صدور: ۱۴۰۳/۰۵/۰۸</span>
                <div className="flex items-center gap-1">
                  <FaIdCard className="text-blue-600" />
                  <span>معتبر</span>
                </div>
              </div>
            </div>
          </div>

          {/* فوتر کارت */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 h-2"></div>
        </div>
      </div>

      {/* مودال نمایش تصویر بزرگ */}
      {showModal && orderInfo?.TechnicianInfo?.Photo && (
        <div
          className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white p-4 rounded-lg max-w-full max-h-full overflow-auto shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={`data:image/jpeg;base64,${orderInfo.TechnicianInfo.Photo}`}
              alt="تصویر بزرگ پیک"
              className="w-full max-w-md mx-auto rounded-lg"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default CourierCard;
