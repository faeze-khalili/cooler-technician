import React, { useState } from 'react';
import {
  FaExclamationCircle,
  FaTimes,
  FaTools,
  FaClipboardList,
} from 'react-icons/fa';
import {
  MdBuild,
  MdLocationOff,
  MdPersonOff,
  MdAccessTime,
  MdError,
  MdCancel,
} from 'react-icons/md';
import { AiOutlineFileText } from 'react-icons/ai';
import { BsTextareaT } from 'react-icons/bs';
import { useDispatch } from 'react-redux';
import { cancelRequest } from '../../redux/slices/technicianRequestSlice';
import { toast } from 'react-toastify';

const FailedForm = ({ requestId, onClose }) => {
  const dispatch = useDispatch();

  const [selectedReason, setSelectedReason] = useState('');
  const [notes, setNotes] = useState('');
  const [customReason, setCustomReason] = useState('');
  const [loading, setLoading] = useState(false);

  const failureReasons = [
    {
      id: 'technical',
      title: 'مشکل فنی',
      icon: MdBuild,
      description: 'نقص در تجهیزات یا مشکلات فنی',
    },
    {
      id: 'location',
      title: 'مشکل محل نصب',
      icon: MdLocationOff,
      description: 'عدم دسترسی به محل یا مشکل در آدرس',
    },
    {
      id: 'customer',
      title: 'عدم حضور مشتری',
      icon: MdPersonOff,
      description: 'مشتری در محل حضور نداشت',
    },
    {
      id: 'timing',
      title: 'مشکل زمانی',
      icon: MdAccessTime,
      description: 'زمان مناسب برای نصب نبود',
    },
    {
      id: 'equipment',
      title: 'کمبود تجهیزات',
      icon: FaTools,
      description: 'عدم وجود ابزار یا قطعات لازم',
    },
    {
      id: 'other',
      title: 'سایر موارد',
      icon: FaClipboardList,
      description: 'دلایل دیگر',
    },
  ];

  const buildReasonText = () => {
    const baseReason =
      failureReasons.find((r) => r.id === selectedReason)?.title || '';
    const extra =
      selectedReason === 'other' && customReason.trim()
        ? ` - ${customReason.trim()}`
        : '';
    const notePart = notes.trim() ? ` - توضیح: ${notes.trim()}` : '';
    return `${baseReason}${extra}${notePart}`.trim();
  };

  const handleSubmit = async () => {
    if (!selectedReason) {
      toast.warning('لطفاً دلیل عدم تکمیل را انتخاب کنید');
      return;
    }

    const finalReason = buildReasonText();

    setLoading(true);
    try {
      await dispatch(
        cancelRequest({
          id: requestId,
          reason: finalReason,
        })
      ).unwrap();

      toast.success('دلیل عدم تکمیل با موفقیت ثبت شد');
      onClose();
    } catch (error) {
      toast.error(error?.message || 'خطا در ثبت دلیل!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-6">
      <div className="bg-white rounded-xl w-full max-w-4xl max-h-[95vh] shadow-2xl overflow-y-auto flex flex-col">
        {/* Header */}
        <div className="bg-blue-900 text-white p-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <FaExclamationCircle className="text-white" />
            <div>
              <p className="text-sm text-blue-200">
                شماره سفارش: {requestId}
              </p>
            </div>
          </div>
          <button onClick={onClose}>
            <FaTimes className="text-white text-xl" />
          </button>
        </div>

        {/* دلیل عدم تکمیل */}
        <div className="bg-red-50 p-3 rounded-lg">
          <div className="flex items-center gap-2 mb-3">
            <MdError className="text-lg text-red-600" />
            <label className="font-bold text-gray-800">دلیل عدم تکمیل</label>
            <span className="text-red-500">*</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {failureReasons.map((reason) => {
              const Icon = reason.icon;
              return (
                <div key={reason.id} className="relative">
                  <input
                    type="radio"
                    id={reason.id}
                    name="failureReason"
                    value={reason.id}
                    onChange={(e) => setSelectedReason(e.target.value)}
                    className="sr-only"
                  />
                  <label
                    htmlFor={reason.id}
                    className={`block p-3 rounded-lg border-2 cursor-pointer transition-all ${
                      selectedReason === reason.id
                        ? 'border-red-500 bg-red-100'
                        : 'border-gray-200 bg-white hover:border-red-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon
                        className={`text-xl ${
                          selectedReason === reason.id
                            ? 'text-red-600'
                            : 'text-gray-500'
                        }`}
                      />
                      <div>
                        <h4 className="font-bold text-gray-800">
                          {reason.title}
                        </h4>
                        <p className="text-xs text-gray-600">
                          {reason.description}
                        </p>
                      </div>
                    </div>
                  </label>
                </div>
              );
            })}
          </div>
        </div>
        {/* یادداشت تکمیلی */}
        <div className="bg-gray-50 p-3 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <BsTextareaT className="text-lg text-gray-600" />
            <label className="font-bold text-gray-800">یادداشت تکمیلی</label>
          </div>
          <textarea
            rows={4}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full border border-gray-300 px-3 py-2 rounded resize-none focus:ring-gray-500"
            placeholder="توضیحات اضافی در مورد دلیل عدم تکمیل..."
          />
        </div>

        {/* دکمه‌ها */}
        <div className="flex gap-3 mt-2 p-2">
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="flex-1 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-lg disabled:opacity-50"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                در حال ثبت...
              </>
            ) : (
              <>
                <MdCancel />
                ثبت عدم تکمیل
              </>
            )}
          </button>
          <button
            onClick={onClose}
            className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg"
          >
            انصراف
          </button>
        </div>
      </div>
    </div>
  );
};

export default FailedForm;
