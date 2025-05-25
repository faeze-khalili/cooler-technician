import React from "react";
import OrderProgress from "./OrderProgress";
import TechnicianInfo from "./TechnesianInfo";
import UserInfo from "./UserInfo";
import OrderDetails from "./OrderDetails";

const OrderDetailsModal = ({ isOpen, onClose, order, user, currentOrder }) => {
  if (!isOpen || !order) return null;
  const activeOrder = currentOrder || order;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto relative mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* دکمه بستن */}
        <button
          onClick={onClose}
          className="absolute top-3 left-3 text-gray-500 hover:text-red-500 text-xl font-bold"
        >
          ×
        </button>

        <div className="p-6 space-y-6 text-right">
          {/* عنوان */}
          <h2 className="text-2xl font-bold text-blue-800 text-center">
            جزئیات سفارش #{activeOrder.Id}
          </h2>

          {/* نوار وضعیت سفارش */}
          {typeof activeOrder?.Status?.Id === "number" && (
            <div className="mt-4">
              <OrderProgress currentStep={activeOrder.Status.Id} />
            </div>
          )}

          {/* کد تحویل */}
          {activeOrder.DeliveryConfirmationCode && (
            <div className="text-center mt-4">
              <span className="inline-block bg-blue-100 text-blue-700 text-sm font-semibold px-4 py-2 rounded-full shadow-sm border border-blue-200">
                کد تحویل: {activeOrder.DeliveryConfirmationCode}
              </span>
            </div>
          )}

          {/* اطلاعات نصاب */}
          {activeOrder.TechnicianInfo ? (
            <TechnicianInfo technician={activeOrder.TechnicianInfo} />
          ) : (
            <div className="text-sm text-center text-gray-500">
              نصابی هنوز تعیین نشده است.
            </div>
          )}

          {/* اطلاعات سفارش */}
          <OrderDetails data={activeOrder} />

          {/* اطلاعات کاربر */}
          <UserInfo user={user} />
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsModal;
