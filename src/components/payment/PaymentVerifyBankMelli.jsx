import React, { useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { verifyPaymentBankMelli } from "../../redux/customer/requestSlice";

const PaymentVerifyBankMelli = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const toastId = "paymentStatus";

  const raw = localStorage.getItem("latestRequestData");
  let requestId;

  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (parsed.expiresAt > Date.now()) {
        requestId = parsed.requestId;
      } else {
        localStorage.removeItem("latestRequestData");
      }
    } catch {
      console.error("⛔ خطا در parsing localStorage");
    }
  }

  useEffect(() => {
    const verify = async () => {
      const token = searchParams.get("token");
      const resCode = searchParams.get("ResCode");

      localStorage.setItem("bankMelliToken", token || "");
      localStorage.setItem("bankMelliResCode", resCode || "");

      // خطا یا لغو توسط کاربر
      if (!token || resCode !== "0") {
        toast.error("پرداخت لغو شد یا ناموفق بود. کد: " + resCode, { toastId });
        navigate("/payment-failed");
        return;
      }

      if (!requestId) {
        toast.error("اطلاعات سفارش یافت نشد یا منقضی شده.", { toastId });
        navigate("/payment-failed");
        return;
      }

      toast.loading("در حال بررسی وضعیت پرداخت بانک ملی...", { toastId });

      try {
        const result = await dispatch(
          verifyPayment({ token, requestId })
        ).unwrap();

        if (result.success) {
          localStorage.setItem("paymentStatus", result.paymentStatus);
          localStorage.setItem("status", result.status);
          localStorage.setItem("paymentMessage", result.message || "پرداخت موفق بود");

          toast.update(toastId, {
            render: "✅ پرداخت با موفقیت تأیید شد! (بانک ملی)",
            type: "success",
            isLoading: false,
            autoClose: 3000,
          });
          navigate("/payment-success");
        } else {
          toast.update(toastId, {
            render: result.message || "تأیید پرداخت ناموفق بود.",
            type: "error",
            isLoading: false,
            autoClose: 3000,
          });
          navigate("/payment-failed");
        }
      } catch (err) {
        console.error("خطا در verifyPayment:", err);
        toast.update(toastId, {
          render: "❌ خطا در بررسی وضعیت پرداخت بانک ملی.",
          type: "error",
          isLoading: false,
          autoClose: 3000,
        });
        navigate("/payment-failed");
      }
    };

    verify();
  }, [searchParams, dispatch, navigate]);

  return (
    <div className="text-center mt-10">
      <p className="text-green-600 text-lg">🔄 در حال بررسی وضعیت پرداخت بانک ملی...</p>
    </div>
  );
};

export default PaymentVerifyBankMelli;
