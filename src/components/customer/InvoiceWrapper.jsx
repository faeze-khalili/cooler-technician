import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { fetchInvoiceByRequestId, fetchNationalCode } from "../../redux/customer/serviceRequestSlice";
import InvoicePage from "./InvoicePage";
import ClipLoader from "react-spinners/ClipLoader";
import * as yup from "yup";
import { toast } from "react-toastify";

// اعتبارسنجی کد ملی
const nationalCodeSchema = yup.object().shape({
  nationalCode: yup
    .string()
    .required("کد ملی الزامی است")
    .length(10, "کد ملی باید 10 رقم باشد")
    .matches(/^[0-9]+$/, "کد ملی باید فقط شامل اعداد باشد")
    .test("valid-national-code", "کد ملی معتبر نیست", (value) => {
      if (!value) return false;
      
      // بررسی کد ملی ایرانی
      const check = parseInt(value[9]);
      let sum = 0;
      for (let i = 0; i < 9; i++) {
        sum += parseInt(value[i]) * (10 - i);
      }
      const remainder = sum % 11;
      return remainder < 2 ? check === remainder : check === 11 - remainder;
    })
});

const NationalCodeModal = ({ isOpen, onClose, onSubmit, loading }) => {
  const [nationalCode, setNationalCode] = useState("");
  const [error, setError] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      await nationalCodeSchema.validate({ nationalCode });
      setError("");
      onSubmit(nationalCode);
    } catch (validationError) {
      setError(validationError.message);
    }
  };

  const handleClose = () => {
    setNationalCode("");
    setError("");
    setIsFocused(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden transform transition-all duration-300 ease-out">
        {/* Header با گرادیانت */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-8 text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-white opacity-10 transform -skew-y-6 scale-150"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-center w-16 h-16 bg-white bg-opacity-20 rounded-full mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-4 0V5a2 2 0 014 0v1" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-center mb-2">
              احراز هویت
            </h2>
            <p className="text-center text-blue-100 text-sm">
              برای مشاهده فاکتور، کد ملی خود را وارد کنید
            </p>
          </div>
        </div>

        {/* Body */}
        <div className="px-6 py-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                کد ملی
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={nationalCode}
                  onChange={(e) => setNationalCode(e.target.value)}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  className={`w-full px-4 py-3 text-lg border-2 rounded-xl transition-all duration-300 focus:outline-none ${
                    error 
                      ? "border-red-400 bg-red-50 focus:border-red-500 focus:ring-4 focus:ring-red-100" 
                      : isFocused 
                        ? "border-blue-400 bg-blue-50 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                        : "border-gray-200 bg-gray-50 hover:border-gray-300"
                  }`}
                  placeholder="1234567890"
                  maxLength="10"
                  dir="ltr"
                />
                
                {/* آیکن در کنار input */}
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <svg className={`w-5 h-5 transition-colors ${error ? 'text-red-400' : isFocused ? 'text-blue-400' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
              </div>
              
              {error && (
                <div className="mt-2 flex items-center space-x-2 space-x-reverse">
                  <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-red-500 text-sm">{error}</p>
                </div>
              )}
            </div>
            
            <div className="flex space-x-3 space-x-reverse pt-4">
              <button
                type="button"
                onClick={handleClose}
                className="flex-1 px-4 py-3 text-gray-600 border-2 border-gray-200 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 font-medium"
                disabled={loading}
              >
                انصراف
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                disabled={loading || !nationalCode}
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <ClipLoader size={18} color="#fff" />
                    <span className="mr-2">در حال ارسال...</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center">
                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    تایید
                  </div>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Footer با نکته امنیتی */}
        <div className="bg-gray-50 px-6 py-4 border-t">
          <div className="flex items-center justify-center space-x-2 space-x-reverse text-gray-500 text-xs">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <span>اطلاعات شما امن و محفوظ است</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const InvoiceWrapper = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showNationalCodeModal, setShowNationalCodeModal] = useState(false);
  const [nationalCodeLoading, setNationalCodeLoading] = useState(false);

  const fetchInvoice = async () => {
    try {
      setLoading(true);
      const data = await dispatch(fetchInvoiceByRequestId(id)).unwrap();
      setOrder(data);
    } catch (error) {
      console.error("Invoice fetch error:", error);
      
      // بررسی اینکه آیا خطا مربوط به کد ملی است
      if (error.message && error.message.includes("کد ملی")) {
        setShowNationalCodeModal(true);
      } else {
        toast.error("خطا در دریافت فاکتور");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInvoice();
  }, [id, dispatch]);

  const handleNationalCodeSubmit = async (nationalCode) => {
    try {
      setNationalCodeLoading(true);
      
      // ارسال کد ملی به سرور
      await dispatch(fetchNationalCode(nationalCode)).unwrap();
      
      // بستن مودال
      setShowNationalCodeModal(false);
      
      // فراخوانی مجدد فاکتور
      await fetchInvoice();
      
      toast.success("کد ملی با موفقیت ثبت شد");
    } catch (error) {
      console.error("National code submit error:", error);
      toast.error(error.message || "خطا در ثبت کد ملی");
    } finally {
      setNationalCodeLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <ClipLoader size={32} color="#2563EB" />
      </div>
    );
  }

  return (
    <>
      <InvoicePage order={order} />
      <NationalCodeModal
        isOpen={showNationalCodeModal}
        onClose={() => setShowNationalCodeModal(false)}
        onSubmit={handleNationalCodeSubmit}
        loading={nationalCodeLoading}
      />
    </>
  );
};

export default InvoiceWrapper;