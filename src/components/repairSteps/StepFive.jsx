// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import Button from "../button/ButtonCom";
// import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
// import { useNavigate } from "react-router-dom"; // 🚀 اضافه شد

// const StepFive = ({ onPrevious, formData, updateFormData }) => {
//   const [totalPrice, setTotalPrice] = useState(0);
//   const [paymentMethod, setPaymentMethod] = useState("cash"); // "cash" یا "installment"
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [confirm, setConfirm] = useState(false); // تأیید مبلغ توسط کاربر
//   const navigate = useNavigate(); // 🚀 اضافه شد

//   // // دریافت مبلغ از بک‌اند
//   // useEffect(() => {
//   //   const fetchPrice = async () => {
//   //     try {
//   //       const response = await axios.get("http://localhost:8000/api/get-price", {
//   //         params: { coolerSelection: formData.coolerSelection },
//   //       });
//   //       setTotalPrice(response.data.totalPrice);
//   //       updateFormData("totalPrice", response.data.totalPrice);
//   //     } catch (err) {
//   //       console.error("خطا در دریافت قیمت:", err);
//   //       setError("مشکلی در دریافت قیمت وجود دارد.");
//   //     } finally {
//   //       setLoading(false);
//   //     }
//   //   };

//   //   fetchPrice();
//   // }, [formData.coolerSelection, updateFormData]);

//   // // ارسال به درگاه پرداخت
//   // const handlePayment = async () => {
//   //   if (!confirm) {
//   //     alert("لطفاً مبلغ را تأیید کنید.");
//   //     return;
//   //   }

//   //   try {
//   //     setLoading(true);
//   //     const response = await axios.post("http://localhost:8000/api/initiate-payment", {
//   //       totalPrice,
//   //       paymentMethod,
//   //       userId: formData.userId,
//   //     });

//   //     if (response.data.paymentUrl) {
//   //       // ذخیره اطلاعات در localStorage برای پایداری داده‌ها در صورت قطع ارتباط
//   //       localStorage.setItem("pendingPayment", JSON.stringify({ totalPrice, paymentMethod }));

//   //       // هدایت به درگاه پرداخت
//   //       window.location.href = response.data.paymentUrl;
//   //     } else {
//   //       setError("مشکلی در پردازش پرداخت به وجود آمد.");
//   //     }
//   //   } catch (err) {
//   //     console.error("خطا در ارسال پرداخت:", err);
//   //     setError("پرداخت انجام نشد. لطفاً دوباره تلاش کنید.");
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };
//   // اینم میشه با این روش اول داده ها به بک اند میره به همراه درخواست آی برای پرداخت درخواست به همراه مبلغ به بک اند میره بعد از پرداخت به فرانت برمیگرده
//   // const handlePayment = async () => {
//   //   if (!confirm) {
//   //     alert("لطفاً مبلغ را تأیید کنید.");
//   //     return;
//   //   }

//   //   try {
//   //     setLoading(true);

//   //     //  ذخیره فرم در وضعیت `pending`
//   //     const response = await axios.post("http://localhost:8000/submit-form", {
//   //       ...formData,
//   //       paymentStatus: "pending",
//   //     });

//   //     const transactionId = response.data.transactionId; // دریافت ID تراکنش از سرور

//   //     //  هدایت به درگاه پرداخت
//   //     window.location.href = `http://payment-gateway.com/pay?transactionId=${transactionId}&amount=${totalPrice}`;
//   //   } catch (err) {
//   //     console.error(" خطا در ثبت فرم:", err);
//   //     setError("مشکلی در ارسال اطلاعات وجود دارد.");
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };

//   // دریافت مبلغ از json-server

  


//   const fetchPrice = async () => {
//     try {
//         console.log("📌 مقدار formData.coolerType:", formData.coolerType);
//         const response = await axios.get("http://localhost:8000/prices");
//         console.log("📌 لیست قیمت‌های دریافتی از سرور:", response.data);

//         let total = 0;

//         if (!Array.isArray(formData.coolerType) || formData.coolerType.length === 0) {
//             console.warn("⚠️ هیچ کولری انتخاب نشده است.");
//             return;
//         }

