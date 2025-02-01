import React, { useState, useEffect } from "react";
import axios from "axios";
import Button from "../button/ButtonCom";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";

const FinalSubmit = ({ onNext, onPrevious, formData }) => {
  const [accepted, setAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [imageUrl, setImageUrl] = useState(null);

  useEffect(() => {
    if (formData.safteImage && formData.safteImage instanceof File) {
      const url = URL.createObjectURL(formData.safteImage);
      setImageUrl(url);
    }
    return () => {
      if (imageUrl) URL.revokeObjectURL(imageUrl);
    };
  }, [formData.safteImage, imageUrl]);

  const handleSubmit = async () => {
    if (!accepted) {
      setError("برای ارسال فرم باید قوانین و مقررات را بپذیرید.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      console.log("Form Data being sent:", formData);
      const response = await axios.post(
        "http://localhost:8000/formSubmit",
        formData
      );

      if (response.status === 201) {
        setSuccess(true);
        setTimeout(() => {
          onNext(); // تابع هدایت را صدا بزنید
        }, 2000);
      } else {
        setError("مشکلی در ارسال داده‌ها وجود دارد.");
      }
    } catch (err) {
      setError("خطا در ارتباط با سرور.");
    }

    setLoading(false);
  };

  return (
    <div className="p-4 bg-white rounded-lg max-w-md mx-auto pb-20 shadow-md h-[70vh]">
      {/* <h2 className="text-2xl font-bold text-center mb-4">📋 اطلاعات شما</h2> */}

      {/* نمایش اطلاعات در جدول */}
      <table className="w-full border-collapse border border-gray-300">
        <tbody>
          <tr>
            <td className="border px-3 py-2 font-semibold">نام و نام خانوادگی</td>
            <td className="border px-3 py-2">{formData.firstName} {formData.lastName}</td>
          </tr>
          <tr>
            <td className="border px-3 py-2 font-semibold">شماره تماس</td>
            <td className="border px-3 py-2">{formData.phone}</td>
          </tr>
          <tr>
            <td className="border px-3 py-2 font-semibold">شماره ملی</td>
            <td className="border px-3 py-2">{formData.nationalCode}</td>
          </tr>
          <tr>
            <td className="border px-3 py-2 font-semibold">آدرس</td>
            <td className="border px-3 py-2">{formData.address}</td>
          </tr>
         
          <tr>
            <td className="border px-3 py-2 font-semibold">تصویر سفته</td>
            <td className="border px-3 py-2">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt="Uploaded Safte Image"
                  className="w-32 h-32 object-cover rounded-lg shadow-md"
                />
              ) : (
                "تصویری آپلود نشده است"
              )}
            </td>
          </tr>
        </tbody>
      </table>

      <div className="mt-6">
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={accepted}
            onChange={(e) => setAccepted(e.target.checked)}
            className="mr-2"
          />
          <span>من قوانین و مقررات را می‌پذیرم</span>
        </label>
      </div>

      {/* دکمه‌ها */}
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white p-4 flex justify-between gap-4 shadow-lg">
        <Button className="rounded w-[45%]" onClick={onPrevious}>
          <FaArrowRight />
          مرحله قبل
        </Button>
        <Button
          className={`rounded w-[45%] ${
            loading ? "bg-gray-400 text-gray-700 cursor-not-allowed" : ""
          }`}
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? "در حال ارسال..." : "ارسال فرم"}
          <FaArrowLeft />
        </Button>
      </div>

      {error && <p className="text-red-500 mt-2">{error}</p>}
      {success && <p className="text-green-500 mt-2">✅ فرم با موفقیت ارسال شد!</p>}
    </div>
  );
};

export default FinalSubmit;



// import React, { useState, useEffect, useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import { AuthContext } from "../../context/AuthContext"; // برای لاگین خودکار
// import { submitForm } from "../../services/Api"; // استفاده از API
// import Cookie from "js-cookie";
// import Button from "../button/ButtonCom";
// import { FaArrowRight, FaArrowLeft } from "react-icons/fa";

// const FinalSubmit = ({ onPrevious, formData }) => {
//   const navigate = useNavigate();
//   const { login } = useContext(AuthContext); // استفاده از login از کانتکست
//   const [accepted, setAccepted] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [success, setSuccess] = useState(false);

//   const handleSubmit = async () => {
//     if (!accepted) {
//       setError("برای ارسال فرم باید قوانین و مقررات را بپذیرید.");
//       return;
//     }

//     setLoading(true);
//     setError(null);

//     try {
//       // ارسال فرم به سرور
//       const response = await submitForm(formData);

//       if (response?.accessToken && response?.refreshToken) {
//         // ذخیره‌ی توکن‌ها در کوکی
//         Cookie.set("accessToken", response.accessToken, { expires: 1 });
//         Cookie.set("refreshToken", response.refreshToken, { expires: 7 });

//         // آپدیت کاربر در AuthContext
//         login(response.user.phone, ""); // چون کاربر از قبل فرم رو پر کرده، نیازی به OTP مجدد نیست

//         setSuccess(true);
//         setTimeout(() => navigate("/dashboard"), 2000);
//       } else {
//         setError("مشکلی در دریافت اطلاعات از سرور وجود دارد.");
//       }
//     } catch (err) {
//       setError("خطا در ارتباط با سرور.");
//     }

//     setLoading(false);
//   };

//   return (
//     <div className="p-4 bg-white rounded-lg max-w-lg mx-auto pb-20 shadow-md">
//       <div className="mt-6">
//         <label className="flex items-center">
//           <input
//             type="checkbox"
//             checked={accepted}
//             onChange={(e) => setAccepted(e.target.checked)}
//             className="mr-2"
//           />
//           <span>من قوانین و مقررات را می‌پذیرم</span>
//         </label>
//       </div>

//       <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white p-4 flex justify-between gap-4 shadow-lg">
//         <Button className="rounded w-[45%]" onClick={onPrevious}>
//           <FaArrowRight />
//           مرحله قبل
//         </Button>
//         <Button
//           className={`rounded w-[45%] ${
//             loading ? "bg-gray-400 text-gray-700 cursor-not-allowed" : ""
//           }`}
//           onClick={handleSubmit}
//           disabled={loading}
//         >
//           {loading ? "در حال ارسال..." : "ارسال فرم"}
//           <FaArrowLeft />
//         </Button>
//       </div>

//       {error && <p className="text-red-500 mt-2">{error}</p>}
//       {success && <p className="text-green-500 mt-2">✅ فرم با موفقیت ارسال شد! در حال هدایت...</p>}
//     </div>
//   );
// };

// export default FinalSubmit;
