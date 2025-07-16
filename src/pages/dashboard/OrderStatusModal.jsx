import React, { useState } from 'react';
import {
  FaBox, FaCheckCircle, FaExclamationTriangle, FaTimes, FaCheck,
  FaShippingFast
} from 'react-icons/fa';

import SuccessModal from './SuccessModal';
import FailedModal from './FailedModal';

const OrderStatusModal = ({ open, onClose, assignedItemId }) => {
  const [formMode, setFormMode] = useState(null); // 'success' or 'failed'
console.log(assignedItemId);
  const handleSelectSuccess = () => setFormMode('success');
  const handleSelectFailed = () => setFormMode('failed');

  const handleCloseAll = () => {
    setFormMode(null);
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8">
<h3>{assignedItemId}</h3>
        {!formMode ? (
          <>
            {/* Header */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mb-4 shadow-lg">
                <FaBox className="text-white text-2xl" />
              </div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">وضعیت تکمیل سفارش</h1>
              <p className="text-gray-600 text-lg">لطفاً نوع وضعیت را انتخاب کنید</p>
            </div>

            {/* Select Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* گزینه موفق */}
              <button
                onClick={handleSelectSuccess}
                className="flex flex-col items-center gap-3 p-6 rounded-xl border border-green-300 bg-gradient-to-r from-green-50 to-emerald-100 text-green-800 shadow hover:shadow-lg hover:bg-green-100 transition"
              >
                <FaCheckCircle className="text-3xl" />
                <p className="font-bold">تکمیل موفق</p>
                <span className="text-sm">سفارش انجام شده و اطلاعات نصب قابل ثبت است</span>
              </button>

              {/* گزینه ناموفق */}
              <button
                onClick={handleSelectFailed}
                className="flex flex-col items-center gap-3 p-6 rounded-xl border border-red-300 bg-gradient-to-r from-red-50 to-pink-100 text-red-800 shadow hover:shadow-lg hover:bg-red-100 transition"
              >
                <FaExclamationTriangle className="text-3xl" />
                <p className="font-bold">تکمیل ناموفق</p>
                <span className="text-sm">سفارش ناقص مانده و باید دلیل ثبت شود</span>
              </button>
            </div>

            {/* انصراف */}
            <div className="flex justify-center mt-10">
              <button
                onClick={handleCloseAll}
                className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
              >
                انصراف
              </button>
            </div>
          </>
        ) : 
       
        formMode === 'success' ? (
          <SuccessModal assignedItemId={assignedItemId} onClose={handleCloseAll} />
        ) : (
          <FailedModal assignedItemId={assignedItemId} onClose={handleCloseAll} />
        )}
      </div>
    </div>
  );
};

export default OrderStatusModal;
