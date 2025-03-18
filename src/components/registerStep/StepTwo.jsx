
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import InputComponent from "./InputComponent";
import Button from "../button/ButtonCom";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
import BirthDatePicker from "../registerStep/BirthdayPicker"; // کامپوننت تاریخ شمسی

// اعتبارسنجی فرم
const validationSchema = yup.object({
  firstName: yup
    .string()
    .required("نام اجباری است")
    .matches(/^[\u0600-\u06FF\s]+$/, "فقط حروف فارسی مجاز است"),
  lastName: yup
    .string()
    .required("نام خانوادگی اجباری است")
    .matches(/^[\u0600-\u06FF\s]+$/, "فقط حروف فارسی مجاز است"),
  nationalCode: yup
    .string()
    .required("کد ملی اجباری است")
    .matches(/^\d{10}$/, "کد ملی باید 10 رقم باشد"),
  birthDate: yup
    .string()
    .required("تاریخ تولد اجباری است"),
});

const StepTwo = ({ onNext, onPrevious, formData, updateFormData }) => {
  const {
    register,
    handleSubmit,
    setValue, // برای تنظیم مقادیر
    getValues, // برای دریافت مقادیر
    formState: { errors },
  } = useForm({
    defaultValues: {
      firstName: formData.firstName || "",
      lastName: formData.lastName || "",
      nationalCode: formData.nationalCode || "",
      birthDate: formData.birthDate || "",
    },
    resolver: yupResolver(validationSchema),
  });

  const onSubmit = (data) => {
    updateFormData("firstName", data.firstName);
    updateFormData("lastName", data.lastName);
    updateFormData("nationalCode", data.nationalCode);
    updateFormData("birthDate", data.birthDate); // ثبت تاریخ تولد
    onNext(); // انتقال به مرحله بعد
  };

  return (
    <div className="p-4 bg-white max-w-md mx-auto shadow-md flex flex-col h-[70vh]">
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* نام و نام خانوادگی */}
        <div className="flex gap-4 my-4 flex-grow">
          {/* نام */}
          <div className="w-1/2">
            <InputComponent
              {...register("firstName")}
              type="text"
              label="نام"
              className={`w-full border rounded-lg px-3 py-2 ${
                errors.firstName ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.firstName && (
              <p className="text-red-500 text-sm mt-1">
                {errors.firstName.message}
              </p>
            )}
          </div>

          {/* نام خانوادگی */}
          <div className="w-1/2">
            <InputComponent
              {...register("lastName")}
              type="text"
              label="نام خانوادگی"
              className={`w-full border rounded-lg px-3 py-2 ${
                errors.lastName ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.lastName && (
              <p className="text-red-500 text-sm mt-1">
                {errors.lastName.message}
              </p>
            )}
          </div>
        </div>

        {/* شماره ملی */}
        <div className="mb-4">
          <InputComponent
            {...register("nationalCode")}
            type="text"
            label="کد ملی"
            className={`w-full border rounded-lg px-3 py-2 ${
              errors.nationalCode ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errors.nationalCode && (
            <p className="text-red-500 text-sm mt-1">
              {errors.nationalCode.message}
            </p>
          )}
        </div>

        {/* تاریخ تولد */}
        <div className="mb-4">
          {/* <label className="block text-sm font-medium text-gray-700">
            تاریخ تولد
          </label> */}
          <BirthDatePicker
            onDateChange={(date) => {
              setValue("birthDate", date); // تنظیم تاریخ در react-hook-form
              updateFormData("birthDate", date); // ذخیره تاریخ در کانتکست
            }}
            initialValue={getValues("birthDate")}
          />
          {errors.birthDate && (
            <p className="text-red-500 text-sm mt-1">{errors.birthDate.message}</p>
          )}
        </div>

        {/* دکمه‌ها */}
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white p-4 flex justify-between gap-4">
        <Button
            type="button"
            onClick={onPrevious}
            className="rounded w-[45%] border-blue-600"
            >
            <FaArrowRight />
            مرحله قبل
          </Button>
          <Button 
          type="submit"
          className="rounded w-[45%] border-blue-600 "
          >
            مرحله بعدی <FaArrowLeft />
          </Button>
        </div>
      </form>
    </div>
  );
};

export default StepTwo;
