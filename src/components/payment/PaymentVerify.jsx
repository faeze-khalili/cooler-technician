// pages/PaymentVerify.jsx
import React, { useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { verifyPayment } from "../../redux/customer/requestSlice";

const PaymentVerify = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    const verify = async () => {
      const authority = searchParams.get("Authority");
      const status = searchParams.get("Status");

      if (status !== "OK") {
        toast.error("پرداخت لغو شد یا ناموفق بود.");
        navigate("/payment-failed");
        return;
      }

      try {
        const result = await dispatch(verifyPayment({ authority })).unwrap();

        if (result.success) {
          toast.success("پرداخت با موفقیت انجام شد!");
          navigate("/payment-success");
        } else {
          toast.error(result.message || "تایید پرداخت ناموفق بود.");
          navigate("/payment-failed");
        }
      } catch (err) {
        toast.error("خطا در بررسی پرداخت.");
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
