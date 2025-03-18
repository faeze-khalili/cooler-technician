
import React, { useState } from "react";
import { ClipLoader } from "react-spinners"; // اسپینر بارگذاری
import InputComponent from "./InputComponent";
import Button from "../button/ButtonCom";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa"; // آیکون‌های فلش

const StepFour = ({ onNext, onPrevious, formData, updateFormData }) => {

  const [bondDetails, setBondDetails] = useState(formData.bondDetails || ""); // اطلاعات سفته
  const [image, setImage] = useState(null); // ذخیره تصویر
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [imageError, setImageError] = useState(""); // خطای تصویر

  // مدیریت تغییرات ورودی تصویر
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    // بررسی فرمت فایل
    if (!file) return;

    const validFormats = ["image/jpeg", "image/png", "image/jpg"];
    if (!validFormats.includes(file.type)) {
      setImageError("فقط فرمت‌های JPG, JPEG, PNG پشتیبانی می‌شوند.");
      setImage(null);
      return;
    }

    // بررسی حجم فایل
    if (file.size > 5 * 1024 * 1024) {
      setImageError("حجم فایل باید کمتر از ۵ مگابایت باشد.");
      setImage(null);
      return;
    }

    setImageError("");
    setImage(file);
  };

  // مدیریت ارسال فرم به مرحله بعد
  const handleSubmit = () => {
    if (!image) {
      setError("لطفاً تصویر سفته الکترونیک را آپلود کنید.");
      return;
    }

    setLoading(true);
    setError(null);

    // به روز رسانی داده‌ها در context
    updateFormData("bondDetails", bondDetails); // جزئیات سفته
    updateFormData("safteImage", image); // تصویر سفته الکترونیک

    setTimeout(() => {
      setLoading(false);
      onNext(); // انتقال به مرحله بعدی
    }, 1000);
  };

  return (
    <div className="p-4 bg-white max-w-md mx-auto pb-20 h-[70vh]">
      <p>لطفاً اطلاعات سفته را وارد کنید:</p>

      {/* اطلاعات سفته */}
      <textarea
        className="w-full border rounded py-2 px-3 mb-4"
        placeholder="اطلاعات سفته الکترونیک"
        value={bondDetails}
        onChange={(e) => setBondDetails(e.target.value)}
      />

      {/* ورودی تصویر برای سفته الکترونیک */}
      <div className="mt-4">
        <label className="block text-sm font-medium text-gray-700">
          آپلود تصویر سفته الکترونیک
        </label>
        <InputComponent
          type="file"
          accept="image/jpeg, image/png, image/jpg"
          onChange={handleImageChange}
          className="w-full p-2 border rounded"
        />
        {imageError && <p className="text-red-500 mt-2">{imageError}</p>}
      </div>

      {error && <p className="text-red-500 mt-2">{error}</p>}

      {/* دکمه‌های کنترل */}
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white p-4 flex justify-between gap-4">
      <Button
          className="rounded w-[45%] border-blue-600"
          onClick={onPrevious}

          >
          <FaArrowRight />
          مرحله قبل
        </Button>
        <Button
          onClick={handleSubmit} // ذخیره اطلاعات و انتقال به مرحله بعد
          className={`rounded w-[45%] border-blue-600 ${
            loading
              // ? "bg-gray-400 text-gray-700 cursor-not-allowed"
              // : "bg-green-500 text-white hover:bg-green-600"
          }`}
          disabled={loading} // غیرفعال کردن دکمه هنگام لودینگ
        >
          {loading ? "در حال انتقال..." : "مرحله بعد"}
          <FaArrowLeft />
        </Button>
      </div>
    </div>
  );
};

export default StepFour;
