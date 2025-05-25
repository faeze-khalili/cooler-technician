import React, { useEffect, useState, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import { verifyPayment } from "../../redux/customer/requestSlice";
import { ClipLoader } from "react-spinners";

const PaymentSuccess = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();

  const { RequestIds, totalPrice, error } = useSelector(
    (state) => state.request
  );
  const requestId = RequestIds?.[0];
  const transactionId = new URLSearchParams(location.search).get(
    "transactionId"
  );
  const isDevelopment = process.env.NODE_ENV === "development";
  const isTest = isDevelopment || !transactionId;

  const [status, setStatus] = useState("pending");
  const [message, setMessage] = useState("در حال بررسی پرداخت...");
  const [redirectTime, setRedirectTime] = useState(10);
  const hasFetched = useRef(false);

  useEffect(() => {
    if (!requestId || hasFetched.current) return;
    hasFetched.current = true;

    const checkPayment = async () => {
      try {
        const result = await dispatch(
          verifyPayment({ requestId, transactionId, isTest })
        ).unwrap();

        if (result.ignore === true || result.paymentStatus === "پرداخت شده") {
          setStatus("success");
          setMessage(result.message || "پرداخت با موفقیت انجام شد ✅");
        } else {
          setStatus("failed");
          setMessage(
            result.message || "پرداخت تأیید نشد. لطفاً مجدد تلاش کنید."
          );
        }
      } catch (err) {
        setStatus("failed");
        setMessage(err || "خطا در بررسی پرداخت. لطفاً بعداً تلاش کنید.");
      }
    };

    checkPayment();
  }, [dispatch, requestId, transactionId, isTest]);

  useEffect(() => {
    if (status === "success") {
      const timer = setInterval(() => {
        setRedirectTime((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            navigate("/user-dashboard");
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [status, navigate]);

  const renderIcon = () => {
    if (status === "pending") {
      return (
        <div className="flex justify-center items-center mb-4">
          <ClipLoader size={60} color="#3B82F6" />
        </div>
      );
    }

    return status === "success" ? (
      <FaCheckCircle className="text-green-500 text-7xl mb-4" />
    ) : (
      <FaTimesCircle className="text-red-500 text-7xl mb-4" />
    );
  };

  const renderTitle = () => {
    if (status === "pending") return "در حال بررسی پرداخت...";
    if (status === "success") return "پرداخت موفق بود!";
    return "پرداخت ناموفق";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white to-green-50 px-4">
      <div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8 text-center border-t-4 border-green-500"
      >
        {renderIcon()}
        <h2
          className={`text-2xl font-bold mb-2 ${
            status === "success"
              ? "text-green-600"
              : status === "failed"
              ? "text-red-600"
              : "text-blue-600"
          }`}
        >
          {renderTitle()}
        </h2>

        <p className="text-gray-700 text-sm mb-4 whitespace-pre-line">
          {message}
        </p>

        {status === "success" && (
          <>
            <div className="relative w-full bg-gray-200 h-3 rounded-full mb-3 overflow-hidden">
              <div
                className="bg-green-500 h-3 rounded-full transition-all"
                style={{
                  width: `${((10 - redirectTime) / 10) * 100}%`,
                  transition: "width 1s linear",
                }}
              />
            </div>
            <p className="text-xs text-gray-500 mb-4">
              در حال انتقال به صفحه پیگیری سفارش در {redirectTime} ثانیه...
            </p>
          </>
        )}

        {status === "failed" && (
          <button
            onClick={() => navigate("/")}
            className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded transition duration-300"
          >
            بازگشت به خانه
          </button>
        )}

        {isDevelopment && (
          <div className="mt-6 text-right text-sm bg-gray-50 border border-gray-200 rounded-md p-4">
            <h4 className="font-semibold text-gray-700 mb-2">
              {" "}
              اطلاعات پرداخت:
            </h4>
            <p>شماره سفارش: {requestId}</p>
            <p>شماره پرداخت: {transactionId || "1234 (تستی)"}</p>
            <p>مبلغ پرداخت شده: {totalPrice?.toLocaleString()} تومان</p>
          </div>
        )}

        {status === "failed" && error && (
          <div className="mt-4 bg-red-50 border border-red-200 text-red-600 text-sm p-3 rounded whitespace-pre-line">
            {error}
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentSuccess;
