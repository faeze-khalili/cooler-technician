import React, { useState, useEffect, useCallback } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Button from "../button/ButtonCom";
import { FaArrowRight, FaArrowLeft, FaCheckCircle } from "react-icons/fa";
import useCoolerData from "../../hooks/useCoolerData";
import { toast } from "react-toastify";
import { showToastOnce, TOAST_IDS } from "../../services/toastService";
import { TiTickOutline } from "react-icons/ti";

const schema = yup.object().shape({
  coolerCounts: yup
    .object()
    .test("at-least-one", "حداقل یک کولر را انتخاب کنید.", (value) =>
      Object.values(value).some((count) => count > 0)
    ),
});

const StepFour = ({ onNext, onPrevious, formData, updateFormData }) => {
  const {
    data: availableCoolers,
    loading: fetchLoading,
    error: fetchError,
  } = useCoolerData();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      coolerCounts: formData.coolerCounts || {},
    },
    resolver: yupResolver(schema),
  });

  // حالت مربوط به تعداد کولرهای انتخاب‌شده
  const coolerCounts = watch("coolerCounts");

  // بهینه‌سازی updateFormData با useCallback
  const updateFormDataSafe = useCallback(
    (key, value) => {
      updateFormData(key, value);
    },
    [updateFormData]
  );

  // جلوگیری از re-render بی‌نهایت
  useEffect(() => {
    if (
      JSON.stringify(formData.coolerCounts) !== JSON.stringify(coolerCounts)
    ) {
      updateFormDataSafe("coolerCounts", coolerCounts);
    }
  }, [coolerCounts, updateFormDataSafe, formData.coolerCounts]);

  // توابع افزایش و کاهش تعداد کولر
  const handleIncrement = (id) => {
    setValue(`coolerCounts.${id}`, (coolerCounts[id] || 0) + 1);
  };

  useEffect(() => {
    if (errors.coolerCounts?.message) {
      // toast.error(errors.coolerCounts.message);
      showToastOnce(TOAST_IDS.STEP_FOUR_ERROR, errors.coolerCounts.message);
      showToastOnce(errors.coolerCounts.message, "error", TOAST_IDS.ERROR);
    }
  }, [errors.coolerCounts]);

  const handleDecrement = (id) => {
    if ((coolerCounts[id] || 0) > 0) {
      setValue(`coolerCounts.${id}`, coolerCounts[id] - 1);
    }
  };

  // ارسال فرم و ذخیره اطلاعات انتخاب‌شده
  const onSubmit = (data) => {
    updateFormDataSafe("coolerCounts", coolerCounts);

    // پیدا کردن کولرهای انتخاب‌شده از داده‌های API
    const selectedCoolers = availableCoolers
      .filter((cooler) => data.coolerCounts[cooler.Id] > 0)
      .map((cooler) => ({
        Id: cooler.Id,
        Title: cooler.Title,
        ManufactureYear: cooler.ManufactureYear,
        Brand: cooler.Brand,
        count: data.coolerCounts[cooler.Id],
        price: cooler.Price,
        selectedServices: (cooler.RelatedServices || []).map((service) => ({
          Id: service.Id,
          Title: service.Title,
          Price: service.Price,
          IsAutoAdd: service.IsAutoAdd,
          Selected: service.IsAutoAdd ? 1 : 0,
        })),
      }));

    updateFormDataSafe("coolerSelection", selectedCoolers);
    onNext();
  };

  return (
    <div className="p-4 bg-white max-w-xl mx-auto shadow-md flex flex-col h-screen">
      <div className="flex-grow overflow-y-auto">
        {fetchLoading ? (
          <p className="text-center text-blue-500">
            ⏳ در حال دریافت اطلاعات...
          </p>
        ) : fetchError ? (
          <p className="text-center text-red-500">{fetchError}</p>
        ) : (
          <>
            {availableCoolers.map((cooler) => (
              <div
                key={cooler.Id}
                className="border rounded-lg p-4 mb-3 shadow-sm bg-blue-50"
              >
                <div className="flex justify-between items-center">
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2">
                      <FaCheckCircle className="text-primary-blue" />
                      <span className="text-sm sm:text-base lg:text-lg text-primary-blue">
                        {cooler.Title}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      قیمت: {Number(cooler.Price).toLocaleString()} ریال
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleDecrement(cooler.Id)}
                      className="bg-gray-300 text-gray-700 px-3 py-1 rounded-full"
                    >
                      -
                    </button>
                    <span className="text-lg">
                      {coolerCounts[cooler.Id] || 0}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleIncrement(cooler.Id)}
                      className="bg-primary-blue text-white px-3 py-1 rounded-full"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </>
        )}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-blue-800 text-sm flex items-start">
          <TiTickOutline className="text-blue-600 text-lg mt-0.5 ml-2 flex-shrink-0" />
          این طرح برای تمامی کولرهای آبی 5500 و 7500 قابل اجراست.
        </p>
      </div>
      </div>
      
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-lg p-4 bg-white flex flex-col gap-3">
        <Button
          type="submit"
          onClick={handleSubmit(onSubmit)}
          className="rounded w-full"
        >
          مرحله بعدی <FaArrowLeft />
        </Button>
        <a
          onClick={onPrevious}
          role="button"
          className="rounded w-full text-gray-500 flex items-center justify-center gap-2 transition-all cursor-pointer text-sm"
        >
          <FaArrowRight />
          مرحله قبل
        </a>
      </div>
    </div>
  );
};

export default StepFour;
