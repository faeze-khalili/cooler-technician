// import React, { useState } from "react";
// import Button from "../button/ButtonCom";
// import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
// import { FaCheckCircle } from "react-icons/fa";


// const coolerTypes = [
//   { id: 1, size: "۳۵۰۰", type: "معمولی", motor: "موتور کوچک، مناسب فضاهای کوچک" },
//   { id: 2, size: "۵۰۰۰", type: "اینورتر", motor: "موتور متوسط، مناسب آپارتمان‌ها" },
//   { id: 3, size: "۷۰۰۰", type: "پرقدرت", motor: "موتور بزرگ، مناسب فضاهای وسیع" },
// ];



// const StepFour = ({ onNext, onPrevious, formData, updateFormData }) => {
//   const [coolerCounts, setCoolerCounts] = useState(formData.coolerCounts || {});

//   const handleIncrement = (id) => {
//     setCoolerCounts((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
//   };

//   const handleDecrement = (id) => {
//     setCoolerCounts((prev) => ({
//       ...prev,
//       [id]: prev[id] > 0 ? prev[id] - 1 : 0,
//     }));
//   };

//   // const handleNext = () => {
//   //   updateFormData("coolerCounts", coolerCounts);

//   //   // پیدا کردن اولین کولری که تعدادش بیشتر از 0 است
//   //   const selectedCooler = coolerTypes.find((cooler) => coolerCounts[cooler.id] > 0);

//   //   if (selectedCooler) {
//   //     updateFormData("coolerType", selectedCooler.size); 
//   //   } else {
//   //     updateFormData("coolerType", null); // اگر چیزی انتخاب نشد، مقدار را null قرار بده
//   //   }

//   //   onNext();
//   // };
//   const handleNext = () => {
//     updateFormData("coolerCounts", coolerCounts);
  
//     // پیدا کردن همه کولرهای انتخاب‌شده
//     const selectedCoolers = coolerTypes
//       .filter((cooler) => coolerCounts[cooler.id] > 0)  // فقط کولرهای انتخاب‌شده
//       .map((cooler) => cooler.size);                     // فقط سایزشان را ذخیره کن
  
//     updateFormData("coolerType", selectedCoolers.length ? selectedCoolers : null);
  
//     onNext();
//   };

//   return (
//     <div className="p-4 bg-white rounded-lg max-w-md mx-auto shadow-md h-[70vh] flex flex-col">
    

//       {coolerTypes.map((cooler) => (
//         <div
//         key={cooler.id}
//         className="border rounded-lg p-4 mb-3 shadow-sm bg-gray-50"
//       >
//         <div className="flex justify-between items-center">
//           <div className="flex flex-col">
//             <div className="flex items-center gap-2">
//               <FaCheckCircle className="text-primary-blue text-ئی" /> {/* تیک آبی */}
//               <span className="font-semibold text-lg">
//                 {cooler.size} - {cooler.type} {/* سایز + نوع کولر */}
//               </span>
//             </div>
//             <p className="text-sm text-gray-600 mt-1">{cooler.motor}</p> {/* توضیح موتور */}
//           </div>
//           <div className="flex items-center gap-3">
//             <button
//               onClick={() => handleDecrement(cooler.id)}
//               className="bg-gray-300 text-gray-700 px-3 py-1 rounded-full"
//             >
//               -
//             </button>
//             <span className="text-lg">{coolerCounts[cooler.id] || 0}</span>
//             <button
//               onClick={() => handleIncrement(cooler.id)}
//               className="bg-primary-blue text-white px-3 py-1 rounded-full"
//             >
//               +
//             </button>
//           </div>
//         </div>
//       </div>
//     ))}

//       {/* دکمه‌های کنترلی */}
//       <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white p-4 flex justify-between gap-4">
//         <Button onClick={onPrevious} className="rounded w-[45%]">
//           <FaArrowRight /> مرحله قبل
//         </Button>
//         <Button onClick={handleNext} className="rounded w-[45%]">
//           مرحله بعدی <FaArrowLeft />
//         </Button>
//       </div>
//     </div>
//   );
// };

// export default StepFour;
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Button from "../button/ButtonCom";
import { FaArrowRight, FaArrowLeft, FaCheckCircle } from "react-icons/fa";

// **لیست کولرها**
const coolerTypes = [
  { id: 1, size: "۳۵۰۰", type: "معمولی", motor: "موتور کوچک، مناسب فضاهای کوچک" },
  { id: 2, size: "۵۰۰۰", type: "اینورتر", motor: "موتور متوسط، مناسب آپارتمان‌ها" },
  { id: 3, size: "۷۰۰۰", type: "پرقدرت", motor: "موتور بزرگ، مناسب فضاهای وسیع" },
];

// **اعتبارسنجی با Yup**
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

  const coolerCounts = watch("coolerCounts");

  useEffect(() => {
    updateFormData("coolerCounts", coolerCounts);
  }, [coolerCounts, updateFormData]);

  const handleIncrement = (id) => {
    setValue(`coolerCounts.${id}`, (coolerCounts[id] || 0) + 1);
  };

  const handleDecrement = (id) => {
    if (coolerCounts[id] > 0) {
      setValue(`coolerCounts.${id}`, coolerCounts[id] - 1);
    }
  };

  const onSubmit = (data) => {
    updateFormData("coolerCounts", coolerCounts);
    const selectedCoolers = coolerTypes
      .filter((cooler) => data.coolerCounts[cooler.id] > 0)
      .map((cooler) => ({
        size: cooler.size,
        type: cooler.type,
        count: data.coolerCounts[cooler.id],
      }));

      updateFormData("coolerType", selectedCoolers.length ? selectedCoolers : null);
      onNext();
  };

  return (
    <div className="p-4 bg-white rounded-lg max-w-md mx-auto shadow-md h-[70vh] flex flex-col">
      <h2 className="text-lg font-bold mb-4 text-center">سایز و تعداد کولر را انتخاب کنید</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        {coolerTypes.map((cooler) => (
          <div key={cooler.id} className="border rounded-lg p-4 mb-3 shadow-sm bg-gray-50">
            <div className="flex justify-between items-center">
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <FaCheckCircle className="text-primary-blue" />
                  <span className="font-semibold text-lg">
                    {cooler.size} - {cooler.type}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mt-1">{cooler.motor}</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleDecrement(cooler.id)}
                  className="bg-gray-300 text-gray-700 px-3 py-1 rounded-full"
                >
                  -
                </button>
                <span className="text-lg">{coolerCounts[cooler.id] || 0}</span>
                <button
                  type="button"
                  onClick={() => handleIncrement(cooler.id)}
                  className="bg-primary-blue text-white px-3 py-1 rounded-full"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* نمایش پیام خطا */}
        {errors.coolerCounts && <p className="text-red-500 text-center mt-2">{errors.coolerCounts.message}</p>}

        {/* دکمه‌های کنترلی */}
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white p-4 flex justify-between gap-4">
          <Button type="button" onClick={onPrevious} className="rounded w-[45%]">
            <FaArrowRight /> مرحله قبل
          </Button>
          <Button type="submit" className="rounded w-[45%]">
            مرحله بعدی <FaArrowLeft />
          </Button>
        </div>
      </form>
    </div>
  );
};

export default StepFour;
