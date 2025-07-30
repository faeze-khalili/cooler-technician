import React, { useState } from "react";
import { MdClose, MdPersonOff } from "react-icons/md";
import { IoCheckmarkDoneOutline } from "react-icons/io5";

import DeliveryConfirmModal from "./DeliveryConfirmModal";
import CustomerNotPresentModal from "./CustomerNotPresentModal";

const DeliveryStatusModal = ({ requestId, onClose, onSuccess }) => {
  const [currentStep, setCurrentStep] = useState("select");

  const handleStepChange = (step) => setCurrentStep(step);
  const handleBack = () => setCurrentStep("select");

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg mx-auto bg-white rounded-2xl shadow-2xl transition-transform transform-gpu scale-100"
        onClick={(e) => e.stopPropagation()}
      >
        {currentStep === "select" && (
          <DeliverySelector
            requestId={requestId}
            onClose={onClose}
            onSelectDelivered={() => handleStepChange("delivered")}
            onSelectNotDelivered={() => handleStepChange("not-delivered")}
          />
        )}

        {currentStep === "delivered" && (
          <DeliveryConfirmModal
            requestId={requestId}
            onClose={onClose}
            onBack={handleBack}
            onSuccess={onSuccess}
          />
        )}

        {currentStep === "not-delivered" && (
          <CustomerNotPresentModal
            requestId={requestId}
            onClose={onClose}
            onBack={handleBack}
            onSuccess={onSuccess}
          />
        )}
      </div>
    </div>
  );
};

const DeliverySelector = ({ requestId, onClose, onSelectDelivered, onSelectNotDelivered }) => (
  <>
    <div className="relative bg-gradient-to-r from-blue-900 to-blue-800 px-6 py-4 rounded-t-2xl">
      <button
        onClick={onClose}
        className="absolute top-4 left-4 p-2 text-white/80 hover:text-white hover:bg-white/20 rounded-full transition-all duration-200"
      >
        <MdClose className="w-5 h-5" />
      </button>

      <div className="text-center text-white pt-2">
        <h4 className="text-xl font-bold mb-1">وضعیت تحویل سفارش</h4>
        <p className="text-white/80 text-sm">
          شماره سفارش: <span className="font-mono font-bold">{requestId}</span>
        </p>
      </div>
    </div>

    <div className="p-6 space-y-4 font-iranyekan">
      <p className="text-center text-gray-600 mb-6">
        وضعیت تحویل این سفارش را انتخاب کنید:
      </p>

      <button
        onClick={onSelectDelivered}
        className="w-full p-6 bg-gradient-to-r from-emerald-50 to-green-50 hover:from-emerald-100 hover:to-green-100 border-2 border-emerald-200 hover:border-emerald-300 rounded-2xl transition-all duration-200 transform hover:scale-[1.02] group"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-emerald-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
              <IoCheckmarkDoneOutline className="w-7 h-7 text-white" />
            </div>
            <div className="text-right">
              <h5 className="text-lg font-bold text-emerald-700 mb-1">تحویل موفق</h5>
              <p className="text-sm text-emerald-600">سفارش با موفقیت به مشتری تحویل داده شد</p>
            </div>
          </div>
          <div className="w-6 h-6 border-2 border-emerald-400 rounded-full flex items-center justify-center group-hover:bg-emerald-400 transition-colors duration-200">
            <div className="w-2 h-2 bg-emerald-400 rounded-full group-hover:bg-white"></div>
          </div>
        </div>
      </button>

      <button
        onClick={onSelectNotDelivered}
        className="w-full p-6 bg-gradient-to-r from-orange-50 to-red-50 hover:from-orange-100 hover:to-red-100 border-2 border-orange-200 hover:border-orange-300 rounded-2xl transition-all duration-200 transform hover:scale-[1.02] group"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-orange-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
              <MdPersonOff className="w-7 h-7 text-white" />
            </div>
            <div className="text-right">
              <h5 className="text-lg font-bold text-orange-700 mb-1">عدم تحویل</h5>
              <p className="text-sm text-orange-600">مشتری در محل نبود یا مشکلی پیش آمد</p>
            </div>
          </div>
          <div className="w-6 h-6 border-2 border-orange-400 rounded-full flex items-center justify-center group-hover:bg-orange-400 transition-colors duration-200">
            <div className="w-2 h-2 bg-orange-400 rounded-full group-hover:bg-white"></div>
          </div>
        </div>
      </button>
    </div>
  </>
);

export default DeliveryStatusModal;
