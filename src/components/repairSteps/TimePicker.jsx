// import React, { useEffect, useState } from "react";
// import { useForm, Controller } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
// import * as yup from "yup";
// import Button from "../button/ButtonCom";
// import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
// import Api, { API_BASE_URL } from "../../services/Api";

// // داده‌های تاریخ و زمان
// // const dates = [
// //   { id: 1, day: "امروز", date: "۲ بهمن" },
// //   { id: 2, day: "فردا", date: "۳ بهمن" },
// //   { id: 3, day: "پنج‌شنبه", date: "۴ بهمن" },
// //   { id: 4, day: "جمعه", date: "۵ بهمن" },
// // ];
// // const times = ["۱۰ الی ۱۲", "۱۲ الی ۱۴", "۱۴ الی ۱۶", "۱۶ الی ۱۸", "۱۸ الی ۲۰", "۲۰ الی ۲۲"];

// // **اعتبارسنجی فرم با Yup**
// const schema = yup.object().shape({
//   selectedDate: yup.object().required("لطفاً یک تاریخ انتخاب کنید."),
//   selectedTime: yup.string().required("لطفاً یک زمان را انتخاب کنید."),
// });

// const TimePicker = ({ onNext, onPrevious, formData, updateFormData }) => {
//   const {
//     control,
//     handleSubmit,
//     setValue,
//     watch,
//     formState: { errors },
//   } = useForm({
//     resolver: yupResolver(schema),
//     defaultValues: {
//       selectedDate: formData.selectedDate || null,
//       selectedTime: formData.selectedTime || null,
//     },
//   });
//   const [availableDates, setAvailableDates] = useState([]);
//   const [availableTimes, setAvailableTimes] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const selectedDate = watch("selectedDate");
//   const selectedTime = watch("selectedTime");

//   useEffect(() => {
//     const fetchAvailableTimeSlots = async () => {
//       setLoading(true);
//       setError(null);

//       try {
//         const token = localStorage.getItem("accessToken");

//         const response = await Api.get(
//           `${API_BASE_URL}/Customer/coolers-and-cities`,
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );
//         console.log("📌 داده‌های دریافتی از بک‌اند:", response.data);
//         console.log("📌 داده‌های دریافتی از بک‌اند:", response.data.availableTimeSlots);

//         const { availableTimeSlots } = response.data;
//         if (!availableTimeSlots || !Array.isArray(availableTimeSlots)) {
//           throw new Error("فرمت داده‌های دریافتی نامعتبر است!");
//         }

//         const formattedDates = availableTimeSlots.map((slot, index) => ({
//           id: index + 1,
//           day: slot.day,
//           date: slot.date,
//           times: slot.times || [],
//         }));

//         setAvailableDates(formattedDates);
//         setLoading(false);
//       } catch (err) {
//         console.error("❌ خطا در دریافت داده‌های زمان:", err);
//         setError("مشکلی در دریافت اطلاعات زمان از سرور رخ داده است.");
//         setLoading(false);
//       }
//     };

//     fetchAvailableTimeSlots();
//   }, []);

//   // **به‌روزرسانی زمان‌های قابل انتخاب بر اساس تاریخ انتخابی**
//   useEffect(() => {
//     if (selectedDate) {
//       setAvailableTimes(selectedDate.times || []);
//     }
//   }, [selectedDate]);

//   // **ارسال فرم و ذخیره در `formData`**
//   const onSubmit = (data) => {
//     updateFormData("selectedDate", data.selectedDate);
//     updateFormData("selectedTime", data.selectedTime);
//     onNext();
//   };

//   return (
//     <div className="p-4 bg-white max-w-md mx-auto h-[70vh] pb-20 shadow-md">
//       <h2 className="text-lg font-bold mb-4 text-center">
//         چه زمانی به این سرویس نیاز دارید؟
//       </h2>

//       {loading ? (
//         <p className="text-center text-blue-500">⏳ در حال دریافت اطلاعات...</p>
//       ) : error ? (
//         <p className="text-center text-red-500">{error}</p>
//       ) : (
//         <>
//           {/* انتخاب تاریخ */}
//           <div className="flex justify-between gap-3 mb-4">
//             {availableDates.map((date) => (
//               <button
//                 key={date.id}
//                 onClick={() => setValue("selectedDate", date)}
//                 className={`w-1/4 py-2 border rounded-lg text-sm text-center ${
//                   selectedDate?.id === date.id
//                     ? "bg-primary-blue text-secondary"
//                     : "border-gray-300 text-red-600"
//                 }`}
//               >
//                 {date.day} <br />
//                 {date.date}
//               </button>
//             ))}
//           </div>
//           {/* نمایش پیام خطای تاریخ */}
//           {errors.selectedDate && (
//             <p className="text-red-500 text-xs text-center">
//               {errors.selectedDate.message}
//             </p>
//           )}