//         formData.coolerType.forEach((selectedCooler) => {
//             const foundCooler = response.data.find(
//                 (item) => String(item.coolerType).trim() === String(selectedCooler.size).trim()
//             );

//             if (foundCooler) {
//                 total += foundCooler.price * selectedCooler.count;
//             }
//         });

//         if (total > 0) {
//             console.log("✅ مبلغ نهایی محاسبه شده:", total);
//             setTotalPrice(total);
//             updateFormData("totalPrice", total);
//         } else {
//             console.error("❌ قیمت کولر انتخابی یافت نشد.");
//         }
//     } catch (err) {
//         console.error("❌ خطا در دریافت قیمت:", err);
//         setError("مشکلی در دریافت قیمت وجود دارد.");
//     } finally {
//         setLoading(false);
//     }
// };

// useEffect(() => {
//   fetchPrice();
// }, [JSON.stringify(formData.coolerType)]); // 🚀 جلوگیری از اجرای زیاد


//   // ارسال پرداخت به json-server
//   const handlePayment = async () => {
//     if (!confirm) {
//       alert("لطفاً مبلغ را تأیید کنید.");
//       return;
//     }
//     console.log("📌 اطلاعات فرم قبل از ارسال:", formData);

//     try {
//       setLoading(true);
//       const response = await axios.post("http://localhost:8000/payments", {
//         totalPrice,
//         paymentMethod,
//         userId: formData.userId,
//       },
//       // { withCredentials: true } // ارسال کوکی HTTPOnly

//     );
//     const transactionId = response.data.transactionId;


//      // 🚀 ذخیره `formData` در `localStorage`
//      localStorage.setItem("pendingTransaction", transactionId);
//      localStorage.setItem("pendingFormData", JSON.stringify(formData));


//     console.log("✅ تراکنش ثبت شد، ID تراکنش:", response.data.transactionId);
//       alert("پرداخت شما ثبت شد! حالا باید هدایت به درگاه شبیه‌سازی شود.");
     
//      //    window.location.href = `http://payment-gateway.com/pay?transactionId=${response.data.transactionId}&amount=${totalPrice}`;

//       // شبیه‌سازی هدایت به درگاه
//       setTimeout(() => {
//         navigate("/payment-success", { state: { formData } }); // ارسال اطلاعات به صفحه جدید
//       }, 2000);
//     } catch (err) {
//       console.error("خطا در ثبت پرداخت:", err);
//       setError("پرداخت انجام نشد. لطفاً دوباره تلاش کنید.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   //   return (
//   //     <div className="p-6 bg-white rounded-lg shadow-md max-w-lg mx-auto">
//   //       <h2 className="text-2xl font-bold text-center mb-4">بررسی و تأیید مبلغ</h2>

//   //        {loading ? (
//   //         <p className="text-gray-600 text-center">در حال دریافت اطلاعات...</p>
//   //       ) : error ? (
//   //         <p className="text-red-500 text-center">{error}</p>
//   //       ) : (
//   //         <>
//   //           <p className="text-lg font-semibold">
//   //             مبلغ کل: <span className="text-blue-600">{totalPrice.toLocaleString()} تومان</span>
//   //           </p>

//   //           {/* انتخاب روش پرداخت */}
//   //           <div className="mt-4">
//   //             <label className="flex items-center space-x-2">
//   //               <input
//   //                 type="radio"
//   //                 value="cash"
//   //                 checked={paymentMethod === "cash"}
//   //                 onChange={() => setPaymentMethod("cash")}
//   //               />
//   //               <span>پرداخت نقدی</span>
//   //             </label>
//   //             <label className="flex items-center space-x-2 mt-2">
//   //               <input
//   //                 type="radio"
//   //                 value="installment"
//   //                 checked={paymentMethod === "installment"}
//   //                 onChange={() => setPaymentMethod("installment")}
//   //               />
//   //               <span>پرداخت اقساطی</span>
//   //             </label>
//   //           </div>

