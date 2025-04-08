import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Api, { API_BASE_URL } from "../../services/Api";
import Button from "../button/ButtonCom";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";

const StepFive = ({ onPrevious, formData, updateFormData }) => {
  const [totalPrice, setTotalPrice] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [confirm, setConfirm] = useState(false);
  const [serviceRequests, setServiceRequests] = useState([]);
  const navigate = useNavigate();
  const requestSentRef = useRef(false); // 💡 جلوگیری از درخواست‌های تکراری
console.log("context data:", formData);
  // 💡 ارسال درخواست ایجاد سرویس تنها یک بار
  useEffect(() => {
    if (requestSentRef.current) return;

    const sendOrderData = async () => {
      setLoading(true);
      setError(null);
      try {
        const token = localStorage.getItem("accessToken");
        const response = await Api.post(
          `${API_BASE_URL}/ServiceRequest`,
          formatDataBeforeSending(formData),
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        const { TotalPrice, ServiceRequests } = response.data;
        setTotalPrice(TotalPrice);
        setServiceRequests(ServiceRequests);
        requestSentRef.current = true;
      } catch (err) {
        console.error("❌ خطا در ارسال داده‌ها:", err);
        setError("مشکلی در ارتباط با سرور رخ داده است.");
      } finally {
        setLoading(false);
      }
    };

    sendOrderData();
  }, [formData]);

  const formatDataBeforeSending = (data) => {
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
            ElectricMeterNumber: data.ElectricMeterNumber || "شماره کنتور وارد نشده",
            Notes: data.Notes || "یادداشت وارد نشده",
            ServiceIds: Array.isArray(cooler.selectedServices)
              ? cooler.selectedServices
                  .filter((s) => s.Selected)
                  .map((s) => s.ServiceId)
              : [],
          }))
        : [],
    };
  };

  const handlePayment = async () => {
    if (!confirm) {
      alert("⚠️ لطفاً ابتدا مبلغ را تأیید کنید.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem("accessToken");
      const response = await Api.post(
        `${API_BASE_URL}/ServiceRequest/initiate-payment`,
        {
          serviceRequestIds: serviceRequests.map((req) => req.Id),
          paymentMethod,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const { paymentUrl } = response.data;
      window.location.href = paymentUrl;
    } catch (err) {
      console.error("❌ خطا در پردازش پرداخت:", err);
      setError("پرداخت انجام نشد. لطفاً دوباره تلاش کنید.");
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
    <div className="p-6 bg-white max-w-lg mx-auto shadow-2xl flex flex-col h-screen">
      <div className="flex-grow overflow-y-auto">
        {loading ? (
          <p className="text-center text-blue-500">⏳ در حال پردازش...</p>
        ) : error ? (
          <p className="text-center text-red-500">{error}</p>
        ) : (
          <>
            <div className="mb-6 p-4 bg-gray-100 rounded-lg shadow-md border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-700 mb-3">
                جزئیات سفارش:
              </h3>
              <ul className="list-disc pl-5 space-y-2">
                {Array.isArray(coolerSelection) && coolerSelection.length > 0 ? (
                  coolerSelection.map((cooler, index) => (
                    <li key={index} className="text-gray-600">
                      {cooler.count} عدد از{" "}
                      <span className="text-blue-600 font-medium">
                        {cooler.BrandName} {cooler.SizeTitle}
                      </span>{" "}
                      به قیمت{" "}
                      <span className="text-green-600 font-semibold">
                        {Number(cooler.TotalPrice || 0).toLocaleString()} تومان
                      </span>
                    </li>
                  ))
                ) : (
                  <li className="text-gray-500">اطلاعاتی برای نمایش وجود ندارد.</li>
                )}
              </ul>
            </div>

            <div className="mb-6 p-4 bg-gray-100 rounded-lg shadow-md border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-700">مبلغ کل:</h3>
              <p className="text-2xl font-bold text-blue-700">
                {totalPrice.toLocaleString()} تومان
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

            <div className="flex items-center gap-2 mb-6 bg-gray-50 p-4 rounded-md shadow-sm border">
              <input
                type="checkbox"
                checked={confirm}
                onChange={() => setConfirm(!confirm)}
                className="w-5 h-5 text-blue-600 focus:ring-2 focus:ring-blue-400"
              />
              <span className="text-gray-700">مبلغ را تأیید می‌کنم</span>
            </div>
            <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-lg p-4 bg-white flex flex-col gap-3">
              <Button
                className="mt-4 w-full"
                onClick={handlePayment}
                disabled={!confirm || loading}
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
