// import React, { useEffect, useCallback } from "react";
// import { useForm } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
// import * as yup from "yup";
// import Button from "../button/ButtonCom";
// import { FaArrowRight, FaArrowLeft, FaCheckCircle } from "react-icons/fa";

// // **لیست کولرها**
// const coolerTypes = [
//   { id: 1, size: "۳۵۰۰", type: "معمولی", motor: "موتور کوچک، مناسب فضاهای کوچک" },
//   { id: 2, size: "۵۰۰۰", type: "اینورتر", motor: "موتور متوسط، مناسب آپارتمان‌ها" },
//   { id: 3, size: "۷۰۰۰", type: "پرقدرت", motor: "موتور بزرگ، مناسب فضاهای وسیع" },
// ];

// // **اعتبارسنجی با Yup**
// const schema = yup.object().shape({
//   coolerCounts: yup
//     .object()
//     .test("at-least-one", "حداقل یک کولر را انتخاب کنید.", (value) =>
//       Object.values(value).some((count) => count > 0)
//     ),
// });

// const StepFour = ({ onNext, onPrevious, formData, updateFormData }) => {
//   // **استفاده از `react-hook-form`**
//   const {
//     register,
//     handleSubmit,
//     watch,
//     setValue,
//     formState: { errors },
//   } = useForm({
//     defaultValues: {
//       coolerCounts: formData.coolerCounts || {},
//     },
//     resolver: yupResolver(schema),
//   });

//   const coolerCounts = watch("coolerCounts");

//   // **بهینه‌سازی `updateFormData` با `useCallback`**
//   const updateFormDataSafe = useCallback(
//     (key, value) => {
//       updateFormData(key, value);
//     },
//     [updateFormData]
//   );

//   // **حل مشکل `re-render` بی‌نهایت با مقایسه مقدار جدید و قبلی**
//   useEffect(() => {
//     if (JSON.stringify(formData.coolerCounts) !== JSON.stringify(coolerCounts)) {
//       updateFormDataSafe("coolerCounts", coolerCounts);
//     }
//   }, [coolerCounts, updateFormDataSafe, formData.coolerCounts]);

//   // **افزایش تعداد کولر**
//   const handleIncrement = (id) => {
//     if ((coolerCounts[id] || 0) !== (coolerCounts[id] || 0) + 1) {
//       setValue(`coolerCounts.${id}`, (coolerCounts[id] || 0) + 1);
//     }
//   };

//   // **کاهش تعداد کولر**
//   const handleDecrement = (id) => {
//     if ((coolerCounts[id] || 0) > 0) {
//       setValue(`coolerCounts.${id}`, coolerCounts[id] - 1);
//     }
//   };

//   // **ارسال فرم و ذخیره اطلاعات انتخاب‌شده**
//   const onSubmit = (data) => {
//     updateFormDataSafe("coolerCounts", coolerCounts);

//     // پیدا کردن کولرهای انتخاب‌شده
//     const selectedCoolers = coolerTypes
//       .filter((cooler) => data.coolerCounts[cooler.id] > 0)
//       .map((cooler) => ({
//         size: cooler.size,
//         type: cooler.type,
//         count: data.coolerCounts[cooler.id],
//       }));

//     updateFormDataSafe("coolerType", selectedCoolers.length ? selectedCoolers : null);
//     onNext();
//   };

//   return (
//     <div className="p-4 bg-white max-w-md mx-auto shadow-md h-[70vh] flex flex-col">
//       <h2 className="text-lg font-bold mb-4 text-center">سایز و تعداد کولر را انتخاب کنید</h2>

//       <form onSubmit={handleSubmit(onSubmit)}>
//         {coolerTypes.map((cooler) => (
//           <div key={cooler.id} className="border rounded-lg p-4 mb-3 shadow-sm bg-gray-50">
//             <div className="flex justify-between items-center">
//               <div className="flex flex-col">
//                 <div className="flex items-center gap-2">
//                   <FaCheckCircle className="text-primary-blue" />
//                   <span className="font-semibold text-lg">
//                     {cooler.size} - {cooler.type}
//                   </span>
//                 </div>
//                 <p className="text-sm text-gray-600 mt-1">{cooler.motor}</p>
//               </div>
//               <div className="flex items-center gap-3">
//                 <button
//                   type="button"
//                   onClick={() => handleDecrement(cooler.id)}
//                   className="bg-gray-300 text-gray-700 px-3 py-1 rounded-full"
//                 >
//                   -
//                 </button>
//                 <span className="text-lg">{coolerCounts[cooler.id] || 0}</span>
//                 <button
//                   type="button"
//                   onClick={() => handleIncrement(cooler.id)}
//                   className="bg-primary-blue text-white px-3 py-1 rounded-full"
//                 >
//                   +
//                 </button>
//               </div>
//             </div>
//           </div>
//         ))}

//         {/* نمایش پیام خطا */}
//         {errors.coolerCounts && (
//           <p className="text-red-500 text-center mt-2">{errors.coolerCounts.message}</p>
//         )}

