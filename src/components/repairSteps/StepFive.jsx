import React, { useState, useEffect } from "react";
import Button from "../button/ButtonCom";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../services/Api";
import Api from "../../services/Api";


const StepFive = ({ onPrevious, formData, updateFormData }) => {
  const [totalPrice, setTotalPrice] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [confirm, setConfirm] = useState(false);
  const [transactionId, setTransactionId] = useState(null);
  const navigate = useNavigate();
console.log("داده های کانتکست", formData);


const formatDataBeforeSending = (data) => {
    return data.coolerType.map((cooler) => ({
      // CityId: data.CityId || 1,
      CityId: 1,
      Latitude: data.location.lat ,
      Longitude: data.location.lng,
      CoolerUnitId: typeof cooler.Id === "number" ? cooler.Id : 0,
      Address: data.address || "آدرس وارد نشده",
      Quantity: Number(cooler.count),
      AvailableTimeSlotIds: Array.isArray(data.AvailableTimeSlotIds) && data.AvailableTimeSlotIds.length > 0
      ? data.AvailableTimeSlotIds.map((slot) => Number(slot))
      : Array.isArray(data.selectedTimeSlots) && data.selectedTimeSlots.length > 0
      ? data.selectedTimeSlots.map((slot) => Number(slot.Id || slot))
      : []
    }));
  };

  // **📌 ارسال اطلاعات کولرهای انتخاب‌شده به سرور**
  const handlePayment = async () => {
    if (!confirm) {
      alert("⚠️ لطفاً ابتدا مبلغ را تأیید کنید.");
      return;
    }
    setLoading(true);
    setError(null);
  
    try {
      const formattedData = formatDataBeforeSending(formData);
      console.log("📌 داده‌های ارسال‌شده:", formattedData);
      const response = await Api.post(
        `${API_BASE_URL}/ServiceRequest/create-service-requests`,
        formattedData
      );
      
      console.log("✅ تراکنش ثبت شد:", response.data);
       navigate("/payment-success");
      // اگر response.data یک آرایه نباشد، آن را در یک آرایه قرار می‌دهیم:
      const dataArray = Array.isArray(response.data)
        ? response.data
        : [response.data];
      const serviceRequestIds = dataArray.map((item) => item.Id);
      setTransactionId(serviceRequestIds);
  
      // دریافت مبلغ نهایی از سرور
    } catch (err) {
      console.error("❌ خطا در ارسال درخواست:", err);
      setError("مشکلی در پردازش پرداخت رخ داده است.");
    } finally {
      setLoading(false);
    }
  };
  

  // **📌 دریافت مبلغ نهایی از سرور**
  // const fetchPaymentAmount = async (serviceRequestIds) => {
  //   setLoading(true);

  //   try {
  //     const response = await Api.post(
  //       `${API_BASE_URL}/ServiceRequest/initiate-payment`,
  //       { serviceRequestIds },
  //     );

  //     console.log("✅ مبلغ دریافتی:", response.data);
  //     setTotalPrice(response.data.totalPrice);
  //     updateFormData("totalPrice", response.data.totalPrice);
  //   } catch (err) {
  //     console.error("❌ خطا در دریافت مبلغ:", err);
  //     setError("مشکلی در دریافت مبلغ وجود دارد.");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // // **📌 انتقال به درگاه پرداخت**
  // const finalizePayment = async () => {
  //   if (!transactionId) {
  //     setError("مشکلی در دریافت اطلاعات پرداخت وجود دارد.");
  //     return;
  //   }

  //   setLoading(true);

  //   try {
  //     console.log("📌 انتقال به درگاه پرداخت...");
  //     navigate("/payment-success", {
  //       state: { transactionId, totalPrice },
  //     });
  //   } catch (err) {
  //     console.error("❌ خطا در هدایت به پرداخت:", err);
  //     setError("پرداخت انجام نشد. لطفاً دوباره تلاش کنید.");
  //   } finally {
  //     setLoading(false);
  //   }
  // };
 
  
  return (
    <div className="p-4 bg-white max-w-md mx-auto shadow-md flex flex-col h-[90vh]">
      {loading ? (
        <p className="text-center text-blue-500">⏳ در حال پردازش...</p>
      ) : error ? (
        <p className="text-center text-red-500">{error}</p>
      ) : (
        <>
          {/* 📌 نمایش اطلاعات کولرهای انتخاب‌شده */}
          <div className="border p-4 rounded-lg shadow-sm mb-6 bg-gray-100">
            <h4 className="text-lg font-semibold mb-3">کولرهای انتخاب‌شده:</h4>
            <ul className="list-disc pl-5">
              {formData.coolerType.map((cooler, index) => (
                <li key={index} className="text-gray-700">
                  <span className="font-semibold text-gray-800">
                    {cooler.count} عدد
                  </span>{" "}
                  از{" "}
                  <span className="text-blue-700">
                    {cooler.brand} {cooler.size}
                  </span>{" "}
                  <br />
                  <span className="text-green-600 font-semibold">
                    {Number(cooler.price).toLocaleString()} تومان
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* 📌 نمایش مبلغ کل */}
          <div className="border p-4 rounded-lg shadow-md flex flex-col items-center mb-6 bg-gray-100">
            <p className="text-lg font-semibold text-gray-800">مبلغ کل:</p>
            <p className="text-2xl font-bold text-blue-900">
              {totalPrice.toLocaleString()} تومان
            </p>
          </div>

          {/* 📌 انتخاب روش پرداخت */}
          <div className="mb-6">
            <p className="text-gray-800 font-semibold mb-3">
              روش پرداخت را انتخاب کنید:
            </p>
            <div className="flex items-center gap-4">
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  value="cash"
                  checked={paymentMethod === "cash"}
                  onChange={() => setPaymentMethod("cash")}
                  className="hidden"
                />
                <span className="px-5 py-2 border rounded-md bg-white shadow-md cursor-pointer">
                  نقدی
                </span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  value="installment"
                  checked={paymentMethod === "installment"}
                  onChange={() => setPaymentMethod("installment")}
                  className="hidden"
                />
                <span className="px-5 py-2 border rounded-md bg-white shadow-md cursor-pointer">
                  اقساطی
                </span>
              </label>
            </div>
          </div>

          {/* 📌 تأیید مبلغ */}
          <div className="flex items-center gap-2 bg-gray-50 p-4 rounded-md shadow-sm mb-6">
            <input
              type="checkbox"
              checked={confirm}
              onChange={() => setConfirm(!confirm)}
              className="w-5 h-5 text-blue-500 cursor-pointer"
            />
            <span className="text-gray-800 font-semibold">
              مبلغ را تأیید می‌کنم
            </span>
          </div>

          {/* 📌 دکمه‌های کنترل */}
          <Button onClick={handlePayment} disabled={!confirm || loading} className="w-full border-blue-600">
            دریافت مبلغ
          </Button>

          {/* {totalPrice > 0 && (
            <Button onClick={finalizePayment} className="mt-4 w-full border-blue-600">
              انتقال به درگاه پرداخت
            </Button>
          )} */}
        </>
      )}
    </div>
  );
};

export default StepFive;