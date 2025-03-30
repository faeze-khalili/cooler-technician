import React, { useState, useEffect } from "react";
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

  useEffect(() => {
    const sendOrderData = async () => {
      setLoading(true);
      setError(null);
      try {
        const token = localStorage.getItem("accessToken");
        const response = await Api.post(
          `${API_BASE_URL}/ServiceRequest/create-service-requests`,
          formatDataBeforeSending(formData),
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        const { TotalPrice, ServiceRequests } = response.data;
        
        // بررسی مبلغ صفر یا غیرمنطقی
        if (TotalPrice <= 0) {
          throw new Error("مبلغ کل نامعتبر است!");
        }

        setTotalPrice(TotalPrice);
        setServiceRequests(ServiceRequests);
      } catch (err) {
        console.error("❌ خطا در ارسال داده‌ها:", err);
        setError("مشکلی در ارسال داده‌ها به سرور رخ داده است.");
      } finally {
        setLoading(false);
      }
    };

    sendOrderData();
  }, [formData]);

  const formatDataBeforeSending = (data) => {
    return data.coolerType.map((cooler) => ({
      CityId: 1,
      Latitude: data.location.lat,
      Longitude: data.location.lng,
      CoolerUnitId: typeof cooler.Id === "number" ? cooler.Id : 0,
      Address: data.address || "آدرس وارد نشده",
      Quantity: Number(cooler.count),
      AvailableTimeSlotIds: Array.isArray(data.AvailableTimeSlotIds)
        ? data.AvailableTimeSlotIds.map(Number)
        : [],
    }));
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

  return (
    <div className="p-4 bg-white max-w-lg mx-auto shadow-md flex flex-col h-screen">
      <div className="flex-grow overflow-y-auto">

      {loading ? (
        <p className="text-center text-blue-500">⏳ در حال پردازش...</p>
      ) : error ? (
        <p className="text-center text-red-500">{error}</p>
      ) : (
        <>
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-700 mb-3">
              جزئیات سفارش شما:
            </h3>
            <ul className="list-disc pl-5 space-y-2">
              {formData.coolerType.map((cooler, index) => (
                <li key={index} className="text-gray-600">
                  {cooler.count} عدد از{" "}
                  <span className="text-blue-600">
                    {cooler.brand} {cooler.size}
                  </span>{" "}
                  به قیمت{" "}
                  <span className="text-green-600 font-medium">
                    {Number(cooler.price).toLocaleString()} تومان
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-700 mb-3">
              مبلغ کل:
            </h3>
            <p className="text-2xl font-bold text-blue-700">
              {totalPrice.toLocaleString()} تومان
            </p>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-700 mb-3">
              روش پرداخت:
            </h3>
            <div className="flex items-center space-x-4">
              {["cash", "installment"].map((method) => (
                <label key={method} className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    value={method}
                    checked={paymentMethod === method}
                    onChange={() => setPaymentMethod(method)}
                    className="mr-2"
                  />
                  {method === "cash" ? "نقدی" : "اقساطی"}
                </label>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 mb-6">
            <input
              type="checkbox"
              checked={confirm}
              onChange={() => setConfirm(!confirm)}
              className="w-5 h-5"
            />
            <span>مبلغ را تأیید می‌کنم</span>
          </div>

          <Button onClick={handlePayment} disabled={!confirm || loading}>
            ادامه به درگاه پرداخت
          </Button>
          <Button onClick={onPrevious} className="mt-4">
            <FaArrowRight /> بازگشت
          </Button>
        </>
      )}
    </div>
    </div>
  );
};

export default StepFive;