//   //           {/* تأیید مبلغ */}
//   //           <div className="mt-4">
//   //             <label className="flex items-center">
//   //               <input type="checkbox" checked={confirm} onChange={() => setConfirm(!confirm)} />
//   //               <span className="ml-2">مبلغ را تأیید می‌کنم</span>
//   //             </label>
//   //           </div>

//   //           {/* دکمه‌ها */}
//   //           <div className="flex justify-between mt-6">
//   //             <Button onClick={onPrevious} className="bg-gray-400">مرحله قبل</Button>
//   //             <Button onClick={handlePayment} className="bg-green-500" disabled={loading}>
//   //               {loading ? "در حال انتقال..." : "پرداخت"}
//   //             </Button>
//   //           </div>
//   //         </>
//   //       )}
//   //     </div>
//   //   );
//   // };

//   // export default StepFive;
//   return (
//     <div className="p-6 bg-white max-w-md mx-auto shadow-md h-auto flex flex-col">
//       {loading ? (
//         <p className="text-gray-600 text-center">⏳ در حال دریافت اطلاعات...</p>
//       ) : error ? (
//         <p className="text-red-500 text-center">{error}</p>
//       ) : (
//         <>
//           {/* نمایش اطلاعات کولرهای انتخاب‌شده */}
//           <div className="border-b-2 border-secondary p-4 rounded-md shadow-sm mb-6">
//             <h3 className="text-lg font-semibold text-gray-700 text-center mb-3">
//               اطلاعات کولرهای انتخاب‌شده:
//             </h3>
//             <ul className="text-center">
//               {Object.keys(formData.coolerCounts).map((id) => (
//                 <li
//                   key={id}
//                   className="text-gray-700 flex justify-between py-1"
//                 >
//                   <span>❄️ کولر {id}</span>
//                   <span className="font-semibold">
//                     {formData.coolerCounts[id]} عدد
//                   </span>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* نمایش مبلغ کل */}
//           <div className="border-b-2 border-secondary p-4 rounded-md shadow-md flex flex-col items-center mb-6">
//             <p className="text-lg font-semibold text-gray-700">مبلغ کل:</p>
//             <p className="text-2xl font-bold text-blue-900">
//               {totalPrice.toLocaleString()} تومان
//             </p>
//           </div>

//           {/* انتخاب روش پرداخت */}
//           <div className="mb-6">
//             <p className="text-gray-700 font-semibold mb-2">
//               انتخاب روش پرداخت:
//             </p>
//             <div className="flex items-center gap-4">
//               <label className="flex items-center cursor-pointer">
//                 <input
//                   type="radio"
//                   value="cash"
//                   checked={paymentMethod === "cash"}
//                   onChange={() => setPaymentMethod("cash")}
//                   className="hidden"
//                 />
//                 <span
//                   className={`px-4 py-2 border rounded-md transition ${
//                     paymentMethod === "cash"
//                       ? "bg-blue-500 text-white"
//                       : "bg-white text-gray-700 border-gray-300"
//                   }`}
//                 >
//                   نقدی
//                 </span>
//               </label>
//               <label className="flex items-center cursor-pointer">
//                 <input
//                   type="radio"
//                   value="installment"
//                   checked={paymentMethod === "installment"}
//                   onChange={() => setPaymentMethod("installment")}
//                   className="hidden"
//                 />
//                 <span
//                   className={`px-4 py-2 border rounded-md transition ${
//                     paymentMethod === "installment"
//                       ? "bg-blue-500 text-white"
//                       : "bg-white text-gray-700 border-gray-300"
//                   }`}
//                 >
//                   اقساطی
//                 </span>
//               </label>
//             </div>
//           </div>

//           {/* تأیید مبلغ */}
//           <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-md shadow-sm">
//             <input
//               type="checkbox"
//               checked={confirm}
//               onChange={() => setConfirm(!confirm)}
//               className="w-5 h-5 text-blue-500 cursor-pointer"
//             />
//             <span className="text-gray-700">مبلغ را تأیید می‌کنم</span>
//           </div>

