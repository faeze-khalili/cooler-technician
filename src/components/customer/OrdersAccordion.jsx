import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import ClipLoader from "react-spinners/ClipLoader";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  FaCalendarAlt,
  FaMoneyBillWave,
  FaListAlt,
  FaUserCheck,
  FaToolbox,
  FaChevronDown,
  FaChevronUp,
  FaInfoCircle,
  FaCreditCard,
  FaFileInvoice,
} from "react-icons/fa";

import { fetchServiceRequestById } from "../../redux/customer/serviceRequestSlice";
import { initiatePayment } from "../../redux/customer/requestSlice";
import OrderProgress from "./OrderProgress";
import OrderTabsModal from "./OrderTabsModal";
import { useNavigate } from "react-router-dom";
import InvoiceWrapper from "./InvoiceWrapper";
import RateModal from "./RateModal";
import RescheduleModal from "./RescheduleModal";
import DiscountCodeModal from "./DiscountCodeModal";

// ✅ InfoRow Component
const InfoRow = ({ icon, label, value }) => (
  <div className="flex items-start gap-2 bg-blue-50 border rounded-xl p-3">
    <div className="text-blue-600 mt-1">{icon}</div>
    <div className="flex flex-col">
      <span className="text-xs text-gray-500">{label}</span>
      <span className="font-semibold text-sm text-blue-900">
        {value || "—"}
      </span>
    </div>
  </div>
);

