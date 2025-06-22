import React, { useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { verifyPaymentBankMelli } from "../../redux/customer/requestSlice"; // تابع جدید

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
      const status = searchParams.get("status");

      localStorage.setItem("bankMelliToken", token || "");
      localStorage.setItem("bankMelliStatus", status || "");

      if (status !== "OK" && status !== "0") {
        toast.error("پرداخت لغو شد یا ناموفق بود.", { toastId });
        navigate("/payment-failed");
        return;
      }

      if (!requestId) {
        toast.error("اطلاعات سفارش منقضی شده یا یافت نشد.", { toastId });
        navigate("/payment-failed");
        return;
      }

      if (!token) {
        toast.error("توکن پرداخت معتبر نیست.", { toastId });
        navigate("/payment-failed");
        return;
      }

      toast.loading("در حال بررسی وضعیت پرداخت بانک ملی...", { toastId });

      try {
        const result = await dispatch(
          verifyPaymentBankMelli({ token, requestId })
        ).unwrap();

        if (result.success) {
          localStorage.setItem("bankMelliToken", token);
          localStorage.setItem("requestId", requestId);
          localStorage.setItem("paymentStatus", result.paymentStatus);
          localStorage.setItem("status", result.status);
          localStorage.setItem(
            "paymentMessage",
            result.message || "پرداخت موفق بود"
          );
          toast.update(toastId, {
            render: "پرداخت با موفقیت انجام شد! (بانک ملی)",
            type: "success",
            isLoading: false,
            autoClose: 3000,
          });
          navigate("/payment-success");
        } else {
          toast.update(toastId, {
            render: result.message || "تایید پرداخت ناموفق بود.",
            type: "error",
            isLoading: false,
            autoClose: 3000,
          });
          navigate("/payment-failed");
        }
      } catch (err) {
        toast.update(toastId, {
          render: "خطا در بررسی پرداخت بانک ملی.",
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
