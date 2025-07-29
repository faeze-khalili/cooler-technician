import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { verifyPayment } from "../../redux/customer/requestSlice";

const PaymentVerifyBankMelli = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const toastId = "paymentStatus";
  const [statusMessage, setStatusMessage] = useState(
    "در حال بررسی وضعیت پرداخت بانک ملی..."
  );

  const transactionId = searchParams.get("TransactionId");
  const requestId = searchParams.get("requestId");

  useEffect(() => {
    const verify = async () => {
      if (!transactionId || !requestId) {
        setStatusMessage("❌ اطلاعات پرداخت ناقص است");
        toast.error("اطلاعات پرداخت ناقص است", { toastId });
        setTimeout(() => navigate("/payment-failed"), 3000);
        return;
      }

      toast.loading("در حال بررسی وضعیت پرداخت بانک ملی...", { toastId });

      try {
        const result = await dispatch(
          verifyPayment({ authority: transactionId, requestId: requestId })
        ).unwrap();

        console.log("📦 پاسخ از بک‌اند:", result);

        if (result.success || result.status === "Success") {
          // localStorage.setItem("paymentStatus", result.paymentStatus || "Paid");
          // localStorage.setItem("status", result.status || "Success");
          localStorage.setItem(
            "paymentMessage",
            result.message || "پرداخت موفق بود"
          );

          setStatusMessage("✅ پرداخت با موفقیت تأیید شد! در حال انتقال...");
          toast.update(toastId, {
            render: result.message || "پرداخت موفق بود",
            type: "success",
            isLoading: false,
            autoClose: 3000,
          });

          setTimeout(() => navigate("/payment-success"), 3000);
        } else {
          setStatusMessage("❌ پرداخت تأیید نشد.");
          toast.update(toastId, {
            render: result.message || "تأیید پرداخت ناموفق بود.",
            type: "error",
            isLoading: false,
            autoClose: 3000,
          });

          setTimeout(() => navigate("/payment-failed"), 3000);
        }
      } catch (err) {
        console.error("خطا در verifyPayment:", err);

        const errorMessage =
          typeof err === "string"
            ? err
            : err?.message || "⛔ خطا در ارتباط با سرور پرداخت";

        setStatusMessage("⛔ خطا در بررسی پرداخت.");
        toast.update(toastId, {
          render: errorMessage,
          type: "error",
          isLoading: false,
          autoClose: 3000,
        });

        setTimeout(() => navigate("/payment-failed"), 3000);
      }
    };

    verify();
  }, [transactionId, requestId, dispatch, navigate]);

  return (
    <div className="text-center mt-16">
      <p className="text-lg font-medium text-blue-700">{statusMessage}</p>
    </div>
  );
};

export default PaymentVerifyBankMelli;
