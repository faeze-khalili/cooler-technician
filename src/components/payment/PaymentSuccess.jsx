import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import { useRepairContext } from "../../context/RepairContext";
import Api, { API_BASE_URL } from "../../services/Api";

const PaymentSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("در حال بررسی پرداخت...");
  const [status, setStatus] = useState("pending"); // pending | success | failed

  const { repairData, updateRepairData } = useRepairContext();
  const { transactionId, totalCost, coolerSelection } = repairData;

  // ✅ چک کردن وضعیت توسعه
  const isDevelopment = process.env.NODE_ENV === "development";

  // ⏳ تابع تأیید پرداخت
  useEffect(() => {
    const verifyPayment = async () => {
      try {
        setLoading(true);

        // 💳 اطلاعات تراکنش برای دیباگ
        if (isDevelopment) {
          console.log("🔧 [DEV] اطلاعات پرداخت:");
          console.log("Transaction ID:", transactionId);
          console.log("Service Request IDs:", coolerSelection.map((cooler) => cooler.Id));
          console.log("Amount:", totalCost);
        }

        // 💳 ارسال درخواست تأیید پرداخت
        const response = await Api.post(
          `${API_BASE_URL}/ServiceRequest/verify-payment`,
          {
            transactionId,
            serviceRequestIds: coolerSelection.map((cooler) => cooler.Id),
            amount: totalCost,
          }
        );

        // 💡 نمایش پاسخ دریافتی در حالت توسعه
        if (isDevelopment) {
          console.log("✅ [DEV] پاسخ از سرور برای تأیید پرداخت:", response.data);
        }

        if (response.data.status === "success") {
          setStatus("success");
          setMessage("پرداخت شما با موفقیت تأیید شد! 🎉");
          updateRepairData("paymentStatus", true);

          // 💾 پاک کردن اطلاعات تراکنش از حافظه
          updateRepairData("transactionId", null);
          updateRepairData("totalCost", 0);
        } else {
          throw new Error("پرداخت ناموفق بود.");
        }
      } catch (err) {
        console.error("❌ خطا در تأیید پرداخت:", err);
        setStatus("failed");
        setMessage("پرداخت شما تأیید نشد. لطفاً مجدداً تلاش کنید.");

        // 🔴 نمایش جزئیات خطا در حالت توسعه
        if (isDevelopment) {
          console.error("🔧 [DEV] جزئیات خطا:", err.response?.data || err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    if (transactionId) {
      verifyPayment();
    } else {
      setStatus("failed");
      setMessage("شناسه تراکنش یافت نشد!");
      setLoading(false);
    }
  }, [transactionId, coolerSelection, totalCost, updateRepairData, isDevelopment]);

  // 📝 محتوای نمایشی براساس وضعیت
  const renderStatusIcon = () => {
    if (status === "success") {
      return <FaCheckCircle className="text-green-500 text-6xl animate-bounce" />;
    }
    if (status === "failed") {
      return <FaTimesCircle className="text-red-500 text-6xl animate-shake" />;
    }
    return null;
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-green-50 to-white p-6">
      <div className="bg-white p-8 rounded-lg shadow-xl text-center max-w-md w-full border-t-4 border-green-500">
        {/* آیکون وضعیت پرداخت */}
        <div className="flex justify-center mb-4">{renderStatusIcon()}</div>

        {/* تیتر و پیام وضعیت */}
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          {status === "success" ? "پرداخت موفق!" : "پرداخت ناموفق"}
        </h2>
        <p className="text-gray-600 mb-4">{message}</p>

        {/* 💡 اطلاعات توسعه‌دهنده */}
        {isDevelopment && (
          <div className="bg-gray-100 p-4 rounded-lg text-left text-sm text-gray-700 mb-4">
            <h3 className="font-semibold">🔧 اطلاعات پرداخت (حالت توسعه):</h3>
            <p>Transaction ID: {transactionId}</p>
            <p>Amount: {totalCost?.toLocaleString()} تومان</p>
            <p>Service Request IDs: {coolerSelection.map((cooler) => cooler.Id).join(", ")}</p>
          </div>
        )}

        {loading ? (
          <p className="text-blue-500">⏳ در حال بررسی...</p>
        ) : (
          <button
            onClick={() => navigate("/")}
            className="mt-6 px-6 py-2 bg-blue-500 text-white rounded-md shadow-md hover:bg-blue-600 transition"
          >
            بازگشت به صفحه اصلی
          </button>
        )}

        <p className="text-sm text-gray-500 mt-4">
          در صورت نیاز به اطلاعات بیشتر، لطفاً با پشتیبانی تماس بگیرید.
        </p>
      </div>
    </div>
  );
};

export default PaymentSuccess;