//           {/* دکمه‌های کنترل */}
//           <div className="flex justify-between mt-6">
//             <Button onClick={onPrevious} className="bg-gray-400 w-1/3">
//               مرحله قبل
//             </Button>
//             <Button
//               onClick={handlePayment}
//               className="bg-green-500 w-1/3"
//               disabled={loading}
//             >
//               {loading ? "⏳ در حال پرداخت..." : "پرداخت"}
//             </Button>
//           </div>
//         </>
//       )}
//     </div>
//   );
// };

// export default StepFive;
import React, { useState, useEffect } from "react";
import axios from "axios";
import Button from "../button/ButtonCom";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../services/Api";
import Api from "../../services/Api";

const StepFive = ({ onPrevious, formData, updateFormData }) => {
  const [totalPrice, setTotalPrice] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [confirm, setConfirm] = useState(false);
  const navigate = useNavigate();

  // دریافت اطلاعات کولرها از API
  const fetchPrice = async () => {
    try {
      console.log("📌 مقدار formData.coolerType:", formData.coolerType);
      const token = localStorage.getItem("accessToken");
      const response = await Api.get(
        `${API_BASE_URL}/Customer/coolers-and-cities`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      // بررسی کنید که داده‌های API شامل coolers باشد.
      console.log("📌 داده‌های دریافت شده از API:", response.data.coolers);
      let total = 0;
      if (!Array.isArray(formData.coolerType) || formData.coolerType.length === 0) {
        console.warn("⚠️ هیچ کولری انتخاب نشده است.");
        return;
      }
      // فرض: formData.coolerType آرایه‌ای از اشیاء { coolerId, count } است.
      response.data.coolers.forEach((cooler) => {
        // یافتن انتخاب کاربر بر اساس Id یا Model؛ اینجا فرض می‌کنیم selectedCooler.coolerId با cooler.Id همخوانی دارد.
        formData.coolerType.forEach((selectedCooler) => {
          if (String(cooler.Id).trim() === String(selectedCooler.coolerId).trim()) {
            total += cooler.Price * selectedCooler.count;
          }
        });
      });
      if (total > 0) {
        console.log("✅ مبلغ نهایی محاسبه شده:", total);
        setTotalPrice(total);
        updateFormData("totalPrice", total);
      } else {
        console.error("❌ قیمت کولر انتخابی یافت نشد.");
      }
    } catch (err) {
      console.error("❌ خطا در دریافت قیمت:", err);
      setError("مشکلی در دریافت قیمت وجود دارد.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrice();
  }, [JSON.stringify(formData.coolerType)]);


  // تابع پرداخت
  const handlePayment = async () => {
    if (!confirm) {
      alert("لطفاً مبلغ را تأیید کنید.");
      return;
    }
    console.log("📌 اطلاعات فرم قبل از ارسال:", formData);
    if (process.env.NODE_ENV === "development") {
      try {
        setLoading(true);
        // ارسال فرم به بک‌اند با وضعیت pending
        const token = localStorage.getItem("accessToken");
        const response = await Api.post(`${API_BASE_URL}/ServiceRequest/create-service-requests`,
          { headers: { Authorization: `Bearer ${token}` } }, {
          ...formData,
          totalPrice,
          paymentMethod,
          paymentStatus: "pending",
        });
        const transactionId = response.data.transactionId;
        localStorage.setItem("pendingTransaction", transactionId);
        localStorage.setItem("pendingFormData", JSON.stringify(formData));
        console.log("✅ تراکنش ثبت شد، ID تراکنش:", transactionId);
        alert("پرداخت شما ثبت شد! حالا باید هدایت به درگاه شبیه‌سازی شود.");
        // هدایت به صفحه پرداخت موفق
        setTimeout(() => {
          navigate("/payment-success", { state: { transactionId, formData } });
        }, 2000);
      } catch (err) {
        console.error("خطا در ثبت پرداخت:", err);
        setError("پرداخت انجام نشد. لطفاً دوباره تلاش کنید.");
      } finally {
        setLoading(false);
      }
    } else {
      // در محیط تولید (production)، از یکی از روش‌های واقعی پرداخت استفاده کنید.
      // مثال:
      /*
      try {
        setLoading(true);
        const response = await axios.post("http://localhost:8000/api/initiate-payment", {
          totalPrice,
          paymentMethod,
          userId: formData.userId,
        });
        if (response.data.paymentUrl) {
          localStorage.setItem("pendingPayment", JSON.stringify({ totalPrice, paymentMethod }));
          window.location.href = response.data.paymentUrl;
        } else {
          setError("مشکلی در پردازش پرداخت به وجود آمد.");
        }
      } catch (err) {
        console.error("خطا در ارسال پرداخت:", err);
        setError("پرداخت انجام نشد. لطفاً دوباره تلاش کنید.");
      } finally {
        setLoading(false);
      }
      */
    }
  };

  return (
    <div className="p-6 bg-white max-w-md mx-auto shadow-md flex flex-col h-[80vh]">
      {loading ? (
        <p className="text-gray-600 text-center">⏳ در حال دریافت اطلاعات...</p>
      ) : error ? (
        <p className="text-red-500 text-center">{error}</p>
      ) : (
        <>
          {/* نمایش اطلاعات انتخاب‌شده */}
          <div className="border-b-2 border-secondary p-4 rounded-md shadow-sm mb-6">
            <h3 className="text-lg font-semibold text-gray-700 text-center mb-3">
              اطلاعات انتخاب‌شده:
            </h3>
            <div className="mb-4">
              <h4 className="font-semibold">کولرها:</h4>
              {formData.coolerType && formData.coolerType.length > 0 ? (
                <ul className="list-disc list-inside">
                  {formData.coolerType.map((cooler, index) => {
                    // یافتن اطلاعات دقیق کولر از داده‌های API
                    // فرض کنید selectedCooler شامل { coolerId, count } است.
                    return (
                      <li key={index} className="text-gray-700">
                        {cooler.count} عدد از {cooler.brand} {cooler.size}{" "}
                        {/* اگر قیمت هر واحد از API گرفته شده باشد */}
                        (قیمت هر واحد: {Number(cooler.price).toLocaleString()} تومان)
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p>هیچ کولری انتخاب نشده است.</p>
              )}
            </div>
          </div>
          {/* نمایش مبلغ کل */}
          <div className="border-b-2 border-secondary p-4 rounded-md shadow-md flex flex-col items-center mb-6">
            <p className="text-lg font-semibold text-gray-700">مبلغ کل:</p>
            <p className="text-2xl font-bold text-blue-900">
              {totalPrice.toLocaleString()} تومان
            </p>
          </div>
          {/* انتخاب روش پرداخت */}
          <div className="mb-6">
            <p className="text-gray-700 font-semibold mb-2">
              انتخاب روش پرداخت:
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
                <span
                  className={`px-4 py-2 border rounded-md transition ${
                    paymentMethod === "cash"
                      ? "bg-blue-500 text-white"
                      : "bg-white text-gray-700 border-gray-300"
                  }`}
                >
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
                <span
                  className={`px-4 py-2 border rounded-md transition ${
                    paymentMethod === "installment"
                      ? "bg-blue-500 text-white"
                      : "bg-white text-gray-700 border-gray-300"
                  }`}
                >
                  اقساطی
                </span>
              </label>
            </div>
          </div>
          {/* تأیید مبلغ */}
          <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-md shadow-sm mb-6">
            <input
              type="checkbox"
              checked={confirm}
              onChange={() => setConfirm(!confirm)}
              className="w-5 h-5 text-blue-500 cursor-pointer"
            />
            <span className="text-gray-700">مبلغ را تأیید می‌کنم</span>
          </div>
          {/* دکمه‌های کنترل */}
          <div className="flex justify-between">
            <Button onClick={onPrevious} className="bg-gray-400 w-1/3">
              مرحله قبل
            </Button>
            <Button onClick={handlePayment} className="bg-green-500 w-1/3" disabled={loading}>
              {loading ? "⏳ در حال پرداخت..." : "پرداخت"}
            </Button>
          </div>
        </>
      )}
    </div>
  );
};

export default StepFive;

