import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { useFormContext } from "../../context/FormContext";
import { submitForm } from "../../services/Api";
import Cookie from "js-cookie";
import Button from "../button/ButtonCom";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";

const FinalSubmit = ({ onPrevious }) => {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const { formData = {} } = useFormContext();
  const [accepted, setAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [imageUrl, setImageUrl] = useState(null);

  // ⬇️ نمایش پیش‌نمایش تصویر سفته
  useEffect(() => {
    if (formData?.safteImage && formData.safteImage instanceof File) {
      const url = URL.createObjectURL(formData.safteImage);
      setImageUrl(url);
      return () => URL.revokeObjectURL(url);
    }
  }, [formData.safteImage]);
  console.log("📌 مناطق کاری انتخاب‌شده:", formData.regions);


  // ✅ ارسال فرم و لاگین کاربر
  const handleSubmit = async () => {
    if (!accepted) {
      setError("برای ارسال فرم باید قوانین و مقررات را بپذیرید.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      console.log("📤 در حال ارسال اطلاعات به سرور:", formData);

      // 1️⃣ تبدیل `formData` به `FormData`
      const data = new FormData();
      Object.keys(formData).forEach((key) => {
        if (key === "safteImage" && formData.safteImage instanceof File) {
          data.append("safteImage", formData.safteImage);
        } else if (Array.isArray(formData[key])) {
          formData[key].forEach((item) => data.append(`${key}[]`, item)); // 🔥 پشتیبانی از آرایه (regions)
        } else {
          data.append(key, formData[key]);
        }
      });
      // 2️⃣ ارسال درخواست با `Content-Type: multipart/form-data`
      console.log(
        "📤 اطلاعات نهایی برای ارسال:",
        Object.fromEntries(data.entries())
      ); // 🔥 بررسی مقدار نهایی

      const response = await submitForm(data);

      if (response?.data?.accessToken && response?.data?.refreshToken) {
        Cookie.set("accessToken", response.data.accessToken, { expires: 1 });
        Cookie.set("refreshToken", response.data.refreshToken, { expires: 7 });

        await login(response.data.user.phone, "");
        setSuccess(true);
        setTimeout(() => navigate("/dashboard"), 2000);
      } else {
        setError("❌ مشکلی در دریافت اطلاعات از سرور وجود دارد.");
      }
    } catch (err) {
      console.error("🚨 خطا در ارسال فرم:", err);
      setError("❌ خطا در ارتباط با سرور.");
    }

    setLoading(false);
  };

  return (
    <div className="p-4 bg-white max-w-md mx-auto pb-20 shadow-md h-[80vh]">
      <table className="w-full border-collapse border border-gray-300">
        <tbody>
          <tr>
            <td className="border px-3 py-2 font-semibold">نام</td>
            <td className="border px-3 py-2">
              {formData.firstName} {formData.lastName}
            </td>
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
            <td className="border px-3 py-2 font-semibold">مناطق کاری</td>
            <td className="border px-3 py-2">
              {formData.regions && formData.regions.length > 0
                ? formData.regions.join(", ") // ✅ نمایش مناطق با کاما جدا شده
                : "انتخاب نشده"}
            </td>{" "}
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
                  className="w-16 h-16 object-cover rounded-lg shadow-md"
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

      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white p-4 flex justify-between gap-4 shadow-lg">
        <Button className="rounded w-[45%]" onClick={onPrevious}>
          <FaArrowRight />
          مرحله قبل
        </Button>
        <Button
          className="rounded w-[45%]"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? "در حال ارسال..." : "ارسال فرم"}
          <FaArrowLeft />
        </Button>
      </div>

      {error && <p className="text-red-500 mt-2">{error}</p>}
      {success && (
        <p className="text-green-500 mt-2">✅ فرم با موفقیت ارسال شد!</p>
      )}
    </div>
  );
};

export default FinalSubmit;
