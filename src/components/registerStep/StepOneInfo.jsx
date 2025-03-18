import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import InputComponent from "./InputComponent";
import Button from "../button/ButtonCom";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";

const schema = yup.object().shape({
  fullName: yup
    .string()
    .required("وارد کردن نام و نام خانوادگی الزامی است")
    .matches(/^[\u0600-\u06FF\s]+$/, "فقط حروف فارسی مجاز است"),
  phone: yup
    .string()
    .matches(/^09\d{9}$/, "شماره موبایل باید با 09 شروع شده و 11 رقم باشد.")
    .required("وارد کردن شماره موبایل الزامی است."),
});

const StepOneInfo = ({ onNext, formData, updateFormData }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      fullName: formData.fullName || "",
      phone: formData.phone || "",
    },
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    updateFormData("fullName", data.fullName);
    updateFormData("phone", data.phone);
    onNext();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-4 bg-white shadow-md max-w-md mx-auto h-[70vh] relative">
      <div className="space-y-8 mb-20">
        <InputComponent
          type="text"
          placeholder="نام و نام خانوادگی"
          label="نام و نام خانوادگی"
          {...register("fullName")}
          className="w-full border border-gray-300 rounded m-4 py-2 px-3 focus:border-blue-500"
        />
        {errors.fullName && (
          <p className="text-red-500 text-sm mt-1 mx-4">{errors.fullName.message}</p>
        )}

        <InputComponent
          type="tel"
          placeholder="شماره موبایل"
          label="شماره موبایل"
          {...register("phone")}
          className="w-full border border-gray-300 rounded m-4 py-2 px-3 focus:border-blue-500"
        />
        {errors.phone && (
          <p className="text-red-500 text-sm mt-1 mx-4">{errors.phone.message}</p>
        )}
      </div>
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white p-4 flex justify-between gap-4">
        <Button
          type="button"
          onClick={() => (window.location.href = "/")}
          className="rounded w-[45%] border-blue-600"
        >
          <FaArrowRight />
          صفحه اصلی
        </Button>
        <Button type="submit" className="rounded w-[45%] border-blue-600">
          مرحله بعد <FaArrowLeft />
        </Button>
      </div>
    </form>
  );
};

export default StepOneInfo;
