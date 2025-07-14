import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Button from "../button/ButtonCom";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
import useTimeSlotsData from "../../hooks/useTimeSlotsData";

// اعتبارسنجی فرم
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
      const newSelections = currentSelections.filter((s) => s.Id !== slot.Id);
      setValue("selectedTimeSlot", newSelections);
    } else {
      setValue("selectedTimeSlot", [...currentSelections, slot]);
    }
  };

  const onSubmit = (data) => {
    const timeSlotIds = data.selectedTimeSlot
      .map((slot) => slot?.Id)
      .filter((id) => id != null);
    updateFormData("AvailableTimeSlotIds", timeSlotIds);
    onNext();
  };

  return (
    <div className="p-4 bg-white max-w-2xl mx-auto shadow-md flex flex-col min-h-screen pb-10">
      <div className="flex-grow overflow-y-auto">
        <h2 className="text-sm sm:text-base lg:text-lg text-primary-blue mb-2 text-right">
          لطفاً بازه زمانی مورد نظر خود جهت حضور نصاب را انتخاب نمایید.
        </h2>
        <p className="text-sm text-gray-600 mb-4">(روز نصب متعاقباً اعلام خواهد شد)</p>

        {loading ? (
          <p className="text-center text-blue-500">⏳ در حال دریافت اطلاعات...</p>
        ) : errorMsg ? (
          <p className="text-center text-red-500">{errorMsg}</p>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {timeSlots.length > 0 ? (
                timeSlots.map((slot) => {
                  const isSelected = selectedTimeSlot?.some((s) => s.Id === slot.Id);

                  return (
                    <button
                      key={slot.Id}
                      onClick={() => handleToggleTimeSlot(slot)}
                      className={`flex flex-col items-center justify-center gap-1 p-2 border rounded-lg text-sm text-center transition-all duration-200 shadow-sm ${
                        isSelected
                          ? "bg-primary-blue text-white border-primary-blue"
                          : "border-primary-blue text-primary-blue bg-white"
                      }`}
                    >
                      <span className="font-semibold">{slot.TimeRange}</span>

                      {/* نمایش هزینه اضافی */}
                      {slot.ExtraFee > 0 && (
                        <span className="bg-red-100 text-red-600 text-xs px-2 py-0.5 rounded-full font-medium">
                          +{slot.ExtraFee.toLocaleString("fa-IR")} تومان
                        </span>
                      )}

                      {/* ظرفیت محدود */}
                      {slot.RemainingCapacity < 10 && (
                        <span className="text-xs text-orange-600 font-medium">
                          ظرفیت محدود ({slot.RemainingCapacity} باقی‌مانده)
                        </span>
                      )}
                    </button>
                  );
                })
              ) : (
                <p className="text-center text-gray-500">⏳ زمانی موجود نیست.</p>
              )}
            </div>

            {errors.selectedTimeSlot && (
              <p className="text-center text-red-500 text-xs">
                {errors.selectedTimeSlot.message}
              </p>
            )}

            {selectedTimeSlot && selectedTimeSlot.length > 0 && (
              <p className="text-center text-blue-600 font-semibold mt-3 text-sm">
                زمان‌های انتخابی:{" "}
                <span className="font-bold">
                  {selectedTimeSlot.map((s) => s.TimeRange).join("، ")}
                </span>
              </p>
            )}
          </>
        )}

        {/* دکمه‌های مرحله قبل/بعد */}
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-xl p-4 bg-white flex flex-col gap-3 border-t">
          <Button onClick={handleSubmit(onSubmit)} className="rounded w-full">
            مرحله بعدی <FaArrowLeft />
          </Button>
          <button
            onClick={onPrevious}
            className="rounded w-full text-gray-500 flex items-center justify-center gap-2 text-sm hover:text-primary-blue transition"
          >
            <FaArrowRight />
            مرحله قبل
          </button>
        </div>
      </div>
    </div>
  );
};

export default TimePicker;
