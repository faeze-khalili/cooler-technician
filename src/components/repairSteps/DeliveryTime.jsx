import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Button from "../button/ButtonCom";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
import DateObject from "react-date-object";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import { useDispatch, useSelector } from "react-redux";
import { fetchAvailableDays, selectTimeSlot } from "../../redux/slices/availableDaysSlice";
import { toast } from "react-toastify";
import { useRepairContext } from "../../context/RepairContext"; 

// ولیدیشن فرم
const schema = yup.object().shape({
  selectedDay: yup.object().required("لطفاً یک روز انتخاب کنید."),
  selectedTime: yup.string().required("لطفاً یک ساعت برای ارسال انتخاب کنید."),
});

const DeliveryTime = ({ onNext, onPrevious, formData, updateFormData }) => {
  const dispatch = useDispatch();
  const { days, loadingDays, loadingSelectTimeSlot, error } = useSelector((state) => state.availableDays);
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

  const onSubmit = async (data) => {
    try {
      const selectedSlot = data.selectedDay?.TimeSlots?.find(
        (slot) => slot.TimeRange === data.selectedTime
      );
  
      if (!selectedSlot) {
        toast.error("شناسه تایم انتخاب شده پیدا نشد!");
        return;
      }
  
      const resultAction = await dispatch(selectTimeSlot(selectedSlot.Id));
  
      if (selectTimeSlot.fulfilled.match(resultAction)) {
        // ✅ ذخیره اطلاعات کامل‌تر با Id و TimeRange
        const deliveryTime = {
          dayId: data.selectedDay.Id,
          dayName: data.selectedDay.Name,
          timeSlotId: selectedSlot.Id,    
          timeRange: data.selectedTime,
        };
  
        updateFormData("selectedDay", data.selectedDay);
        updateFormData("selectedTime", data.selectedTime);
  
        updateRepairData((prev) => ({
          ...prev,
          deliveryTime,
        }));
  
        onNext();
      } else {
        throw new Error("تایید تایم اسلات ناموفق بود");
      }
    } catch (err) {
      toast.error(err.message || "خطایی در انتخاب تایم رخ داد!");
    }
  };
  

  const formatJalaliDate = (dateString) => {
    const today = new Date();
    const [year, month, day] = [today.getFullYear(), today.getMonth() + 1, today.getDate()];
    const date = new DateObject({
      year,
      month,
      day,
      calendar: persian,
      locale: persian_fa,
    }).add("days", parseInt(dateString));
    return date.format("dddd DD MMMM YYYY");
  };

  return (
    <div className="p-4 bg-white max-w-xl mx-auto shadow-md h-screen flex flex-col">
      <div className="flex-grow overflow-y-auto">
        <h3 className="text-sm m-2 text-right text-blue-900">
          انتخاب زمان ارسال کالا (هزینه ارسال رایگان می‌باشد)
        </h3>

        {loadingDays ? (
          <div className="text-center my-8">
            <div className="loader"></div>
          </div>
        ) : (
          <div className="flex justify-between gap-2 mb-6 overflow-x-auto">
            {days.map((day) => (
              <button
                key={day.Id}
                type="button"
                onClick={() => handleDaySelect(day)}
                className={`flex flex-col items-center px-2 py-2 mb-2 rounded-lg border ${
                  selectedDay?.Id === day.Id
                    ? "border-primary-blue bg-primary-blue text-white"
                    : "border-gray-300 text-gray-700"
                } min-w-[80px]`}
              >
                <span className="text-xs">{day.Name}</span>
              </button>
            ))}
          </div>
        )}

        {errors.selectedDay && (
          <p className="text-red-500 text-xs text-center mb-4">
            {errors.selectedDay.message}
          </p>
        )}

        <div className="flex flex-col gap-3 mb-6">
          {selectedDay ? (
            selectedDay.TimeSlots.map((timeSlot) => (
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

      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-lg p-4 bg-white flex flex-col gap-3">
        <Button
          onClick={handleSubmit(onSubmit)}
          className="w-full rounded"
          disabled={loadingSelectTimeSlot}
        >
          {loadingSelectTimeSlot ? (
            <span className="flex items-center justify-center gap-2">
              <span className="loaderMini"></span> در حال ثبت...
            </span>
          ) : (
            <>
              مرحله بعدی <FaArrowLeft />
            </>
          )}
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
