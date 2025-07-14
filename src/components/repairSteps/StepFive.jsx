// import React, { useEffect, useRef, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";
// import { FaArrowRight, FaRedo } from "react-icons/fa";
// import Button from "../button/ButtonCom";
// import RulesModal from "../../pages/rules/CustomerPolicyModal";
// import {
//   sendRequest,
//   initiatePayment,
//   resetRequest,
// } from "../../redux/customer/requestSlice";

// const StepFive = ({ onPrevious, formData }) => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const requestSentRef = useRef(false);

//   const [confirmTerms, setConfirmTerms] = useState(false);
//   const [showRules, setShowRules] = useState(false);
//   const [requestSuccess, setRequestSuccess] = useState(false);
//   const [requestFailed, setRequestFailed] = useState(false);

//   const { loading, error, totalPrice, RequestIds } = useSelector(
//     (state) => state.request
//   );

//   const {
//     coolerSelection = [],
//     fullAddress = "",
//     location = { lat: 0, lng: 0 },
//     selectedTimeSlots = [],
//     Notes = "",
//     ElectricMeterNumber = "",
//     DeliveryTimeSlotId = "",
//   } = formData || {};

//   console.log("formData", formData);

//   const submitRequest = () => {
//     setRequestFailed(false);
//     requestSentRef.current = true;

//     dispatch(sendRequest(formData))
//       .unwrap()
//       .then((res) => {
//         toast.success("✅ سفارش با موفقیت ثبت شد");
//         setRequestSuccess(true);

//         const latestRequestId = res?.RequestId || res?.RequestIds?.[0];
//         if (latestRequestId) {
//           const expiresAt = Date.now() + 30 * 60 * 1000;
//           localStorage.setItem(
//             "latestRequestData",
//             JSON.stringify({ requestId: latestRequestId, expiresAt })
//           );
//         }
//       })
//       .catch((errMsg) => {
//         toast.error(errMsg || "❌ خطا در ثبت سفارش");
//         setRequestFailed(true);
//         requestSentRef.current = false;
//       });
//   };

//   useEffect(() => {
//     if (requestSentRef.current) return;
//     submitRequest();
//   }, [dispatch, formData]);

//   const handleRetry = () => {
//     dispatch(resetRequest());
//     submitRequest();
//   };

//   const handlePayment = () => {
//     if (!confirmTerms) {
//       toast.warning("لطفاً ابتدا قوانین و مقررات را بپذیرید.");
//       return;
//     }

//     if (!RequestIds?.length) {
//       toast.error("هیچ سفارش معتبری برای پرداخت وجود ندارد.");
//       return;
//     }

//     dispatch(initiatePayment(RequestIds))
//       .unwrap()
//       .then(({ paymentUrl }) => {
//         toast.success("در حال انتقال به درگاه پرداخت...");
//         window.location.href = paymentUrl;
//       })
//       .catch((err) => {
//         toast.error(err || "خطا در پرداخت");
//       });
//   };