//           {/* انتخاب زمان */}
//           <div className="grid grid-cols-2 gap-3 mb-4">
//             {availableTimes.length > 0 ? (
//               availableTimes.map((time, index) => (
//                 <button
//                   key={index}
//                   onClick={() => setValue("selectedTime", time)}
//                   className={`py-2 border rounded-lg text-sm ${
//                     selectedTime === time
//                       ? "bg-green-500 text-white"
//                       : "border-gray-300"
//                   }`}
//                 >
//                   {time}
//                 </button>
//               ))
//             ) : (
//               <p className="text-center text-gray-500">
//                 ⏳ ابتدا یک تاریخ را انتخاب کنید.
//               </p>
//             )}
//           </div>
//           {/* نمایش پیام خطای زمان */}
//           {errors.selectedTime && (
//             <p className="text-red-500 text-xs text-center">
//               {errors.selectedTime.message}
//             </p>
//           )}

//           {/* نمایش زمان انتخابی */}
//           {selectedDate && selectedTime && (
//             <p className="text-center text-blue-600 font-semibold mt-3">
//               زمان انتخابی شما: {selectedDate.date} - {selectedTime}
//             </p>
//           )}
//         </>
//       )}

//       {/* دکمه‌های کنترلی */}
//       <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white p-4 flex justify-between gap-4">
//         <Button onClick={onPrevious} className="rounded sm:w-auto">
//           <FaArrowRight /> مرحله قبل
//         </Button>
//         <Button onClick={handleSubmit(onSubmit)} className="rounded sm:w-auto">
//           مرحله بعدی <FaArrowLeft />
//         </Button>
//       </div>
//     </div>
//   );
// };

// export default TimePicker;
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Button from "../button/ButtonCom";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
import Api, { API_BASE_URL } from "../../services/Api";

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

  const [timeSlots, setTimeSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    const fetchTimeSlots = async () => {
      setLoading(true);
      setErrorMsg(null);
      try {
        const token = localStorage.getItem("accessToken");
        const response = await Api.get(
          `${API_BASE_URL}/Customer/coolers-and-cities`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        console.log("📌 داده‌های دریافتی از بک‌اند:", response.data);
        // انتظار داریم داده‌های مورد نظر در فیلد availableTimeSlots باشند
        const { availableTimeSlots } = response.data;
        if (!availableTimeSlots || !Array.isArray(availableTimeSlots)) {
          throw new Error("فرمت داده‌های دریافتی نامعتبر است!");
        }
        // در اینجا فرض می‌کنیم هر آیتم شامل Id و TimeRange است.
        setTimeSlots(availableTimeSlots);
      } catch (err) {
        console.error("❌ خطا در دریافت داده‌های زمان:", err);
        setErrorMsg("مشکلی در دریافت اطلاعات زمان از سرور رخ داده است.");
      } finally {
        setLoading(false);
      }
    };

    fetchTimeSlots();
  }, []);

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
    <div className="p-4 bg-white max-w-md mx-auto h-[70vh] pb-20 shadow-md">
      <h2 className="text-lg font-bold mb-4 text-center">
        زمان مورد نظر خود را انتخاب کنید
      </h2>

      {loading ? (
        <p className="text-center text-blue-500">⏳ در حال دریافت اطلاعات...</p>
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
                      ? "bg-blue-500 text-white"
                      : "border-blue-500"
                  }`}
                >
                  {slot.TimeRange}
                </button>
              ))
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
            <p className="text-center text-blue-600 font-semibold mt-3">
              زمان‌های انتخابی شما:{" "}
              {selectedTimeSlot.map((s) => s.TimeRange).join(", ")}
            </p>
          )}
        </>
      )}

      {/* دکمه‌های کنترلی */}
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white p-4 flex justify-between gap-4">
        <Button
          onClick={onPrevious}
          className="rounded sm:w-auto border-blue-600"
        >
          <FaArrowRight /> مرحله قبل
        </Button>
        <Button
          onClick={handleSubmit(onSubmit)}
          className="rounded sm:w-auto border-blue-600"
        >
          مرحله بعدی <FaArrowLeft />
        </Button>
      </div>
    </div>
  );
};

export default TimePicker;
