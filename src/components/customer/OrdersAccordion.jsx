import React, { useState } from "react";
import {
  FaChevronDown,
  FaChevronUp,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaMoneyBill,
} from "react-icons/fa";
import OrderDetailsModal from "./OrderDetailsModal"; // حتما import کن

const OrdersAccordion = ({ orders = [], onSelect, selectedId, user, currentOrder }) => {
  const [openId, setOpenId] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const toggleAccordion = (id) => {
    if (openId === id) {
      setOpenId(null);
    } else {
      onSelect(id);
      setOpenId(id);
    }
  };

  const handleShowDetails = (order) => {
    setSelectedOrder(order);
  };

  return (
    <>
      <div className="space-y-2">
        {orders.map((order) => (
          <div
            key={order.Id}
            className="border border-gray-300 bg-white rounded shadow-sm"
          >
            <button
              onClick={() => toggleAccordion(order.Id)}
              className="w-full p-3 flex justify-between items-center text-right hover:bg-gray-50 transition-all"
            >
              <div className="flex flex-col text-sm text-gray-800 text-right">
                <span className="font-bold text-blue-800">
                  سفارش #{order.Id}
                </span>

                {order.RequestDate && (
                  <span className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                    <FaCalendarAlt />
                    {new Date(order.RequestDate).toLocaleDateString("fa-IR")}
                  </span>
                )}

                <span className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                  <FaMapMarkerAlt />
                  {typeof order.Address === "string"
                    ? order.Address
                    : "آدرس نامشخص"}
                </span>
              </div>

              <div className="text-gray-500">
                {openId === order.Id ? <FaChevronUp /> : <FaChevronDown />}
              </div>
            </button>

            {openId === order.Id && (
              <div className="bg-gray-50 p-4 text-sm text-right space-y-2 text-gray-700">
                <div>
                  وضعیت سفارش:{" "}
                  <span className="font-semibold text-blue-700">
                    {order.StatusName || "نامشخص"}
                  </span>
                </div>

                {typeof order.TotalPrice === "number" &&
                  order.TotalPrice > 0 && (
                    <div className="flex items-center gap-1">
                      <FaMoneyBill />
                      مبلغ کل:{" "}
                      <span className="font-bold text-green-600">
                        {order.TotalPrice.toLocaleString("fa-IR")} تومان
                      </span>
                    </div>
                  )}

                <button
                  onClick={() => handleShowDetails(order)}
                  className="mt-2 text-blue-600 hover:underline text-sm"
                >
                  مشاهده جزئیات
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* 📦 Modal */}
      <OrderDetailsModal
        isOpen={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
        order={selectedOrder}
        user={user}
        currentOrder={currentOrder}
      />
    </>
  );
};

export default OrdersAccordion;
