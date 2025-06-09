import React, { useState, useEffect } from "react";
import {
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaMoneyBill,
  FaClipboardList,
  FaUser,
  FaTools,
} from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { fetchServiceRequestById } from "../../redux/customer/serviceRequestSlice";
import { initiatePayment } from "../../redux/customer/requestSlice";
import { toast } from "react-toastify";
import OrderProgress from "./OrderProgress";
import OrderTabsModal from "./OrderTabsModal";

const OrdersAccordion = ({ orders = [], user }) => {
  const dispatch = useDispatch();
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const orderDetails = useSelector((state) => state.serviceRequest.detail);
  const { loading } = useSelector((state) => state.request);

  const handleShowDetails = async (orderId) => {
    try {
      await dispatch(fetchServiceRequestById(orderId)).unwrap();
      setSelectedOrderId(orderId);
    } catch (err) {
      toast.error(err);
    }
  };

  
  const handlePayment = async (orderId) => {
    if (!orderId) {
      toast.error("شناسه سفارش معتبر نیست.");
      return;
    }

    try {
      const result = await dispatch(initiatePayment([orderId])).unwrap();
      toast.success("در حال انتقال به درگاه پرداخت...");
      window.location.href = result.paymentUrl;
    } catch (err) {
      const errorMessage =
        typeof err === "string"
          ? err
          : err?.response?.data?.Message ||
            err?.response?.data?.message ||
            err?.message ||
            "پرداخت انجام نشد. لطفاً دوباره تلاش کنید.";
      toast.error(errorMessage);
    }
  };

  useEffect(() => {
    document.body.style.overflow = selectedOrderId ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [selectedOrderId]);

  return (
    <div className="space-y-8">
      {orders.map((order) => {
        const isUnpaid =
          order.PaymentStatus?.Id === 1 ||
          order.PaymentStatus?.Title === "پرداخت نشده";

        return (
          <div
            key={order.Id}
            className="rounded-2xl border border-gray-200 bg-white p-6 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            {/* هدر سفارش */}
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6">
              <div>
                <h2 className="text-xl font-bold text-blue-700">
                  سفارش شماره {order.Id}
                </h2>
                <div className="flex items-center gap-2 text-sm text-gray-500 mt-2">
                  <FaCalendarAlt className="text-gray-400" />
                  {new Date(order.RequestDate).toLocaleDateString("fa-IR")}
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-600 max-w-md truncate">
                <FaMapMarkerAlt className="text-blue-500" />
                <span>{order.Address || "آدرس نامشخص"}</span>
              </div>
            </div>

            {/* نوار وضعیت */}
            <div className="mb-5">
              <OrderProgress currentStep={order.Status?.Id || 0} />
            </div>

            {/* اطلاعات کلی سفارش */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs text-gray-700 mb-4">
              <InfoRow
                icon={<FaClipboardList className="text-blue-800 text-base" />}
                label="وضعیت سفارش"
                value={order.Status?.Title || "نامشخص"}
              />
              <InfoRow
                icon={<FaMoneyBill className="text-blue-800 text-base" />}
                label="مبلغ کل"
                value={
                  order.TotalPrice
                    ? `${order.TotalPrice.toLocaleString("fa-IR")} ریال`
                    : "۰"
                }
              />
              <InfoRow
                icon={<FaUser className="text-blue-800 text-base" />}
                label="وضعیت پرداخت"
                value={order.PaymentStatus?.Title || "نامشخص"}
              />
              <InfoRow
                icon={<FaTools className="text-blue-800 text-base" />}
                label="تعداد اقلام"
                value={order.ItemsCount ?? 0}
              />
            </div>

            {/* دکمه‌ها */}
            <div className="flex flex-wrap justify-center items-center gap-3 mt-4">
              <button
                onClick={() => handleShowDetails(order.Id)}
                className="px-4 py-2 rounded-lg text-blue-600 border border-blue-500 hover:bg-blue-50 transition-all duration-200 text-sm font-medium"
              >
                مشاهده جزئیات سفارش
              </button>

              <button
                onClick={() => handleShowDetails(order.Id)}
                className="px-4 py-2 rounded-lg text-blue-600 border border-blue-500 hover:bg-blue-50 transition-all duration-200 text-sm font-medium"
              >
                اطلاعات نصاب
              </button>

              {/* دکمه پرداخت */}
              {isUnpaid && (
                <button
                  onClick={() => handlePayment(order.Id)}
                  disabled={loading}
                  className="px-4 py-2 rounded-lg text-white bg-green-600 hover:bg-green-700 transition-all duration-200 text-sm font-medium disabled:opacity-50"
                >
                  {loading ? "در حال انتقال..." : "پرداخت سفارش"}
                </button>
              )}
            </div>

            {/* نمایش مودال تب‌ها */}
            <OrderTabsModal
              isOpen={selectedOrderId === order.Id}
              onClose={() => setSelectedOrderId(null)}
              orderInfo={orderDetails}
            />
          </div>
        );
      })}
    </div>
  );
};

const InfoRow = ({ icon, label, value }) => (
  <div className="flex items-start gap-3 bg-blue-50/30 rounded-xl p-4 shadow-sm hover:shadow-md transition">
    <div className="mt-1">{icon}</div>
    <div className="flex flex-col">
      <span className="text-xs text-gray-500">{label}</span>
      <span className="text-sm font-semibold text-gray-800">{value}</span>
    </div>
  </div>
);

export default OrdersAccordion;
