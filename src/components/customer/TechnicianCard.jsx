import React, { useState } from 'react';
import { FaUserAlt, FaPhoneAlt, FaIdCard, FaTools } from 'react-icons/fa';

const TechnicianCard = ({ orderInfo }) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="flex flex-col items-center gap-6 p-2">
      {/* کارت ملی نصاب */}
      <div className="bg-gradient-to-br from-blue-100 via-white to-blue-50 border border-blue-200 rounded-lg shadow-lg overflow-hidden max-w-xl w-full">
        {/* هدر کارت */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white text-center py-2">
          <h3 className="text-sm font-bold">کارت هویت نصاب</h3>
          <p className="text-xs opacity-90">شرکت خدمات فنی</p>
        </div>

        {/* بدنه کارت */}
        <div className="p-4">
          <div className="flex items-start justify-between gap-4">
             {/* اطلاعات نصاب */}
            <div className="flex-1 space-y-3">
              <div>
                <div className="flex items-center gap-2 text-blue-800">
                  <FaUserAlt className="text-xs" />
                  <span className="text-xs text-gray-600">نام و نام خانوادگی:</span>
                </div>
                <p className="font-bold text-sm text-gray-800 mt-1">
                  {orderInfo?.TechnicianInfo?.Name || "نامشخص"}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-blue-800">
                  <FaPhoneAlt className="text-xs" />
                  <span className="text-xs text-gray-600">شماره تماس:</span>
                </div>
                <p className="font-bold text-sm text-gray-800 mt-1" dir="ltr" style={{textAlign: 'right'}}>
                  {orderInfo?.TechnicianInfo?.PhoneNumber || "نامشخص"}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-blue-800">
                  <FaTools className="text-xs" />
                  <span className="text-xs text-gray-600">کد نصب:</span>
                </div>
                <p className="font-bold text-sm text-gray-800 mt-1" dir="ltr" style={{textAlign: 'right'}}>
                  {orderInfo?.TechnicianConfirmationCode|| "نامشخص"}
                </p>
              </div>
            </div>
            {/* عکس نصاب */}
            <div className="flex-shrink-0">
              {orderInfo?.TechnicianInfo?.Photo ? (
                <img
                  src={`data:image/jpeg;base64,${orderInfo.TechnicianInfo.Photo}`}
                  alt="تصویر نصاب"
                  className="w-20 h-24 rounded border-2 border-blue-300 object-cover cursor-pointer transition-transform duration-300 hover:scale-105"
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

      {/* مودال برای نمایش عکس بزرگ */}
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
              alt="تصویر بزرگ نصاب"
              className="w-full max-w-md mx-auto rounded-lg"
            />
          </div>
        </div>
      )}

      {/* کد نصب جداگانه */}
      {/* <div className="bg-white border border-gray-200 rounded-lg shadow-md p-4 max-w-md w-full">
        <div className="flex items-center justify-center gap-3">
          <FaTools className="text-blue-600 text-xl" />
          <div className="text-center">
            <p className="text-gray-600 text-sm">کد نصب</p>
            <p className="font-bold text-lg text-gray-800" dir="ltr">
                  {orderInfo?.TechnicianConfirmationCode|| "نامشخص"}
            </p>
          </div>
        </div>
      </div> */}
    </div>
  );
};

export default TechnicianCard;