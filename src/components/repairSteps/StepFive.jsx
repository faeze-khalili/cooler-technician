import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Api, { API_BASE_URL } from "../../services/Api";
import Button from "../button/ButtonCom";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link } from "react-router-dom";
import RulesModal from "../../pages/rules/RulesModal";


const StepFive = ({ onPrevious, formData, updateFormData }) => {
  const [totalPrice, setTotalPrice] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [confirm, setConfirm] = useState(false);
  const [serviceRequests, setServiceRequests] = useState([]);
  const navigate = useNavigate();
  const requestSentRef = useRef(false);
  const [showRules, setShowRules] = useState(false);

  // در بالای فایل
  const [confirmAmount, setConfirmAmount] = useState(false);
  const [confirmTerms, setConfirmTerms] = useState(false);

  useEffect(() => {
    if (requestSentRef.current) return;

    const sendOrderData = async () => {
      if (requestSentRef.current) return;
      setLoading(true);
      setError(null);
      requestSentRef.current = true;
      try {
        const token = localStorage.getItem("accessToken");
        const response = await Api.post(
          `${API_BASE_URL}/ServiceRequest`,
          formatDataBeforeSending(formData),
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        const { Message, ServiceRequestId, Success, TotalPrice } =
          response.data;
        toast.info("در حال پردازش اطلاعات..."); // پیام در حال پردازش
        if (Success) {
          setTotalPrice(TotalPrice);
          setServiceRequests([ServiceRequestId]); // اطمینان حاصل می‌کنیم که همیشه یک آرایه ارسال کنیم
          requestSentRef.current = true;
          toast.success("سفارش شما با موفقیت ثبت شد!"); // پیام موفقیت
        } else {
          requestSentRef.current = false;
          toast.error(Message || "مشکلی در ارسال سفارش رخ داده است."); // پیام ارور
        }
      } catch (err) {
        console.error("❌ خطا در ارسال داده‌ها:", err);
        requestSentRef.current = false;
        toast.error("مشکلی در ارتباط با سرور رخ داده است."); // پیام ارور
      } finally {
        setLoading(false);
      }
    };

    sendOrderData();
  }, [formData]);

  const formatDataBeforeSending = (data) => {
    console.log("📦 داده‌های ارسالی:", data);
    return {
      CityId: 1,
      Address: data.fullAddress || "آدرس وارد نشده",
      Latitude: data.location?.lat || 0,
      Longitude: data.location?.lng || 0,

      AvailableTimeSlotIds: Array.isArray(data.AvailableTimeSlotIds)
        ? data.AvailableTimeSlotIds.map(Number)
        : [],
      Items: Array.isArray(data.coolerSelection)
        ? data.coolerSelection.map((cooler) => ({
            CoolerUnitId: cooler.Id || 0,
            Quantity: cooler.count || 0,
            ElectricMeterNumber: data.ElectricMeterNumber,
            Notes: data.Notes || "یادداشت وارد نشده",
            ServiceIds: Array.isArray(cooler.selectedServices)
              ? cooler.selectedServices
                  .filter((s) => s.Selected)
                  .map((s) => s.ServiceId)
              : [],
          }))
        : [],
      DeliveryInfo: {
        DeliveryDayId: data.deliveryTime?.dayId || 0,
        DeliveryTimeSlotId: data.deliveryTime?.timeSlotId || 0,
        ReceiverName: data.fullName || "بدون نام",
        ReceiverPhone: data.phone || "بدون شماره",
        DeliveryNotes: data.deliveryNotes || "",
      },
    };
  };

  const handlePayment = async () => {
    if (!confirmAmount || !confirmTerms) {
      if (!confirmAmount) {
        toast.warning("لطفاً ابتدا مبلغ را تأیید کنید.");
      }
      if (!confirmTerms) {
        toast.warning("لطفاً ابتدا قوانین و مقررات را بپذیرید.");
      }
      return;
    }

    if (serviceRequests.length === 0) {
      toast.error("هیچ سفارش معتبری برای پرداخت وجود ندارد."); // پیام ارور
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem("accessToken");
      const response = await Api.post(
        `${API_BASE_URL}/ServiceRequest/initiate-payment`,
        {
          serviceRequestIds: serviceRequests,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const { paymentUrl } = response.data;
      if (paymentUrl) {
        window.location.href = paymentUrl;
        toast.success("پرداخت با موفقیت انجام شد."); // پیام موفقیت
      } else {
        toast.error("خطا در پردازش پرداخت. لطفاً دوباره تلاش کنید."); // پیام ارور
      }
    } catch (err) {
      console.error("❌ خطا در پردازش پرداخت:", err);
      toast.error("پرداخت انجام نشد. لطفاً دوباره تلاش کنید."); // پیام ارور
    } finally {
      setLoading(false);
    }
  };

  const {
    coolerSelection = [],
    fullAddress = "",
    location = { lat: 0, lng: 0 },
    selectedTimeSlots = [],
    Notes = "",
    ElectricMeterNumber = "",
  } = formData || {};

  return (
    <div className="p-6 bg-white max-w-xl mx-auto shadow-2xl flex flex-col max-h-screen pb-32">
      <div className="flex-grow overflow-y-auto">
        {loading ? (
          <p className="text-center text-blue-500">⏳ در حال پردازش...</p>
        ) : error ? (
          <p className="text-center text-red-500">{error}</p>
        ) : (
          <>
            <div className="mb-6 p-5 bg-white rounded-xl shadow-md border border-gray-200">
              <h3 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">
                🧾 جزئیات سفارش
              </h3>

              {Array.isArray(coolerSelection) && coolerSelection.length > 0 ? (
                <ul className="space-y-3">
                  {coolerSelection.map((cooler, index) => (
                    <li
                      key={index}
                      className="flex justify-between items-start text-gray-700"
                    >
                      <div className="flex flex-col">
                        <span className="font-medium">
                          {cooler.count} عدد از{" "}
                          <span className="text-blue-600">
                            {cooler.Title} {cooler.SizeTitle || ""}
                          </span>
                        </span>
                        <span className="text-sm text-gray-500 mt-0.5">
                          برند: {cooler.Brand || "نامشخص"}
                        </span>
                      </div>

                      <div className="text-green-600 font-semibold whitespace-nowrap">
                        {/* {Number(cooler.Price || 0).toLocaleString()} ریال */}
                        + خدمات:{" "}
                        {cooler.selectedServices
                          .filter((s) => s.Selected)
                          .map((s) => s.Title)
                          .join(", ")}
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500 text-sm text-center">
                  اطلاعاتی برای نمایش وجود ندارد.
                </p>
              )}
            </div>

            <div className="mb-6 p-4 bg-gray-100 rounded-lg shadow-md border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-700 text-center">
                مبلغ کل:
              </h3>
              <p className="text-2xl font-bold text-blue-700 text-center mt-2">
                {totalPrice.toLocaleString()}
              </p>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-700">
                روش پرداخت:
              </h3>
              <div className="flex gap-6 mt-2">
                {["cash", "installment"].map((method) => (
                  <label key={method} className="flex items-center gap-2">
                    <input
                      type="radio"
                      value={method}
                      checked={paymentMethod === method}
                      onChange={() => setPaymentMethod(method)}
                      className="text-blue-600 focus:ring-2 focus:ring-blue-400"
                    />
                    {method === "cash" ? "نقدی" : "اقساطی"}
                  </label>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 mb-6 bg-gray-50 p-4 rounded-md shadow-sm border">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={confirmAmount}
                  onChange={() => setConfirmAmount(!confirmAmount)}
                  className="w-5 h-5 text-blue-600 focus:ring-2 focus:ring-blue-400"
                />
                <span className="text-gray-700">مبلغ را تأیید می‌کنم</span>
              </label>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={confirmTerms}
                  onChange={() => setConfirmTerms(!confirmTerms)}
                  className="w-5 h-5 text-blue-600 focus:ring-2 focus:ring-blue-400"
                />
                <div className="text-center text-sm text-gray-600">
                  <p>
                    با ثبت‌نام، شما با{" "}
                    <button
                      className="text-blue-600 underline hover:text-blue-800"
                      onClick={() => setShowRules(true)}
                    >
                      قوانین و مقررات
                    </button>{" "}
                    موافقت می‌کنید.
                  </p>

                  <RulesModal
                    isOpen={showRules}
                    onClose={() => setShowRules(false)}
                  />
                </div>
              </div>
            </div>

            <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-lg p-4 bg-white flex flex-col gap-3">
              <Button
                className="mt-4 w-full"
                onClick={handlePayment}
                disabled={!confirmAmount || !confirmTerms || loading}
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
          </>
        )}
      </div>
    </div>
  );
};

export default StepFive;