//   return (
//     <div className="p-6 bg-white max-w-xl mx-auto shadow-2xl flex flex-col h-screen pb-32">
//       <div className="flex-grow overflow-y-auto">
//         {loading ? (
//           <div className="text-center py-8">
//             <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
//             <p className="text-blue-500 text-lg">⏳ در حال پردازش سفارش...</p>
//             <p className="text-gray-500 text-sm mt-2">لطفاً صبر کنید...</p>
//           </div>
//         ) : requestFailed ? (
//           <div className="text-center py-8">
//             <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-4">
//               <div className="text-red-500 text-5xl mb-4">❌</div>
//               <h3 className="text-xl font-bold text-red-700 mb-2">
//                 خطا در ثبت سفارش
//               </h3>
//               <p className="text-red-600 mb-4">
//                 {error || "متأسفانه سفارش شما ثبت نشد. لطفاً دوباره تلاش کنید."}
//               </p>
//               <div className="flex flex-col gap-3">
//                 <Button
//                   className="bg-red-600 hover:bg-red-700 text-white"
//                   onClick={handleRetry}
//                 >
//                   <FaRedo className="mr-2" />
//                   تلاش مجدد
//                 </Button>
//                 <button
//                   onClick={onPrevious}
//                   className="text-gray-600 hover:text-gray-800 underline"
//                 >
//                   بازگشت به مرحله قبل
//                 </button>
//               </div>
//             </div>
//           </div>
//         ) : (
//           <>
//             {/* جزئیات سفارش */}
//             <div className="mb-6 p-5 bg-white rounded-xl shadow-md border border-gray-200">
//               <h3 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">
//                 🧾 جزئیات سفارش
//               </h3>
//               {coolerSelection.length > 0 ? (
//                 <ul className="space-y-3">
//                   {coolerSelection.map((cooler, index) => (
//                     <li
//                       key={index}
//                       className="flex justify-between items-start text-gray-700"
//                     >
//                       <div className="flex flex-col">
//                         <span className="font-medium">
//                           {cooler.count} عدد{" "}
//                           <span className="text-blue-600">
//                             {cooler.Title} {cooler.SizeTitle || ""}
//                           </span>
//                         </span>
//                         <span className="text-sm text-gray-500 mt-0.5">
//                           برند: {cooler.Brand || "نامشخص"}
//                         </span>
//                       </div>
//                       <div className="text-green-600 font-semibold whitespace-nowrap">
//                         + خدمات:{" "}
//                         {cooler.selectedServices
//                           .filter((s) => s.Selected)
//                           .map((s) => s.Title)
//                           .join(", ")}
//                       </div>
//                     </li>
//                   ))}
//                 </ul>
//               ) : (
//                 <p className="text-gray-500 text-sm text-center">
//                   اطلاعاتی برای نمایش وجود ندارد.
//                 </p>
//               )}
//             </div>

//             {/* مبلغ کل */}
//             <div className="mb-6 p-4 bg-gray-100 rounded-lg shadow-md border border-gray-200">
//               <h3 className="text-lg font-semibold text-gray-700 text-center">
//                 مبلغ کل:
//               </h3>
//               <p className="text-2xl font-bold text-blue-700 text-center mt-2">
//                 {typeof totalPrice === "number"
//                   ? `${totalPrice.toLocaleString("fa-IR")} ریال`
//                   : "۰ ریال"}
//               </p>
//             </div>

//             {/* نمایش پیام موفقیت */}
//             {requestSuccess && (
//               <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
//                 <div className="flex items-center gap-2 text-green-700">
//                   <span className="text-xl">✅</span>
//                   <span className="font-medium">سفارش با موفقیت ثبت شد</span>
//                 </div>
//               </div>
//             )}

//             {/* فقط تایید قوانین */}
//             <div className="flex flex-col gap-3 mb-6 bg-gray-50 p-4 rounded-md shadow-sm border">
//               <div className="flex items-center gap-2">
//                 <input
//                   type="checkbox"
//                   checked={confirmTerms}
//                   onChange={() => setConfirmTerms(!confirmTerms)}
//                   className="w-5 h-5 text-blue-600 focus:ring-2 focus:ring-blue-400"
//                 />
//                 <div className="text-center text-sm text-gray-600">
//                   <p>
//                     با ثبت‌نام، شما با{" "}
//                     <button
//                       className="text-blue-600 underline hover:text-blue-800"
//                       onClick={() => setShowRules(true)}
//                     >
//                       قوانین و مقررات
//                     </button>{" "}
//                     موافقت می‌کنید.
//                   </p>

//                   <RulesModal
//                     isOpen={showRules}
//                     onClose={() => setShowRules(false)}
//                   />
//                 </div>
//               </div>
//             </div>

