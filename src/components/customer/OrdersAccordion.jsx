import React, { useState, useCallback, memo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import ClipLoader from "react-spinners/ClipLoader";
import {
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaMoneyBill,
  FaClipboardList,
  FaUser,
  FaTools,
} from "react-icons/fa";

import { fetchServiceRequestById } from "../../redux/customer/serviceRequestSlice";
import { initiatePayment } from "../../redux/customer/requestSlice";
import OrderProgress from "./OrderProgress";
import OrderTabsModal from "./OrderTabsModal";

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
  ({ order, loadingDetailsId, onShowDetails, onPayment, globalLoading }) => {
    const isUnpaid =
      order.PaymentStatus?.Id === 1 ||
      order.PaymentStatus?.Title === "پرداخت نشده";

    return (
      <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-md hover:shadow-lg transition">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl font-bold text-blue-700 mb-1">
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

        {/* Progress */}
        <div className="mb-5">
          <OrderProgress
            currentStep={order.Status?.Id || 0}
            statusTitle={order.Status?.Title}
          />
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs text-gray-700 mb-4">
          <InfoRow icon={<FaClipboardList />} label="وضعیت" value={order.Status?.Title} />
          <InfoRow icon={<FaMoneyBill />} label="مبلغ کل" value={`${order.TotalPrice?.toLocaleString("fa-IR")} ریال`} />
          <InfoRow icon={<FaUser />} label="وضعیت پرداخت" value={order.PaymentStatus?.Title} />
          <InfoRow icon={<FaTools />} label="تعداد اقلام" value={order.ItemsCount} />
        </div>

        {/* Items Display */}
        <div className="bg-gray-50 border rounded-xl p-4 mb-4">
          <div className="text-sm font-semibold text-blue-800 mb-2 flex items-center gap-1">
            <FaTools /> اقلام سفارش:
          </div>
          {order.RequestSummery?.length > 0 ? (
            <ul className="space-y-2">
              {order.RequestSummery.map((item, index) => (
                <li key={index} className="border p-3 rounded-md bg-white shadow-sm">
                  <div className="font-bold text-sm text-blue-700">
                    {item.CoolerUnitTitle} × {item.CoolerUnitCount}
                  </div>
                  {item.Service?.length > 0 && (
                    <ul className="pl-4 list-disc mt-2 text-xs text-gray-600">
                      {item.Service.map((srv, i) => (
                        <li key={i}>
                          {srv.ServiceTitle} × {srv.ServiceCount}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-400 text-xs">اطلاعات اقلام ثبت نشده است</p>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-wrap justify-center gap-3 mt-4">
          <button
            onClick={() => onShowDetails(order.Id)}
            disabled={loadingDetailsId === order.Id}
            className={`px-4 py-2 rounded-lg border text-blue-600 hover:bg-blue-50 transition ${
              loadingDetailsId === order.Id ? "opacity-60" : ""
            }`}
          >
            {loadingDetailsId === order.Id ? (
              <ClipLoader size={16} color="#2563EB" />
            ) : (
              "مشاهده جزئیات سفارش"
            )}
          </button>

          {isUnpaid && (
            <button
              onClick={() => onPayment(order.Id)}
              disabled={globalLoading}
              className="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white transition disabled:opacity-50"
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
    <div className="text-blue-600">{icon}</div>
    <div className="flex flex-col">
      <span className="text-xs text-gray-500">{label}</span>
      <span className="font-semibold text-sm">{value || "—"}</span>
    </div>
  </div>
);

export default OrdersAccordion;
