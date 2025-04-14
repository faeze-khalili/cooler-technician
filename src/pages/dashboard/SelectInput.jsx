import React from "react";
import { useField } from "formik";
import { FaCheckCircle } from "react-icons/fa";


export const SelectInput = ({ label, options, ...props }) => {
  const [field, meta] = useField(props);
  const isError = meta.touched && meta.error;
  const isValid = meta.touched && !meta.error;

  return (
    <div className="relative mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <select
        {...field}
        {...props}
        className={`w-full px-4 py-2 border rounded-md outline-none focus:ring-2 transition 
          ${isError ? "border-red-500 focus:ring-red-300" : isValid ? "border-green-500 focus:ring-green-300" : "border-gray-300 focus:ring-blue-300"}`}
      >
        <option value="">انتخاب کنید</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      {/* تیک ✔️ کنار Select */}
      {isValid && (
        <FaCheckCircle className="absolute left-2 top-9 text-green-500 text-xl" />
      )}

      {/* ارور */}
      {isError && <div className="text-red-500 text-xs mt-1">{meta.error}</div>}
    </div>
  );
};
export default SelectInput;