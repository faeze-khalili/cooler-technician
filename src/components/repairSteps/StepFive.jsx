import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FaArrowRight, FaRedo, FaTag, FaPercent, FaCreditCard } from "react-icons/fa";
import Button from "../button/ButtonCom";
import RulesModal from "../../pages/rules/CustomerPolicyModal";
import {
  sendRequest,
  applyDiscountCode,
  initiatePayment,
  resetRequest,
} from "../../redux/customer/requestSlice";

const StepFive = ({ onPrevious, formData }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const requestSentRef = useRef(false);
 
  const [confirmTerms, setConfirmTerms] = useState(false);
  const [showRules, setShowRules] = useState(false);
  const [requestSuccess, setRequestSuccess] = useState(false);
  const [requestFailed, setRequestFailed] = useState(false);

  const [appliedDiscountCode, setAppliedDiscountCode] = useState("");

  // State های مربوط به کد تخفیف
  const [discountCode, setDiscountCode] = useState("");
  const [discountApplied, setDiscountApplied] = useState(false);
  const [discountLoading, setDiscountLoading] = useState(false);
  const [discountAmount, setDiscountAmount] = useState(0);

  const { loading, error, totalPrice, RequestIds } = useSelector(
    (state) => state.request
  );

  const {
    coolerSelection = [],
    fullAddress = "",
    location = { lat: 0, lng: 0 },
    selectedTimeSlots = [],
    Notes = "",
    ElectricMeterNumber = "",
    DeliveryTimeSlotId = "",
  } = formData || {};

  const submitRequest = () => {
    setRequestFailed(false);
    requestSentRef.current = true;

    dispatch(sendRequest(formData))
      .unwrap()
      .then((res) => {
        toast.success("✅ سفارش با موفقیت ثبت شد");
        setRequestSuccess(true);

        const latestRequestId = res?.RequestId || res?.RequestIds?.[0];
        if (latestRequestId) {
          const expiresAt = Date.now() + 30 * 60 * 1000;
          localStorage.setItem(
            "latestRequestData",
            JSON.stringify({ requestId: latestRequestId, expiresAt })
          );
        }
      })
      .catch((errMsg) => {
        toast.error(errMsg || "❌ خطا در ثبت سفارش");
        setRequestFailed(true);
        requestSentRef.current = false;
      });
  };

  useEffect(() => {
    if (requestSentRef.current) return;
    submitRequest();
  }, [dispatch, formData]);

  const handleRetry = () => {
    dispatch(resetRequest());
    submitRequest();
  };

  const handleApplyDiscount = async () => {
    if (!discountCode.trim()) {
      toast.warning("لطفاً کد تخفیف را وارد کنید");
      return;
    }

    setDiscountLoading(true);
    try {
      const response = await dispatch(
        applyDiscountCode({
          requestIds: RequestIds,
          discountCode: discountCode,
        })
      ).unwrap();
      console.log("Discount response:", response);
      
      const { TotalPrice, DiscountPrice } = response;

      if (DiscountPrice > 0) {
        setDiscountAmount(DiscountPrice);
        setAppliedDiscountCode(discountCode);
        setDiscountApplied(true);
        toast.success(
          `✅ کد تخفیف با موفقیت اعمال شد! تخفیف: ${DiscountPrice.toLocaleString("fa-IR")} ریال`
        );
      } else {
        setDiscountAmount(0);
        setDiscountApplied(false);
        toast.warning("❌ کد تخفیف معتبر نیست یا تخفیفی اعمال نشده.");
      }

      dispatch({ type: "request/updateTotalPrice", payload: TotalPrice });
    } catch (error) {
      toast.error(error?.message || "کد تخفیف معتبر نیست");
    } finally {
      setDiscountLoading(false);
    }
  };

  const handleRemoveDiscount = () => {
    setDiscountCode("");
    setDiscountApplied(false);
    setDiscountAmount(0);
    toast.info("کد تخفیف حذف شد");
  };

  const finalPrice = totalPrice - discountAmount;

  const handlePayment = () => {
    if (!confirmTerms) {
      toast.warning("لطفاً ابتدا قوانین و مقررات را بپذیرید.");
      return;
    }

    if (!RequestIds?.length) {
      toast.error("هیچ سفارش معتبری برای پرداخت وجود ندارد.");
      return;
    }

    dispatch(
      initiatePayment({
        requestIds: RequestIds,
        discountCode: discountApplied ? discountCode : null,
      })
    )
      .unwrap()
      .then(({ paymentUrl }) => {
        toast.success("در حال انتقال به درگاه پرداخت...");
        window.location.href = paymentUrl;
      })
      .catch((err) => {
        toast.error(err || "خطا در پرداخت");
      });
  };

  return (
    <div className="p-4 bg-white max-w-2xl mx-auto shadow-md flex flex-col min-h-screen mb-10">
      <div className="w-full mx-auto pb-32 flex-grow overflow-y-auto">
        {loading ? (
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent mx-auto mb-6"></div>
              <p className="text-blue-600 text-xl font-medium">
                ⏳ در حال پردازش سفارش...
              </p>
              <p className="text-gray-500 text-sm mt-2">لطفاً صبر کنید...</p>
            </div>
          </div>
        ) : requestFailed ? (
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-red-100 max-w-md w-full mx-4">
              <div className="text-center">
                <div className="text-red-500 text-6xl mb-6">❌</div>
                <h3 className="text-2xl font-bold text-red-700 mb-3">
                  خطا در ثبت سفارش
                </h3>
                <p className="text-red-600 mb-6 text-base">
                  {error || "متأسفانه سفارش شما ثبت نشد. لطفاً دوباره تلاش کنید."}
                </p>
                <div className="space-y-3">
                  <Button
                    className="bg-red-600 hover:bg-red-700 text-white w-full py-3"
                    onClick={handleRetry}
                  >
                    <FaRedo className="mr-2" />
                    تلاش مجدد
                  </Button>
                  <button
                    onClick={onPrevious}
                    className="text-gray-600 hover:text-gray-800 underline w-full py-2"
                  >
                    بازگشت به مرحله قبل
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* پیام موفقیت */}
            {requestSuccess && (
              <div className="bg-gradient-to-r from-green-50 to-green-100 border border-green-200 rounded-xl p-2 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="bg-green-500 rounded-full p-1">
                    <span className="text-white text-xs w-4 h-4 flex items-center justify-center">✓</span>
                  </div>
                  <span className="text-green-800 text-xs">سفارش با موفقیت ثبت شد</span>
                </div>
              </div>
            )}

            {/* جزئیات سفارش */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="">
                {coolerSelection.length > 0 ? (
                  <div className="space-y-4">
                    {coolerSelection.map((cooler, index) => (
                      <div
                        key={index}
                        className="bg-gray-50 rounded-xl p-4 border border-gray-200 hover:shadow-sm transition-shadow"
                      >
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3">
                          <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-2 mb-2">
                              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                                {cooler.count} عدد
                              </span>
                              <span className="text-gray-800 text-xs sm:text-base">
                                {cooler.Title} {cooler.SizeTitle || ""}
                              </span>
                            </div>
                            {cooler.selectedServices?.filter((s) => s.Selected).length > 0 && (
                              <div className="flex items-start gap-2 text-sm">
                                <span className="text-green-600 mt-0.5">✓</span>
                                <div className="text-green-700">
                                  <span className="font-medium">خدمات: </span>
                                  <span className="text-xs sm:text-sm">
                                    {cooler.selectedServices
                                      .filter((s) => s.Selected)
                                      .map((s) => `${s.Title} (${s.Quantity || 1}×)`)
                                      .join(", ")}
                                  </span>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-500">اطلاعاتی برای نمایش وجود ندارد.</p>
                  </div>
                )}
              </div>
            </div>

            {/* کد تخفیف */}
           

            {/* صورت‌حساب نهایی */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-600">مبلغ کل:</span>
                  <span className="font-semibold text-gray-800">
                    {typeof totalPrice === "number"
                      ? `${totalPrice.toLocaleString("fa-IR")} ریال`
                      : "۰ ریال"}
                  </span>
                </div>

                {discountApplied && discountAmount > 0 && (
                  <div className="flex justify-between items-center py-2 border-t border-gray-100">
                    <span className="text-green-600 flex items-center gap-2">
                      <FaPercent className="text-sm" />
                      تخفیف:
                    </span>
                    <span className="font-semibold text-green-600">
                      -{discountAmount.toLocaleString("fa-IR")} ریال
                    </span>
                  </div>
                )}

                <div className="border-t border-gray-200 pt-4">
                  <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-4">
                    <div className="flex justify-between items-center">
                      <span className="text-blue-700 font-bold text-lg">مبلغ قابل پرداخت:</span>
                      <span className="text-blue-700 font-bold text-xl">
                        {typeof finalPrice === "number"
                          ? `${finalPrice.toLocaleString("fa-IR")} ریال`
                          : "۰ ریال"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
             <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-2">
                
                {!discountApplied ? (
                  <div className="flex flex-col items-center sm:flex-row gap-3">
                     <FaTag className="text-orange-500" />
                  <p className="text-gray-800 font-medium">کد تخفیف</p>
                    <input
                      type="text"
                      value={discountCode}
                      onChange={(e) => setDiscountCode(e.target.value.toUpperCase())}
                      placeholder="کد تخفیف را وارد کنید"
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      disabled={discountLoading}
                    />
                    <button
                      onClick={handleApplyDiscount}
                      disabled={discountLoading || !discountCode.trim()}
                      className="bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-medium transition-all duration-200 whitespace-nowrap"
                    >
                      {discountLoading ? (
                        <span className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          در حال بررسی...
                        </span>
                      ) : (
                        "اعمال تخفیف"
                      )}
                    </button>
                  </div>
                ) : (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="bg-green-500 rounded-full p-1">
                          <span className="text-white text-xs block w-4 h-4 flex items-center justify-center">✓</span>
                        </div>
                        <div>
                          <span className="text-green-800 font-medium">کد {appliedDiscountCode} اعمال شد</span>
                          <p className="text-green-600 text-sm">
                            تخفیف: {discountAmount.toLocaleString("fa-IR")} ریال
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={handleRemoveDiscount}
                        className="text-red-500 hover:text-red-700 text-sm px-3 py-1 rounded hover:bg-red-50 transition-colors"
                      >
                        حذف
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* قوانین و مقررات */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={confirmTerms}
                  onChange={() => setConfirmTerms(!confirmTerms)}
                  className="w-5 h-5 text-blue-600 focus:ring-2 focus:ring-blue-400 mt-1 rounded border-2 border-gray-300"
                />
                <div className="text-gray-700 text-sm sm:text-base">
                  <p className="leading-relaxed">
                    با ثبت سفارش، شما با{" "}
                    <button
                      className="text-blue-600 underline hover:text-blue-800 font-medium"
                      onClick={() => setShowRules(true)}
                    >
                      قوانین و مقررات
                    </button>{" "}
                    موافقت می‌کنید.
                  </p>
                </div>
              </div>
              
              <RulesModal
                isOpen={showRules}
                onClose={() => setShowRules(false)}
              />
            </div>
          </div>
        )}
      </div>

      {/* دکمه‌های ثابت در پایین */}
      {requestSuccess && (
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-2xl p-4 bg-white flex flex-col gap-3">
            {/* دکمه پرداخت با نمایش مبلغ */}
            <button
              onClick={handlePayment}
              disabled={!confirmTerms || loading}
              className={`
                w-full py-4 px-6 rounded-xl font-bold text-lg flex items-center justify-center
                transition-all duration-200 transform
                ${confirmTerms && !loading
                  ? 'bg-gradient-to-r from-green-50 to-green-100 hover:from-green-200 border-2 border-green-800 hover:to-green-300 text-green-800 shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }
              `}
            >
              <div className="flex items-center justify-center gap-3">
                <FaCreditCard />
                <span>پرداخت</span>
                <span className="font-bold">
                  {typeof finalPrice === "number"
                    ? `${finalPrice.toLocaleString("fa-IR")} ریال`
                    : "۰ ریال"}
                </span>
              </div>
            </button>

            {/* دکمه بازگشت */}
            <button
              onClick={onPrevious}
              className="w-full text-gray-500 hover:text-gray-700 flex items-center justify-center gap-2 py-2 transition-colors"
            >
              <FaArrowRight className="text-sm" />
              <span>مرحله قبل</span>
            </button>
          </div>
      
      )}
    </div>
  );
};

export default StepFive;