//             {/* دکمه‌ها */}
//             <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-lg p-4 bg-white flex flex-col gap-3">
//               <Button
//                 className="mt-4 w-full"
//                 onClick={handlePayment}
//                 disabled={!confirmTerms || loading || !requestSuccess}
//               >
//                 ادامه به درگاه پرداخت
//               </Button>
//               <a
//                 onClick={onPrevious}
//                 role="button"
//                 className="rounded w-full text-gray-500 flex items-center justify-center gap-2 transition-all cursor-pointer text-sm mt-4"
//               >
//                 <FaArrowRight />
//                 مرحله قبل
//               </a>
//             </div>
//           </>
//         )}
//       </div>
//     </div>
//   );
// };

// export default StepFive;

import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FaArrowRight, FaRedo, FaTag, FaPercent } from "react-icons/fa";
import Button from "../button/ButtonCom";
import RulesModal from "../../pages/rules/CustomerPolicyModal";
import {
  sendRequest,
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

  console.log("formData", formData);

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
          // حذف localStorage برای Claude.ai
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
      // API call برای بررسی کد تخفیف
      const response = await applyDiscount({
        code: discountCode,
        totalPrice: totalPrice,
        requestIds: RequestIds,
        customerId: formData.customerId, // اگر در فرم داده شده
      });

      setDiscountAmount(response.discountAmount || 0);
      setDiscountApplied(true);
      toast.success(
        `✅ کد تخفیف با موفقیت اعمال شد! تخفیف: ${response.discountAmount?.toLocaleString(
          "fa-IR"
        )} ریال`
      );
    } catch (error) {
      toast.error(error?.message || "کد تخفیف معتبر نیست");
    } finally {
      setDiscountLoading(false);
    }
  };

  // تابع API برای اعمال کد تخفیف
  const applyDiscount = async (data) => {
    const response = await fetch("/api/discount/apply", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`, // اگر نیاز به auth دارید
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "خطا در اعمال کد تخفیف");
    }

    return response.json();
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

    // const paymentData = {
    //   RequestIds,
    //   discountCode: discountApplied ? discountCode : null,
    //   discountAmount: discountApplied ? discountAmount : 0,
    //   finalPrice: finalPrice
    // };

    dispatch(initiatePayment(RequestIds))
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
          <div className="text-center py-16">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent mx-auto mb-6"></div>
            <p className="text-blue-600 text-xl font-medium">
              ⏳ در حال پردازش سفارش...
            </p>
            <p className="text-gray-500 text-sm mt-2">لطفاً صبر کنید...</p>
          </div>
        ) : requestFailed ? (
          <div className="text-center py-16">
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-red-100">
              <div className="text-red-500 text-6xl mb-6">❌</div>
              <h3 className="text-2xl font-bold text-red-700 mb-3">
                خطا در ثبت سفارش
              </h3>
              <p className="text-red-600 mb-6 text-lg">
                {error || "متأسفانه سفارش شما ثبت نشد. لطفاً دوباره تلاش کنید."}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 text-lg"
                  onClick={handleRetry}
                >
                  <FaRedo className="mr-2" />
                  تلاش مجدد
                </Button>
                <button
                  onClick={onPrevious}
                  className="text-gray-600 hover:text-gray-800 underline px-8 py-3 text-lg"
                >
                  بازگشت به مرحله قبل
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-3 max-w-2xl">
            {/* نمایش پیام موفقیت */}
            {requestSuccess && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-2 shadow-sm">
                <div className="flex items-center gap-3 text-green-700">
                  <span className="text-sm">✅</span>
                  <span className="text-sm">سفارش با موفقیت ثبت شد</span>
                </div>
              </div>
            )}

            {/* جزئیات سفارش */}
            <div className="bg-white rounded-2xl">
              {coolerSelection.length > 0 ? (
                <div className="space-y-4">
                  {coolerSelection.map((cooler, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-start p-4 bg-gray-50 rounded-xl border border-gray-200"
                    >
                      <div className="flex flex-col flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                            {cooler.count} عدد
                          </span>
                          <span className="font-semibold text-gray-800">
                            {cooler.Title} {cooler.SizeTitle || ""}
                          </span>
                        </div>
                        {/* <p className="text-sm text-gray-600 mb-2">
                          برند: <span className="font-medium">{cooler.Brand || "نامشخص"}</span>
                        </p> */}
                        {cooler.selectedServices?.filter((s) => s.Selected)
                          .length > 0 && (
                          <div className="flex items-center gap-2 text-sm">
                            <span className="text-green-600">✓</span>
                            <span className="text-green-700 font-medium">
                              خدمات:{" "}
                              {cooler.selectedServices
                                .filter((s) => s.Selected)
                                .map((s) => `${s.Title} (${s.Quantity || 1}×)`)
                                .join(", ")}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500 text-lg">
                    اطلاعاتی برای نمایش وجود ندارد.
                  </p>
                </div>
              )}
            </div>

            {/* مبلغ کل */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <div className="space-y-3">
                <div className="flex justify-between items-center text-lg">
                  <span className="text-gray-600">مبلغ کل:</span>
                  <span className="font-semibold text-gray-800">
                    {typeof totalPrice === "number"
                      ? `${totalPrice.toLocaleString("fa-IR")} ریال`
                      : "۰ ریال"}
                  </span>
                </div>

                {discountApplied && discountAmount > 0 && (
                  <div className="flex justify-between items-center text-lg text-green-600">
                    <span>تخفیف:</span>
                    <span className="font-semibold">
                      -{discountAmount.toLocaleString("fa-IR")} ریال
                    </span>
                  </div>
                )}

                <div className="border-t pt-3">
                  <div className="flex justify-between items-center text-xl font-bold">
                    <span className="text-blue-700">مبلغ نهایی:</span>
                    <span className="text-blue-700">
                      {typeof finalPrice === "number"
                        ? `${finalPrice.toLocaleString("fa-IR")} ریال`
                        : "۰ ریال"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-md p-4 border border-gray-100">
              {!discountApplied ? (
                <div className="flex items-center gap-2">
                  <FaTag className="text-orange-500 text-sm flex-shrink-0" />
                  <input
                    type="text"
                    value={discountCode}
                    onChange={(e) =>
                      setDiscountCode(e.target.value.toUpperCase())
                    }
                    placeholder="کد تخفیف"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-transparent text-sm font-mono"
                    disabled={discountLoading}
                  />
                  <button
                    onClick={handleApplyDiscount}
                    disabled={discountLoading || !discountCode.trim()}
                    className="bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex-shrink-0"
                  >
                    {discountLoading ? "..." : "اعمال"}
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-green-600 text-sm">✓</span>
                    <span className="text-green-800 font-medium text-sm">
                      کد {discountCode} اعمال شد
                    </span>
                  </div>
                  <button
                    onClick={handleRemoveDiscount}
                    className="text-red-500 hover:text-red-700 text-xs px-2 py-1 rounded hover:bg-red-50 transition-colors"
                  >
                    حذف
                  </button>
                </div>
              )}
            </div>

            {/* قوانین و مقررات */}
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={confirmTerms}
                onChange={() => setConfirmTerms(!confirmTerms)}
                className="w-5 h-5 text-blue-600 focus:ring-2 focus:ring-blue-400 mt-1 rounded"
              />
              <div className="text-gray-700">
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

              <RulesModal
                isOpen={showRules}
                onClose={() => setShowRules(false)}
              />
            </div>
          </div>
        )}
      </div>

      {/* دکمه‌های ثابت در پایین */}
      {/* دکمه‌ها */}
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-2xl p-4 bg-white flex flex-col gap-3">
        <Button
          className="mt-4 w-full"
          onClick={handlePayment}
          disabled={!confirmTerms || loading || !requestSuccess}
        >
          ادامه به درگاه پرداخت
        </Button>
        <a
          onClick={onPrevious}
          role="button"
          className="rounded w-full text-gray-500 flex items-center justify-center gap-2 transition-all cursor-pointer text-sm mt-4"
        >
          <FaArrowRight />
          مرحله قبل
        </a>
      </div>
    </div>
  );
};

export default StepFive;
