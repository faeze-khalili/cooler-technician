// components/customer/OrderDetailsModal.jsx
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3 left-3 text-gray-400 hover:text-red-500 text-xl font-bold"
        >
          ×
        </button>

        <div className="p-6 space-y-6 text-right">
          <h2 className="text-xl font-bold text-blue-800 text-center mb-4">
            جزئیات سفارش #{activeOrder.Id}
          </h2>

          {typeof activeOrder?.Status === "number" && (
            <OrderProgress currentStep={activeOrder.Status} />
          )}

          {activeOrder.AssignedTechnician ? (
            <TechnicianInfo technician={activeOrder.AssignedTechnician} />
          ) : (
            <p className="text-center text-gray-500">
              نصابی هنوز تعیین نشده است.
            </p>
          )}
          <OrderDetails data={activeOrder} />

          {/* User Info */}
          <UserInfo user={user} />
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsModal;
