import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrders } from "../../redux/slices/ordersSlice";
import { fetchInventory } from "../../redux/slices/inventorySlice";

import Button from "devextreme-react/button";
import InstallationFormWithItems from "./InstallationFormWithItems";

// آیکون‌ها
import { FaUser, FaMapMarkerAlt, FaCalendarAlt } from "react-icons/fa";

const OrdersWithInstallation = () => {
  const token = localStorage.getItem("accessToken");
  const dispatch = useDispatch();
  const { orders } = useSelector((state) => state.orders);
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  useEffect(() => {
    dispatch(fetchOrders(token));
    dispatch(fetchInventory());
  }, [dispatch, token]);

  const toggleForm = (orderId) => {
    setSelectedOrderId((prev) => (prev === orderId ? null : orderId));
  };

  return (
    <div className="max-w-screen-xl mx-auto px-2 lg:px-4 py-8">
      <h2 className="text-3xl font-bold mb-8 text-gray-800 border-b-2 pb-2 flex items-center gap-2">
        <FaUser className="text-blue-600" />
        لیست سفارشات 
      </h2>

      {orders.length === 0 && (
        <p className="text-center text-gray-500 text-lg mt-8">
          سفارشی برای نصب موجود نیست!
        </p>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
        {orders.map((order) => (
          <div
            key={order.Id}
            className="bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300"
          >
            <div className="p-5 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-800 mb-1 flex items-center gap-2">
                  <FaUser className="text-blue-500" />
                  {order.CustomerName}
                </h3>
                <p className="text-sm text-gray-500 flex items-center gap-2">
                  <FaMapMarkerAlt className="text-gray-400" />
                  آدرس: {order.Address}
                </p>
                <p className="text-sm text-gray-400 mt-1 flex items-center gap-2">
                  <FaCalendarAlt className="text-gray-400" />
                  تاریخ سفارش:{" "}
                  {new Date(order.RequestDate).toLocaleDateString("fa-IR")}
                </p>
              </div>
              <div className="flex-shrink-0">
                <Button
                  text={selectedOrderId === order.Id ? "بستن فرم" : "ثبت نصب"}
                  type="default"
                  stylingMode="contained"
                  className={`w-32 transition-all duration-300 ${
                    selectedOrderId === order.Id
                      ? "bg-red-500 hover:bg-red-600"
                      : "bg-green-500 hover:bg-green-600"
                  } text-white font-bold`}
                  onClick={() => toggleForm(order.Id)}
                />
              </div>
            </div>

            {selectedOrderId === order.Id && (
              <div className="p-2 bg-gray-50 rounded-b-2xl border-t">
                <InstallationFormWithItems
                  token={token}
                  requestId={order.Id}
                  onClose={() => setSelectedOrderId(null)}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrdersWithInstallation;
