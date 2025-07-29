import React, { useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { verifyPayment } from "../../redux/customer/requestSlice";
import { setItemWithExpiry } from "../../utils/storage";

const PaymentVerify = () => {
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
      const authority = searchParams.get("Authority");
      const status = searchParams.get("Status");

      localStorage.setItem("paymentAuthority", authority || "");
      localStorage.setItem("paymentStatus", status || "");

      if (status !== "OK") {
        toast.error("پرداخت لغو شد یا ناموفق بود.", { toastId });
        navigate("/payment-failed");
        return;
      }

      if (!requestId) {
        toast.error("اطلاعات سفارش منقضی شده یا یافت نشد.", { toastId });
        navigate("/payment-failed");
        return;
      }

      if (!authority) {
        toast.error("شناسه پرداخت معتبر نیست.", { toastId });
        navigate("/payment-failed");
        return;
      }

      toast.loading("در حال بررسی وضعیت پرداخت...", { toastId });

      try {
        const result = await dispatch(
          verifyPayment({ authority, requestId })
        ).unwrap();

        if (result.success) {
          // localStorage.setItem("authority", authority);
          // localStorage.setItem("requestId", requestId);
          // localStorage.setItem("paymentStatus", result.paymentStatus);
        //  localStorage.setItem("status", result.status);
          // localStorage.setItem(
          //   "paymentMessage",
          //   result.message || "پرداخت موفق بود"
          // );
          toast.update(toastId, {
            render: "پرداخت با موفقیت انجام شد!",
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
          render: "خطا در بررسی پرداخت.",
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
      <p className="text-blue-500 text-lg">🔄 در حال بررسی وضعیت پرداخت...</p>
    </div>
  );
};

export default PaymentVerify;