// ✅ Main Component
const OrdersAccordion = ({ orders = [] }) => {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.request);
  const navigate = useNavigate();
  const [selectedOrderData, setSelectedOrderData] = useState(null);
  const [invoiceOrder, setInvoiceOrder] = useState(null);
  const [loadingDetailsId, setLoadingDetailsId] = useState(null);
  const [loadingInvoiceOrder, setLoadingInvoiceOrder] = useState(null);
  const [openOrderId, setOpenOrderId] = useState(orders[0]?.Id || null);
  const [ratingData, setRatingData] = useState(null);
  const [rescheduleData, setRescheduleData] = useState(null);
   const [discountModalData, setDiscountModalData] = useState(null);
  const [loadingDiscount, setLoadingDiscount] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 600 });
  }, []);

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

  // const handleInvoice = async (orderId) => {
  //   if (!orderId || loadingInvoiceOrder === orderId) return;
  //   setLoadingInvoiceOrder(orderId);
  //   try {
  //     const data = await dispatch(fetchServiceRequestById(orderId)).unwrap();
  //     setInvoiceOrder(data);
  //   } catch {
  //     toast.error("خطا در دریافت اطلاعات فاکتور");
  //   } finally {
  //     setLoadingInvoiceOrder(null);
  //   }
  // };

  const handleInvoice = (orderId) => {
    if (!orderId) return;
    navigate(`/invoice/${orderId}`); // ✅ رفتن به صفحه فاکتور رسمی
  };

  // const handlePayment = async (orderId) => {
  //   if (!orderId) return;
  //   try {
  //     const res = await dispatch(initiatePayment([orderId])).unwrap();
  //     toast.success("در حال انتقال به درگاه پرداخت...");
  //     window.location.href = res.paymentUrl;
  //   } catch {
  //     toast.error("خطا در پرداخت سفارش");
  //   }
  // };

  const toggleAccordion = (orderId) => {
    const willOpen = openOrderId !== orderId;
    setOpenOrderId(willOpen ? orderId : null);
  };

  const handleRateTechnician = (orderId) => {
    if (!orderId) {
      toast.error("شناسه سفارش یافت نشد");
      return;
    }

    setRatingData({
      requestId: orderId,
    });
  };

  const handleReschedule = (orderId) => {
    if (!orderId) {
      toast.error("شناسه سفارش یافت نشد");
      return;
    }

    setRescheduleData({
      requestId: orderId,
    });
  }

  const handleOpenDiscountModal = (order) => {
    setDiscountModalData({
      orderId: order.Id,
      originalPrice: order.TotalPrice
    });
  };

  // ✅ تابع واقعی برای بررسی کد تخفیف با API
  const handleApplyDiscount = async (discountCode) => {
    setLoadingDiscount(true);
    try {
      // اگه API مخصوص validate داری:
      // const result = await dispatch(validateDiscountCode({
      //   requestId: discountModalData.orderId,
      //   discountCode: discountCode
      // })).unwrap();

      // فعلاً از همون initiatePayment استفاده می‌کنیم برای تست
      const result = await dispatch(initiatePayment({
        requestIds: [discountModalData.orderId],
        discountCode: discountCode
      })).unwrap();

      if (result.discountPrice > 0) {
        return {
          success: true,
          discountAmount: result.discountPrice,
          finalPrice: result.totalPrice,
          originalPrice: result.totalPrice + result.discountPrice
        };
      } else {
        return {
          success: false,
          message: "کد تخفیف نامعتبر است یا قابل اعمال نیست"
        };
      }
    } catch (error) {
      return {
        success: false,
        message: error || "خطا در بررسی کد تخفیف"
      };
    } finally {
      setLoadingDiscount(false);
    }
  };

  // ✅ تابع پرداخت با کد تخفیف
  const handlePaymentWithDiscount = async (result) => {
    if (!result || !discountModalData) return;
    
    try {
      // اگه قبلاً کد تخفیف تست شده و معتبر بوده، مستقیماً redirect کن
      if (result.discountCode && result.discountAmount > 0) {
        // فرض می‌کنیم که در handleApplyDiscount قبلاً URL دریافت شده
        // پس باید URL رو ذخیره کنی یا دوباره API کال کنی
        const paymentResult = await dispatch(initiatePayment({
          requestIds: [discountModalData.orderId],
          discountCode: result.discountCode
        })).unwrap();
        
        toast.success("در حال انتقال به درگاه پرداخت...");
        window.location.href = paymentResult.paymentUrl;
      } else {
        // بدون کد تخفیف
        const paymentResult = await dispatch(initiatePayment({
          requestIds: [discountModalData.orderId],
          discountCode: null
        })).unwrap();
        
        toast.success("در حال انتقال به درگاه پرداخت...");
        window.location.href = paymentResult.paymentUrl;
      }
    } catch (error) {
      toast.error("خطا در پرداخت سفارش");
    } finally {
      setDiscountModalData(null);
    }
  };

  const handlePayment = async (orderId) => {
    if (!orderId) return;
    const order = orders.find(o => o.Id === orderId);
    if (!order) return;
    
    // باز کردن مودال تخفیف
    handleOpenDiscountModal(order);
  };



  return (
    <div className="space-y-4">
      {orders.map((order) => {
        const isOpen = openOrderId === order.Id;
        const isUnpaid =
          order.PaymentStatus?.Id === 1 ||
          order.PaymentStatus?.Title === "پرداخت نشده";

        return (
          <div
            key={order.Id}
            data-aos="fade-up"
            className="rounded-2xl border border-gray-200 bg-white shadow transition overflow-hidden"
          >
            <button
              onClick={() => toggleAccordion(order.Id)}
              className="w-full flex items-center justify-between p-5 bg-blue-50 hover:bg-blue-100 text-blue-800 font-semibold text-right rounded-t-2xl"
            >
              <div className="flex flex-col text-right">
                <span className="text-md">سفارش شماره {order.Id}</span>
                <span className="text-sm text-blue-600 flex items-center gap-1">
                  <FaCalendarAlt />
                  {new Date(order.RequestDate).toLocaleDateString("fa-IR")}
                </span>
              </div>
              {isOpen ? <FaChevronUp size={18} /> : <FaChevronDown size={18} />}
            </button>

            {isOpen && (
              <div className="p-5 space-y-4 bg-white">
                <OrderProgress
                  currentStep={order.Status?.Id || 0}
                  statusTitle={order.Status?.Title}
                />

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                  <InfoRow
                    icon={<FaListAlt />}
                    label="وضعیت"
                    value={order.Status?.Title}
                  />
                  <InfoRow
                    icon={<FaMoneyBillWave />}
                    label="مبلغ کل"
                    value={`${order.TotalPrice?.toLocaleString("fa-IR")} ریال`}
                  />
                  <InfoRow
                    icon={<FaUserCheck />}
                    label="وضعیت پرداخت"
                    value={order.PaymentStatus?.Title}
                  />
                  <InfoRow
                    icon={<FaToolbox />}
                    label="تعداد اقلام"
                    value={order.ItemsCount}
                  />
                </div>

                <div className="bg-blue-50 border rounded-xl p-4">
                  <div className="text-sm font-semibold text-blue-800 mb-2 flex items-center gap-1">
                    <FaToolbox /> اقلام سفارش:
                  </div>
                  {order.RequestSummery?.length > 0 ? (
                    <ul className="space-y-2">
                      {order.RequestSummery.map((item, index) => (
                        <li
                          key={index}
                          className="border p-3 rounded-md bg-white shadow-sm"
                        >
                          <div className="font-bold text-sm text-blue-700">
                            {item.CoolerUnitTitle} × {item.CoolerUnitCount}
                          </div>
                          {item.Service?.length > 0 && (
                            <ul className="pl-4 mt-2 text-xs text-gray-600">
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
                    <p className="text-gray-400 text-xs">
                      اطلاعات اقلام ثبت نشده است
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap justify-end gap-3 pt-2">
                 
                  <button
                    onClick={() => handleShowDetails(order.Id)}
                    disabled={loadingDetailsId === order.Id}
                    className="px-4 py-2 rounded-lg border border-blue-800 text-blue-800 hover:bg-blue-50 transition flex items-center gap-2"
                  >
                    {loadingDetailsId === order.Id ? (
                      <ClipLoader size={16} color="#2563EB" />
                    ) : (
                      <>
                        <FaInfoCircle /> مشاهده جزئیات
                      </>
                    )}
                  </button>

                  {order.PaymentStatus?.Id === 1 ||
                  order.PaymentStatus?.Id === 0 ||
                  order.PaymentStatus?.Id === 2 ||
                  order.PaymentStatus?.Id === 5 ? (
                    // پرداخت نشده ➤ نمایش دکمه پرداخت
                    <button
                      onClick={() => handlePayment(order.Id)}
                      disabled={loading}
                      className="px-4 py-2 rounded-lg border border-secondary text-secondary hover:bg-green-200 transition flex items-center gap-2"
                    >
                      <FaCreditCard /> پرداخت سفارش
                    </button>
                  ) : order.PaymentStatus?.Id === 3 ? (
                    // پرداخت شده ➤ نمایش دکمه صدور فاکتور
                    <button
                      onClick={() => handleInvoice(order.Id)}
                      disabled={loadingInvoiceOrder === order.Id}
                      className="px-4 py-2 rounded-lg border border-blue-800 text-blue-800 hover:bg-blue-50 transition flex items-center gap-2"
                    >
                      {loadingInvoiceOrder === order.Id ? (
                        <ClipLoader size={16} color="#2563EB" />
                      ) : (
                        <>
                          <FaFileInvoice /> صدور فاکتور
                        </>
                      )}
                    </button>
                  ) : null}

                  {order.Status?.Id === 5 && (
                    <button
                      onClick={() => handleRateTechnician(order.Id)}
                      className="px-4 py-2 rounded-lg border border-yellow-600 text-yellow-700 hover:bg-yellow-100 transition flex items-center gap-2"
                    >
                      <FaUserCheck /> ثبت امتیاز
                    </button>
                  )}
                  {order.Status?.Id === 4 && (
                    <button
                      onClick={() => handleReschedule(order.Id)}
                      className="px-4 py-2 rounded-lg border border-red-600 text-red-700 hover:bg-yellow-100 transition flex items-center gap-2"
                    >
                      <FaUserCheck /> تعیین زمان دوباره تحویل
                    </button>
                  )}

                </div>
              </div>
            )}
          </div>
        );
      })}

      <OrderTabsModal
        isOpen={!!selectedOrderData}
        onClose={() => setSelectedOrderData(null)}
        orderInfo={selectedOrderData}
      />
      {ratingData && (
        <RateModal
          isOpen={!!ratingData}
          onClose={() => setRatingData(null)}
          requestId={ratingData.requestId}
        />
      )}
      {rescheduleData && (
        <RescheduleModal
          isOpen={!!rescheduleData}
          onClose={() => setRescheduleData(null)}
          requestId={rescheduleData.requestId}
        />
      )}  

       <DiscountCodeModal
        isOpen={!!discountModalData}
        onClose={(result) => {
          if (result) {
            handlePaymentWithDiscount(result);
          } else {
            setDiscountModalData(null);
          }
        }}
        onApplyDiscount={handleApplyDiscount}
        originalPrice={discountModalData?.originalPrice}
        loading={loadingDiscount}
      />
    </div>
  );
};

export default OrdersAccordion;
