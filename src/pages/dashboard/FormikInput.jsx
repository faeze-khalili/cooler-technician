import React, { useState, useEffect } from "react";
import { useField, useFormikContext } from "formik";
import { FaCheckCircle } from "react-icons/fa";

// ورودی متنی
export const Input = ({ label, type = "text", ...props }) => {
  const [field, meta] = useField(props);
  const isError = meta.touched && meta.error;
  const isValid = meta.touched && !meta.error;

  return (
    <div className="relative mb-4">
      <label
        htmlFor={props.name}
        className="block text-sm font-medium text-gray-700 mb-1"
      >
        {label}
      </label>
      <input
        {...field}
        {...props}
        type={type}
        className={`w-full px-4 py-2 border rounded-md outline-none focus:ring-2 transition 
          ${
            isError
              ? "border-red-500 focus:ring-red-300"
              : isValid
              ? "border-green-500 focus:ring-green-300"
              : "border-gray-300 focus:ring-blue-300"
          }`}
      />
      {isValid && (
        <FaCheckCircle className="absolute left-2 top-9 text-green-500 text-xl" />
      )}
      {isError && <div className="text-red-500 text-xs mt-1">{meta.error}</div>}
    </div>
  );
};

// ورودی فایل
export const FileInput = ({ label, name }) => {
  const { setFieldValue, setFieldError, setFieldTouched } = useFormikContext();
  const [field, meta] = useField(name);
  const [preview, setPreview] = useState(null);

  const isError = meta.touched && meta.error;
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFieldTouched(name, true);

    if (!file) return;

    if (!["image/jpeg", "image/png"].includes(file.type)) {
      setFieldError(name, "فرمت مجاز نیست. فقط JPG و PNG.");
      setPreview(null);
    } else if (file.size > 500000) {
      setFieldError(name, "حجم فایل نباید بیش از 500 کیلوبایت باشد.");
      setPreview(null);
    } else {
      setFieldError(name, null);
      setFieldValue(name, file);

      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    // نمایش تصویر اولیه اگر فایل قبلاً آپلود شده بود
    if (typeof field.value === "string") {
      setPreview(`data:image/jpeg;base64,${field.value}`);
    }
  }, [field.value]);

  return (
    <div className="relative mb-4">
      <label
        htmlFor={name}
        className="block text-sm font-medium text-gray-700 mb-1"
      >
        {label}
      </label>

      {/* متن کمکی کنار فیلد */}
      <p className="text-xs text-gray-500 mb-1">
        فقط فرمت JPG یا PNG. حداکثر حجم 500KB
      </p>

      <input
        type="file"
        accept="image/jpeg, image/png"
        onChange={handleFileChange}
        className={`w-full px-4 py-2 border rounded-md outline-none focus:ring-2 transition 
          ${
            isError
              ? "border-red-500 focus:ring-red-300"
              : "border-gray-300 focus:ring-blue-300"
          }`}
      />

      {/* ارور زیر فیلد */}
      {isError && <div className="text-red-500 text-xs mt-1">{meta.error}</div>}
    
      {/* پیش‌نمایش عکس */}
      {preview && (
        <div className="mt-3">
          <p className="text-sm text-gray-600 mb-1">پیش‌نمایش عکس:</p>
          <img
            src={preview}
            alt="پیش‌نمایش"
            className="w-32 h-32 object-cover rounded shadow"
          />
        </div>
      )}
    </div>
  );
};
