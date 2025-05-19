import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Button from "../button/ButtonCom";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
import Api, { API_BASE_URL } from "../../services/Api";
import useTimeSlotsData from "../../hooks/useTimeSlotsData";

// اعتبارسنجی فرم: تنها فیلد selectedTimeSlot مورد نیاز است.
const schema = yup.object().shape({
  selectedTimeSlot: yup
    .array()
    .of(yup.object())
    .min(1, "لطفاً حداقل یک زمان انتخاب کنید."),
});

const TimePicker = ({ onNext, onPrevious, formData, updateFormData }) => {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      selectedTimeSlot: formData.selectedTimeSlot || [],
    },
  });

  const { data: timeSlots, loading, error: errorMsg } = useTimeSlotsData();

  const selectedTimeSlot = watch("selectedTimeSlot");

  const handleToggleTimeSlot = (slot) => {
    const currentSelections = watch("selectedTimeSlot") || [];
    const alreadySelected = currentSelections.some((s) => s.Id === slot.Id);
    if (alreadySelected) {
      // حذف زمان انتخاب شده
      const newSelections = currentSelections.filter((s) => s.Id !== slot.Id);
      setValue("selectedTimeSlot", newSelections);
    } else {
      // اضافه کردن زمان جدید به انتخاب‌ها
      setValue("selectedTimeSlot", [...currentSelections, slot]);
    }
  };

  // ارسال فرم: ذخیره مقدار انتخاب شده و رفتن به مرحله بعدی.

  const onSubmit = (data) => {
    const timeSlotIds = data.selectedTimeSlot
      .map((slot) => slot?.Id)
      .filter((id) => id != null);
    updateFormData("AvailableTimeSlotIds", timeSlotIds);
    onNext();
  };

  return (
    <div className="p-4 bg-white max-w-xl mx-auto shadow-md flex flex-col h-screen">
      <div className="flex-grow overflow-y-auto">
        <h2 className="text-sm sm:text-base lg:text-lg text-primary-blue mb-4 text-right">
          لطفا بازه زمانی مورد نظر خود جهت حضور نصاب را انتخاب نمایید.{" "}
        </h2>
        <p className="text-sm text-gray-600 mb-4">
         (روز نصب متعاقبا اعلام خواهد شد) 
        </p>

        {loading ? (
          <p className="text-center text-blue-500">
            ⏳ در حال دریافت اطلاعات...
          </p>
        ) : errorMsg ? (
          <p className="text-center text-red-500">{errorMsg}</p>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {timeSlots.length > 0 ? (
                timeSlots.map((slot) => (
                  <button
                    key={slot.Id}
                    onClick={() => handleToggleTimeSlot(slot)}
                    className={`py-2 border rounded-lg text-sm text-center ${
                      selectedTimeSlot &&
                      selectedTimeSlot.some((s) => s.Id === slot.Id)
                        ? "bg-primary-blue text-white"
                        : "border-primary-blue"
                    }`}
                  >
                    {slot.TimeRange}
                  </button>
                ))
              ) : (
                <p className="text-center text-gray-500">
                  ⏳ زمانی موجود نیست.
                </p>
              )}
            </div>
            {errors.selectedTimeSlot && (
              <p className="text-center text-red-500 text-xs">
                {errors.selectedTimeSlot.message}
              </p>
            )}
            {selectedTimeSlot && selectedTimeSlot.length > 0 && (
              <p className="text-center text-blue-600 font-semibold mt-3">
                زمان‌های انتخابی شما:{" "}
                {selectedTimeSlot.map((s) => s.TimeRange).join(", ")}
              </p>
            )}
          </>
        )}

        {/* دکمه‌های کنترلی */}
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-lg p-4 bg-white flex flex-col gap-3">
          {/* <Button
          onClick={onPrevious}
          className="rounded sm:w-auto border-blue-600"
        >
          <FaArrowRight /> مرحله قبل
        </Button> */}
          <Button onClick={handleSubmit(onSubmit)} className="rounded w-full">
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
    </div>
  );
};

export default TimePicker;
