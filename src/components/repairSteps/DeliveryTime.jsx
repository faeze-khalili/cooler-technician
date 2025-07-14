import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Button from "../button/ButtonCom";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { fetchAvailableDays } from "../../redux/slices/availableDaysSlice";
import { toast } from "react-toastify";
import { useRepairContext } from "../../context/RepairContext";

// فرم ولیدیشن
const schema = yup.object().shape({
  selectedDay: yup.object().required("لطفاً یک روز انتخاب کنید."),
  selectedTime: yup.string().required("لطفاً یک بازه زمانی انتخاب کنید."),
});

const DeliveryTime = ({ onNext, onPrevious, formData, updateFormData }) => {
  const dispatch = useDispatch();
  const { days, loadingDays, error } = useSelector(
    (state) => state.availableDays
  );
  const { updateRepairData } = useRepairContext();

  const {
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      selectedDay: formData.selectedDay || null,
      selectedTime: formData.selectedTime || "",
    },
  });

  const selectedDay = watch("selectedDay");
  const selectedTime = watch("selectedTime");

  useEffect(() => {
    if (days.length === 0) {
      dispatch(fetchAvailableDays());
    }
  }, [dispatch, days.length]);

  useEffect(() => {
    if (error) {
      toast.error(error.toString());
    }
  }, [error]);

  useEffect(() => {
    if (!selectedDay && days.length > 0) {
      setValue("selectedDay", days[0]);
    }
  }, [selectedDay, setValue, days]);

  const handleDaySelect = (day) => {
    setValue("selectedDay", day, { shouldValidate: true });
    setValue("selectedTime", "");
  };

  const handleTimeSelect = (time) => {
    setValue("selectedTime", time, { shouldValidate: true });
  };

  const onSubmit = (data) => {
    const selectedSlot = data.selectedDay?.DeliveryDayDeteils?.find(
      (slot) => slot.TimeRange === data.selectedTime
    );

    if (!selectedSlot) {
      toast.error("شناسه تایم انتخاب شده پیدا نشد!");
      return;
    }

    const deliveryTime = {
      dayId: data.selectedDay.DayId,
      dayName: data.selectedDay.DayName,
      timeSlotId: selectedSlot.Id,
      timeRange: selectedSlot.TimeRange,
      DeliveryTimeSlotId: selectedSlot.Id, 
    };

    console.log("📦 DeliveryTimeSlotId:", selectedSlot.Id); 

    updateFormData("selectedDay", data.selectedDay);
    updateFormData("selectedTime", data.selectedTime);
    updateFormData("DeliveryTimeSlotId", selectedSlot.Id )

    updateRepairData((prev) => ({
      ...prev,
      DeliveryTimeSlotId: selectedSlot.Id, // ← ذخیره در context
      deliveryTime,
    }));

    onNext();
  };

  return (
    <div className="p-4 bg-white max-w-2xl mx-auto shadow-md min-h-screen pb-10 flex flex-col">
      <div className="flex-grow overflow-y-auto">
        <h3 className="text-sm m-2 text-right text-blue-900">
          انتخاب زمان ارسال کالا (هزینه ارسال رایگان می‌باشد)
        </h3>

        {loadingDays ? (
          <div className="text-center my-8">
            <div className="loader" />
          </div>
        ) : (
          <div className="flex justify-between gap-2 mb-6 overflow-x-auto">
            {days.map((day) => (
              <button
                key={day.DayId}
                type="button"
                onClick={() => handleDaySelect(day)}
                className={`flex flex-col items-center px-2 py-2 mb-2 rounded-lg border ${
                  selectedDay?.DayId === day.DayId
                    ? "border-primary-blue bg-primary-blue text-white"
                    : "border-gray-300 text-gray-700"
                } min-w-[80px]`}
              >
                <span className="text-xs">{day.DayName}</span>
              </button>
            ))}
          </div>
        )}

        {errors.selectedDay && (
          <p className="text-red-500 text-xs text-center mb-4">
            {errors.selectedDay.message}
          </p>
        )}

        <div className="grid grid-cols-2 gap-3 mb-6">
          {selectedDay ? (
            selectedDay.DeliveryDayDeteils.map((timeSlot) => (
              <button
                key={timeSlot.Id}
                type="button"
                onClick={() => handleTimeSelect(timeSlot.TimeRange)}
                className={`border text-sm rounded-lg px-3 py-2 text-center ${
                  selectedTime === timeSlot.TimeRange
                    ? "bg-primary-blue text-white"
                    : "border-primary-blue text-primary-blue"
                }`}
              >
                {timeSlot.TimeRange}
              </button>
            ))
          ) : (
            <p className="text-center text-gray-400 mt-10">
              ابتدا یک روز را انتخاب کنید.
            </p>
          )}
        </div>

        {errors.selectedTime && (
          <p className="text-red-500 text-xs text-center mb-4">
            {errors.selectedTime.message}
          </p>
        )}
      </div>

      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-xl p-4 bg-white flex flex-col gap-3">
        <Button onClick={handleSubmit(onSubmit)} className="w-full rounded">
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

export default DeliveryTime;