//         {/* دکمه‌های کنترلی */}
//         <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white p-4 flex justify-between gap-4">
//           <Button type="button" onClick={onPrevious} className="rounded w-[45%]">
//             <FaArrowRight /> مرحله قبل
//           </Button>
//           <Button type="submit" className="rounded w-[45%]">
//             مرحله بعدی <FaArrowLeft />
//           </Button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default StepFour;
import React, { useState, useEffect, useCallback } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Button from "../button/ButtonCom";
import { FaArrowRight, FaArrowLeft, FaCheckCircle } from "react-icons/fa";
import { API_BASE_URL } from "../../services/Api";
import Api from "../../services/Api"


// اعتبارسنجی با Yup: حداقل یک کولر باید انتخاب شود.
const schema = yup.object().shape({
  coolerCounts: yup
    .object()
    .test("at-least-one", "حداقل یک کولر را انتخاب کنید.", (value) =>
      Object.values(value).some((count) => count > 0)
    ),
});

const StepFour = ({ onNext, onPrevious, formData, updateFormData }) => {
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

  // حالت مربوط به داده‌های دریافتی از API
  const [availableCoolers, setAvailableCoolers] = useState([]);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);

  // بهینه‌سازی updateFormData با useCallback
  const updateFormDataSafe = useCallback(
    (key, value) => {
      updateFormData(key, value);
    },
    [updateFormData]
  );

  // جلوگیری از re-render بی‌نهایت
  useEffect(() => {
    if (JSON.stringify(formData.coolerCounts) !== JSON.stringify(coolerCounts)) {
      updateFormDataSafe("coolerCounts", coolerCounts);
    }
  }, [coolerCounts, updateFormDataSafe, formData.coolerCounts]);

  // دریافت داده‌های کولر از API
  useEffect(() => {
    const fetchData = async () => {
      setFetchLoading(true);
      setFetchError(null);
      try {
        const token = localStorage.getItem("accessToken");
        const response = await Api.get(
          `${API_BASE_URL}/Customer/coolers-and-cities`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        console.log("📌 داده‌های دریافتی از بک‌اند:", response.data);
        // فرض می‌کنیم API داده‌های مربوط به کولرها را در فیلد coolers برمی‌گرداند
        if (!response.data.coolers || !Array.isArray(response.data.coolers)) {
          throw new Error("فرمت داده‌های دریافتی نامعتبر است!");
        }
        setAvailableCoolers(response.data.coolers);
      } catch (err) {
        console.error("❌ خطا در دریافت داده‌های کولر:", err);
        setFetchError("مشکلی در دریافت اطلاعات کولرها از سرور رخ داده است.");
      } finally {
        setFetchLoading(false);
      }
    };

    fetchData();
  }, []);

  // توابع افزایش و کاهش تعداد کولر
  const handleIncrement = (id) => {
    setValue(`coolerCounts.${id}`, (coolerCounts[id] || 0) + 1);
  };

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
        Id: cooler.Id,  // ✅ ذخیره `Id` کولر
        Model: cooler.Model, // در اینجا از Model به عنوان سایز استفاده شده
        brand: cooler.Brand,
        count: data.coolerCounts[cooler.Id],
        price: cooler.Price,
      }));

    updateFormDataSafe("coolerType", selectedCoolers.length ? selectedCoolers : null);
    onNext();
  };

  return (
    <div className="p-4 bg-white max-w-md mx-auto shadow-md flex flex-col h-[70vh]">
      <h2 className="text-lg font-bold mb-4 text-center">
        انتخاب کولرهای مورد نظر
      </h2>

      {fetchLoading ? (
        <p className="text-center text-blue-500">⏳ در حال دریافت اطلاعات...</p>
      ) : fetchError ? (
        <p className="text-center text-red-500">{fetchError}</p>
      ) : (
        <>
          {availableCoolers.map((cooler) => (
            <div
              key={cooler.Id}
              className="border rounded-lg p-4 mb-3 shadow-sm bg-gray-50"
            >
              <div className="flex justify-between items-center">
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <FaCheckCircle className="text-primary-blue" />
                    <span className="font-semibold text-lg">
                      {cooler.Model} - {cooler.Brand} - {cooler.PowerConsumption}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    قیمت: {Number(cooler.Price).toLocaleString()} تومان 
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

      {errors.coolerCounts && (
        <p className="text-red-500 text-center mt-2">
          {errors.coolerCounts.message}
        </p>
      )}

      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white p-4 flex justify-between gap-4">
        <Button type="button" onClick={onPrevious} className="rounded w-[45%] border-blue-600">
          <FaArrowRight /> مرحله قبل
        </Button>
        <Button type="submit" onClick={handleSubmit(onSubmit)} className="rounded w-[45%] border-blue-600">
          مرحله بعدی <FaArrowLeft />
        </Button>
      </div>
    </div>
  );
};

export default StepFour;
