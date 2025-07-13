import React, { useState } from 'react';
import {
  FaBox, FaCheckCircle, FaExclamationTriangle, FaTimes, FaCheck,
  FaArrowRight, FaShippingFast
} from 'react-icons/fa';

import SuccessModal from './SuccessModal';
import FailedModal from './FailedModal';

const OrderStatusModal = ({ open, onClose, requestId = "12345" }) => {
  const [isCompleted, setIsCompleted] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showInnerModal, setShowInnerModal] = useState(false);
  const [modalType, setModalType] = useState('');

  const handleToggle = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setIsCompleted(prev => !prev);
      setIsAnimating(false);
    }, 150);
  };

  const handleContinue = () => {
    setModalType(isCompleted ? 'success' : 'failed');
    setShowInnerModal(true);
  };

  const handleCloseInnerModal = () => {
    setShowInnerModal(false);
    setModalType('');
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8">

        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mb-4 shadow-lg">
            <FaBox className="text-white text-2xl" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">مدیریت وضعیت سفارش</h1>
          <p className="text-gray-600 text-lg">وضعیت سفارش خود را به‌روزرسانی کنید</p>
        </div>

        {/* Status Card */}
        <div className={`relative p-8 rounded-2xl border-2 transition-all duration-500 ${
          isCompleted 
            ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200' 
            : 'bg-gradient-to-r from-red-50 to-pink-50 border-red-200'
        }`}>

          <div className="absolute -top-4 right-6">
            <div className={`px-4 py-2 rounded-full text-sm font-bold ${
              isCompleted ? 'bg-green-500' : 'bg-red-500'
            } text-white shadow-lg`}>
              {isCompleted ? 'تکمیل موفق' : 'تکمیل ناموفق'}
            </div>
          </div>

          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-full ${
                isCompleted ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
              }`}>
                {isCompleted ? <FaCheckCircle className="text-xl" /> : <FaExclamationTriangle className="text-xl" />}
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-800">وضعیت نهایی سفارش</h2>
                <p className={`text-sm font-medium ${isCompleted ? 'text-green-600' : 'text-red-600'}`}>
                  {isCompleted ? 'سفارش با موفقیت تکمیل شده' : 'سفارش تکمیل نشده'}
                </p>
              </div>
            </div>
          </div>

          {/* Toggle */}
          <div className="flex justify-center mb-6">
            <div className="flex items-center gap-6">
              <div className={`${!isCompleted ? 'text-red-600 font-bold' : 'text-gray-400'} flex items-center gap-2`}>
                <FaTimes className="text-lg" />
                <span>ناموفق</span>
              </div>
              <button onClick={handleToggle} className={`relative w-20 h-10 rounded-full transition-all duration-300 ${
                isCompleted ? 'bg-green-500' : 'bg-red-500'
              }`}>
                <div className={`absolute top-1 w-8 h-8 bg-white rounded-full shadow-lg transition-all flex items-center justify-center ${
                  isCompleted ? 'translate-x-10' : 'translate-x-1'
                }`}>
                  {isCompleted ? <FaCheck className="text-green-500 text-sm" /> : <FaTimes className="text-red-500 text-sm" />}
                </div>
              </button>
              <div className={`${isCompleted ? 'text-green-600 font-bold' : 'text-gray-400'} flex items-center gap-2`}>
                <FaCheckCircle className="text-lg" />
                <span>موفق</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className={`p-4 rounded-xl border-r-4 ${isCompleted ? 'border-green-500 text-green-800' : 'border-red-500 text-red-800'} bg-white`}>
            <div className="flex gap-3">
              {isCompleted ? <FaShippingFast className="text-green-600 mt-1" /> : <FaExclamationTriangle className="text-red-600 mt-1" />}
              <div>
                <h3 className="font-bold mb-1">{isCompleted ? 'سفارش تکمیل شده' : 'سفارش تکمیل نشده'}</h3>
                <p className="text-sm leading-relaxed">
                  {isCompleted
                    ? 'برای تکمیل نهایی سفارش، لطفاً جزئیات نصب را در فرم مربوطه وارد کنید.'
                    : 'برای ثبت دلیل عدم تکمیل سفارش، لطفاً فرم مربوطه را تکمیل کنید.'}
                </p>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <button onClick={handleContinue} className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium ${
              isCompleted ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'
            } text-white shadow-lg hover:shadow-xl`}>
              ادامه به فرم
              <FaArrowRight className="text-sm" />
            </button>
            <button onClick={onClose} className="flex items-center gap-2 px-6 py-3 rounded-xl font-medium bg-gray-100 hover:bg-gray-200 text-gray-700">
              انصراف
            </button>
          </div>
        </div>

        {/* Inner Modal */}
        {showInnerModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              {modalType === 'success' ? (
                <SuccessModal requestId={requestId} onClose={handleCloseInnerModal} />
              ) : (
                <FailedModal requestId={requestId} onClose={handleCloseInnerModal} />
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderStatusModal;
