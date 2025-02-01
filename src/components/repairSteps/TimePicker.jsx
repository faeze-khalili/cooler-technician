import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useFormContext } from "../../context/FormContext";
import Button from "../button/ButtonCom";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";

// داده‌های تاریخ و زمان
const dates = [
  { id: 1, day: "امروز", date: "۲ بهمن" },
  { id: 2, day: "فردا", date: "۳ بهمن" },
  { id: 3, day: "پنج‌شنبه", date: "۴ بهمن" },
  { id: 4, day: "جمعه", date: "۵ بهمن" },
];
const times = ["۱۰ الی ۱۲", "۱۲ الی ۱۴", "۱۴ الی ۱۶", "۱۶ الی ۱۸", "۱۸ الی ۲۰", "۲۰ الی ۲۲"];

// **اعتبارسنجی فرم با Yup**
const schema = yup.object().shape({
  selectedDate: yup.object().required("لطفاً یک تاریخ انتخاب کنید."),
  selectedTime: yup.string().required("لطفاً یک زمان را انتخاب کنید."),
});

const TimePicker = ({ onNext, onPrevious }) => {
  const { formData, updateFormData } = useFormContext();
  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      selectedDate: formData.selectedDate || null,
      selectedTime: formData.selectedTime || null,
    },
  });

  // مقادیر انتخاب‌شده را مشاهده کنید
  const selectedDate = watch("selectedDate");
  const selectedTime = watch("selectedTime");

  // **ارسال فرم و ذخیره در `formData`**
  const onSubmit = (data) => {
    updateFormData("selectedDate", data.selectedDate);
    updateFormData("selectedTime", data.selectedTime);
    onNext();
  };

  return (
    <div className="p-4 bg-white rounded-md max-w-lg mx-auto h-[70vh] pb-20 shadow-md">
      <h2 className="text-lg font-bold mb-4 text-center">چه زمانی به این سرویس نیاز دارید؟</h2>

      {/* انتخاب تاریخ */}
      <div className="flex justify-between gap-3 mb-4">
        {dates.map((date) => (
          <button
            key={date.id}
            onClick={() => setValue("selectedDate", date)}
            className={`w-1/4 py-2 border rounded-lg text-sm text-center ${
              selectedDate?.id === date.id ? "bg-primary-blue text-white" : "border-gray-300"
            }`}
          >
            {date.day} <br />
            {date.date}
          </button>
        ))}
      </div>
      {/* نمایش پیام خطای تاریخ */}
      {errors.selectedDate && (
        <p className="text-red-500 text-xs text-center">{errors.selectedDate.message}</p>
      )}

      {/* انتخاب زمان */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        {times.map((time, index) => (
          <button
            key={index}
            onClick={() => setValue("selectedTime", time)}
            className={`py-2 border rounded-lg text-sm ${
              selectedTime === time ? "bg-green-500 text-white" : "border-gray-300"
            }`}
          >
            {time}
          </button>
        ))}
      </div>
      {/* نمایش پیام خطای زمان */}
      {errors.selectedTime && (
        <p className="text-red-500 text-xs text-center">{errors.selectedTime.message}</p>
      )}

      {/* نمایش زمان انتخابی */}
      {selectedDate && selectedTime && (
        <p className="text-center text-blue-600 font-semibold mt-3">
          زمان انتخابی شما: {selectedDate.date} - {selectedTime}
        </p>
      )}

      {/* دکمه‌های کنترلی */}
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white p-4 flex justify-between gap-4">
        <Button onClick={onPrevious} className="rounded sm:w-auto">
          <FaArrowRight /> مرحله قبل
        </Button>
        <Button onClick={handleSubmit(onSubmit)} className="rounded sm:w-auto">
          مرحله بعدی <FaArrowLeft />
        </Button>
      </div>
    </div>
  );
};

export default TimePicker;

