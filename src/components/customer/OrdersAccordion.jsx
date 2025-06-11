import React, { useState, memo, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import ClipLoader from "react-spinners/ClipLoader";
import { fetchServiceRequestById } from "../../redux/customer/serviceRequestSlice";
import { initiatePayment } from "../../redux/customer/requestSlice";
import OrderProgress from "./OrderProgress";
import OrderTabsModal from "./OrderTabsModal";
import {
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaMoneyBill,
  FaClipboardList,
  FaUser,
  FaTools,
} from "react-icons/fa";

const OrdersAccordion = ({ orders = [] }) => {
  const dispatch = useDispatch();
  const { loading } = useSelector((s) => s.request);

  const [loadingDetailsId, setLoadingDetailsId] = useState(null);
  const [selectedOrderData, setSelectedOrderData] = useState(null);

  const handleShowDetails = async (orderId) => {
    if (!orderId || loadingDetailsId === orderId) return;
    setLoadingDetailsId(orderId);
    try {
      const data = await dispatch(fetchServiceRequestById(orderId)).unwrap();
      setSelectedOrderData(data);
    } catch {
      toast.error("خطا در دریافت جزئیات سفارش");
    } finally {
      setLoadingDetailsId(null);
    }
  };

  const handlePayment = async (orderId) => {
    if (!orderId) return;
    try {
      const res = await dispatch(initiatePayment([orderId])).unwrap();
      toast.success("در حال انتقال به درگاه پرداخت...");
      window.location.href = res.paymentUrl;
    } catch {
      toast.error("خطا در پرداخت سفارش");
    }
  };

  const closeModal = () => setSelectedOrderData(null);

  const renderRow = useCallback(
    (order) => (
      <OrderRow
        key={order.Id}
        order={order}
        loadingDetailsId={loadingDetailsId}
        onShowDetails={handleShowDetails}
        onPayment={handlePayment}
        globalLoading={loading}
      />
    ),
    [loadingDetailsId, loading]
  );

  return (
    <div className="space-y-8">
      {orders.map(renderRow)}

      <OrderTabsModal
        isOpen={!!selectedOrderData}
        onClose={closeModal}
        orderInfo={selectedOrderData}
      />
    </div>
  );
};

const OrderRow = memo(
  ({
    order,
    loadingDetailsId,
    onShowDetails,
    onPayment,
    globalLoading,
  }) => {
    const isUnpaid =
      order.PaymentStatus?.Id === 1 ||
      order.PaymentStatus?.Title === "پرداخت نشده";

    return (
      <div className="rounded-2xl border bg-white p-6 shadow-lg hover:shadow-xl transition">
        <div className="flex justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-blue-700">
              سفارش شماره {order.Id}
            </h2>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <FaCalendarAlt />
              {new Date(order.RequestDate).toLocaleDateString("fa-IR")}
            </div>
          </div>
          <div className="flex items-start gap-2 text-sm text-blue-900 max-w-md">
            <FaMapMarkerAlt />
            {order.Address || "آدرس نامشخص"}
          </div>
        </div>

        <div className="mb-5">
          <OrderProgress
            currentStep={order.Status?.Id || 0}
            statusTitle={order.Status?.Title}
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs text-gray-700 mb-4">
          <InfoRow icon={<FaClipboardList />} label="وضعیت" value={order.Status?.Title} />
          <InfoRow icon={<FaMoneyBill />} label="مبلغ" value={`${order.TotalPrice?.toLocaleString("fa-IR")} ریال`} />
          <InfoRow icon={<FaUser />} label="پرداخت" value={order.PaymentStatus?.Title} />
          <InfoRow icon={<FaTools />} label="اقلام" value={order.ItemsCount} />
        </div>

        <div className="flex flex-wrap justify-center gap-3 mt-4">
          <button
            onClick={() => onShowDetails(order.Id)}
            disabled={loadingDetailsId === order.Id}
            className={`px-4 py-2 rounded-lg text-blue-600 border transition ${
              loadingDetailsId === order.Id ? "opacity-60" : ""
            }`}
          >
            {loadingDetailsId === order.Id && (
              <ClipLoader size={16} color="#2563EB" />
            )}
            {loadingDetailsId === order.Id
              ? "در حال دریافت..."
              : "مشاهده جزئیات سفارش"}
          </button>

          {isUnpaid && (
            <button
              onClick={() => onPayment(order.Id)}
              disabled={globalLoading}
              className="px-4 py-2 rounded-lg bg-green-600 text-white disabled:opacity-50"
            >
              {globalLoading ? "در حال انتقال..." : "پرداخت سفارش"}
            </button>
          )}
        </div>
      </div>
    );
  }
);

const InfoRow = ({ icon, label, value }) => (
  <div className="flex items-start gap-3 bg-blue-50/30 rounded-xl p-3">
    <div>{icon}</div>
    <div className="flex flex-col">
      <span className="text-xs text-gray-500">{label}</span>
      <span className="font-semibold text-sm">{value || "—"}</span>
    </div>
  </div>
);

export default OrdersAccordion;
