import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import InputComponent from "./InputComponent";
import Button from "../button/ButtonCom";
import { FaArrowLeft } from "react-icons/fa";
import { TiTickOutline } from "react-icons/ti";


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
    formState: { errors, touchedFields },
  } = useForm({
    mode: "onChange",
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
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="p-4 bg-white shadow-md max-w-xl mx-auto h-screen relative"
    >
      <div className="space-y-8 mb-20 my-4 flex-grow">
        <InputComponent
          type="text"
          placeholder="نام و نام خانوادگی"
          label="نام و نام خانوادگی"
          {...register("fullName")}
          error={errors.fullName?.message}
          touched={touchedFields.fullName}
          className="w-full border border-gray-300 rounded m-4 py-2 px-3 focus:border-blue-500 focus:outline-none"
        />
        {/* {errors.fullName && (
          <p className="text-red-500 text-sm mt-1 mx-4">
            {errors.fullName.message}
          </p>
        )} */}

        <InputComponent
          type="tel"
          placeholder="شماره موبایل"
          label="شماره موبایل"
          {...register("phone")}
          error={errors.phone?.message} 
          touched={touchedFields.phone} 
          className="w-full border border-gray-300 rounded m-4 py-2 px-3 focus:border-blue-500 focus:outline-none"
        />
        {/* {errors.phone && (
          <p className="text-red-500 text-sm mt-1 mx-4">
            {errors.phone.message}
          </p>
        )} */}
        <p className="text-primary-blue text-sm mx-4">
          <TiTickOutline className="inline-block mx-2 text-secondary text-lg" />
          دقت کنید که شماره موبایل ارائه شده تنها راه ارتباطی با شما خواهد بود.
        </p>
      </div>
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-lg p-4 bg-white flex flex-col gap-3">
        <Button type="submit" className="rounded w-full">
          مرحله بعد <FaArrowLeft />
        </Button>
        <a
          href="/"
          className="text-gray-500 hover:text-blue-800 transition-all cursor-pointer text-sm text-center"
        >
          صفحه اصلی
        </a>
      </div>
    </form>
  );
};

export default StepOneInfo;
