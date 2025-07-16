// import React, { useEffect, useState } from "react";
// import Button from "../button/ButtonCom";
// import { FaArrowLeft, FaArrowRight, FaLock } from "react-icons/fa";
// import { MdBuild } from "react-icons/md";

// const AddServices = ({ onNext, onPrevious, formData, updateFormData }) => {
//   const [coolerServices, setCoolerServices] = useState({});
// console.log("formdata Services", formData?.coolerSelection)
//   useEffect(() => {
//     if (!formData?.coolerSelection) return;

//     const initialServices = {};
//     formData.coolerSelection.forEach((cooler) => {
//       initialServices[cooler.Id] =

//         cooler.selectedServices?.map((service) => ({
//           ServiceId: service.Id,
//           Title: service.Title,
//           Price: service.Price,
//           Selected: service.IsAutoAdd ? 1 : 0,
//           IsAutoAdd: service.IsAutoAdd,
           
//         })) || [];
//     });

//     setCoolerServices(initialServices);
//   }, [formData]);

//   const handleServiceChange = (coolerId, serviceId, isChecked) => {
//     setCoolerServices((prev) => ({
//       ...prev,
//       [coolerId]: prev[coolerId].map((s) =>
//         s.ServiceId === serviceId ? { ...s, Selected: isChecked ? 1 : 0 } : s
//       ),
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const updatedCoolers = formData.coolerSelection.map((cooler) => {
//       const selected =
//         coolerServices[cooler.Id]?.filter((s) => s.Selected === 1) || [];
//       return {
//         ...cooler,
//         selectedServices: selected,
//       };
//     });

//     const totalServicesSelected = updatedCoolers.reduce(
//       (sum, cooler) => sum + (cooler.selectedServices?.length || 0),
//       0
//     );

//     // if (totalServicesSelected === 0) {
//     //   alert("حداقل باید یک خدمت برای حداقل یک کولر انتخاب شود.");
//     //   return;
//     // }

//     updateFormData({
//       ...formData,
//       coolerSelection: updatedCoolers,
//     });

//     onNext();
//   };

//   return (
//     <form
//       onSubmit={handleSubmit}
//       className="p-4 bg-white max-w-2xl mx-auto shadow-md flex flex-col h-screen"
//     >
//       <div className="flex-grow overflow-y-auto">
//         <h2 className="text-sm sm:text-base lg:text-lg text-blue-900 mb-4">
//           خدمات جانبی برای کولرهای انتخاب‌شده
//         </h2>

//         {formData.coolerSelection.map((cooler) => (
//           <div key={cooler.Id} className="mb-4 border p-3 rounded bg-blue-50">
//             <p className="text-sm  text-primary-blue mb-2">
//               خدمات مربوط به کولر شماره {cooler.Id} ({cooler.Title})
//             </p>

//             {coolerServices[cooler.Id]?.map((service) =>
//               service.IsAutoAdd ? (
//                 // 🔒 آیتم قفل‌شده
//                 <div
//                   key={service.ServiceId}
//                   className="flex items-center gap-2 mb-1 text-sm text-gray-600 opacity-70 cursor-not-allowed"
//                 >
//                   <FaLock className="text-gray-600 text-lg" />
//                   <span className="text-sm">
//                     {service.Title || "خدمت بدون عنوان"} -{" "}
//                     {Number(service.Price).toLocaleString()} ریال
//                   </span>
//                 </div>
//               ) : (
//                 // ✅ آیتم معمولی قابل انتخاب
//                 <label
//                   key={service.ServiceId}
//                   className="flex items-center gap-2 mb-1 text-sm text-gray-600 cursor-pointer"
//                   onClick={() =>
//                     handleServiceChange(
//                       cooler.Id,
//                       service.ServiceId,
//                       !(service.Selected === 1)
//                     )
//                   }
//                 >
//                   {/* Custom checkbox */}
//                   <span
//                     className={`relative w-[1.1rem] h-[1.1rem] rounded border-[0.15rem] border-solid flex justify-center items-center transition-all duration-200 ${
//                       service.Selected === 1
//                         ? "border-sky-500"
//                         : "border-gray-400"
//                     }`}
//                   >
//                     {service.Selected === 1 && (
//                       <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         className="absolute w-4 h-4 text-sky-500 transition-all scale-100 opacity-100"
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="3"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                       >
//                         <polyline points="20 6 9 17 4 12" />
//                       </svg>
//                     )}
//                   </span>

//                   {/* Label */}
//                   <span className="mr-2 text-sm">
//                     {service.Title || "خدمت بدون عنوان"} -{" "}
//                     {Number(service.Price).toLocaleString()} ریال
//                   </span>

//                   {/* Icon */}
//                   <MdBuild
//                     className={`ml-auto text-xl transition-all duration-300 ${
//                       service.Selected === 1
//                         ? "text-sky-500"
//                         : "text-gray-300"
//                     }`}
//                   />
//                 </label>
//               )
//             )}
//           </div>
//         ))}
//       </div>

//       <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-lg p-4 bg-white flex flex-col gap-3">
//         <Button type="submit" className="rounded w-full">
//           مرحله بعدی <FaArrowLeft />
//         </Button>
//         <a
//           onClick={onPrevious}
//           role="button"
//           className="rounded w-full text-gray-500 flex items-center justify-center gap-2 transition-all cursor-pointer text-sm"
//         >
//           <FaArrowRight />
//           مرحله قبل
//         </a>
//       </div>
//     </form>
//   );
// };

// export default AddServices;

import React, { useEffect, useState } from "react";
import Button from "../button/ButtonCom";
import { FaArrowLeft, FaArrowRight, FaLock, FaPlus, FaMinus } from "react-icons/fa";
import { MdBuild } from "react-icons/md";

const AddServices = ({ onNext, onPrevious, formData, updateFormData }) => {
  const [coolerServices, setCoolerServices] = useState({});
  console.log("formdata Services", formData?.coolerSelection)

  useEffect(() => {
    if (!formData?.coolerSelection) return;

    const initialServices = {};
    formData.coolerSelection.forEach((cooler) => {
      initialServices[cooler.Id] =
        cooler.selectedServices?.map((service) => ({
          ServiceId: service.Id,
          Title: service.Title,
          Price: service.Price,
          Selected: service.IsAutoAdd ? 1 : 0,
          IsAutoAdd: service.IsAutoAdd,
          Quantity: service.IsAutoAdd ? cooler.count || 1 : 0, // تعداد پیش‌فرض برای سرویس‌های اجباری
        })) || [];
    });

    setCoolerServices(initialServices);
  }, [formData]);

  const handleServiceChange = (coolerId, serviceId, isChecked) => {
    setCoolerServices((prev) => ({
      ...prev,
      [coolerId]: prev[coolerId].map((s) =>
        s.ServiceId === serviceId 
          ? { 
              ...s, 
              Selected: isChecked ? 1 : 0,
              Quantity: isChecked ? 1 : 0 // اگر انتخاب شد، تعداد 1 باشد
            } 
          : s
      ),
    }));
  };

  const handleQuantityChange = (coolerId, serviceId, change) => {
    setCoolerServices((prev) => ({
      ...prev,
      [coolerId]: prev[coolerId].map((s) => {
        if (s.ServiceId === serviceId) {
          const newQuantity = Math.max(0, (s.Quantity || 0) + change);
          return {
            ...s,
            Quantity: newQuantity,
            Selected: newQuantity > 0 ? 1 : 0 // اگر تعداد بیشتر از 0 باشد، انتخاب شود
          };
        }
        return s;
      }),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedCoolers = formData.coolerSelection.map((cooler) => {
      const selected =
        coolerServices[cooler.Id]?.filter((s) => s.Selected === 1) || [];
      return {
        ...cooler,
        selectedServices: selected,
      };
    });

    const apiFormData = {
      ...formData,
      coolerSelection: updatedCoolers,
    };

    updateFormData(apiFormData);
    onNext();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 bg-white max-w-2xl mx-auto shadow-md flex flex-col min-h-screen pb-10"
    >
      <div className="flex-grow overflow-y-auto">
        <h2 className="text-sm sm:text-base lg:text-lg text-blue-900 mb-4">
          خدمات جانبی برای موتور کولرهای انتخاب‌شده
        </h2>

        {formData.coolerSelection.map((cooler) => (
          <div key={cooler.Id} className="mb-4 border p-3 rounded bg-blue-50">
            <p className="text-sm text-primary-blue mb-2">
              خدمات مربوط به موتور کولر شماره {cooler.Id} ({cooler.Title}) - تعداد: {cooler.count || 1}
            </p>

            {coolerServices[cooler.Id]?.map((service) =>
              service.IsAutoAdd ? (
                // 🔒 آیتم قفل‌شده (غیرقابل تغییر)
                <div
                  key={service.ServiceId}
                  className="flex items-center gap-2 mb-2 p-2 bg-gray-100 rounded border opacity-70"
                >
                  <FaLock className="text-gray-600 text-lg" />
                  <span className="flex-grow text-sm text-gray-700">
                    {service.Title || "خدمت بدون عنوان"} -{" "}
                    {Number(service.Price).toLocaleString()} ریال
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      className="w-8 h-8 rounded-full bg-gray-400 text-white flex items-center justify-center cursor-not-allowed"
                      disabled={true}
                    >
                      <FaMinus className="text-xs" />
                    </button>
                    <span className="w-8 text-center font-medium text-sm text-gray-600">
                      {service.Quantity || 1}
                    </span>
                    <button
                      type="button"
                      className="w-8 h-8 rounded-full bg-gray-400 text-white flex items-center justify-center cursor-not-allowed"
                      disabled={true}
                    >
                      <FaPlus className="text-xs" />
                    </button>
                  </div>
                </div>
              ) : (
                // ✅ آیتم معمولی قابل انتخاب
                <div
                  key={service.ServiceId}
                  className="flex items-center gap-2 mb-2 p-2 border rounded hover:bg-gray-50 transition-colors"
                >
                  <label
                    className="flex items-center gap-2 flex-grow cursor-pointer"
                    onClick={() =>
                      handleServiceChange(
                        cooler.Id,
                        service.ServiceId,
                        !(service.Selected === 1)
                      )
                    }
                  >
                    {/* Custom checkbox */}
                    <span
                      className={`relative w-[1.1rem] h-[1.1rem] rounded border-[0.15rem] border-solid flex justify-center items-center transition-all duration-200 ${
                        service.Selected === 1
                          ? "border-sky-500"
                          : "border-gray-400"
                      }`}
                    >
                      {service.Selected === 1 && (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="absolute w-4 h-4 text-sky-500 transition-all scale-100 opacity-100"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      )}
                    </span>

                    {/* Label */}
                    <span className="mr-2 text-sm">
                      {service.Title || "خدمت بدون عنوان"} -{" "}
                      {Number(service.Price).toLocaleString()} ریال
                    </span>

                    {/* Icon */}
                    <MdBuild
                      className={`ml-auto text-xl transition-all duration-300 ${
                        service.Selected === 1
                          ? "text-sky-500"
                          : "text-gray-300"
                      }`}
                    />
                  </label>

                  {/* Quantity Controls - فقط اگر سرویس انتخاب شده باشد */}
                  {service.Selected === 1 && (
                    <div className="flex items-center gap-2 mr-2">
                      <button
                        type="button"
                        onClick={() => handleQuantityChange(cooler.Id, service.ServiceId, -1)}
                        className="w-8 h-8 rounded-full bg-blue-900 text-white flex items-center justify-center hover:bg-blue-600 transition-colors"
                        disabled={service.Quantity <= 1}
                      >
                        <FaMinus className="text-xs" />
                      </button>
                      <span className="w-8 text-center font-medium text-sm">
                        {service.Quantity || 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleQuantityChange(cooler.Id, service.ServiceId, 1)}
                        className="w-8 h-8 rounded-full bg-blue-900 text-white flex items-center justify-center hover:bg-blue-600 transition-colors"
                      >
                        <FaPlus className="text-xs" />
                      </button>
                    </div>
                  )}
                </div>
              )
            )}
          </div>
        ))}
      </div>

      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-xl p-4 bg-white flex flex-col gap-3">
        <Button type="submit" className="rounded w-full">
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
    </form>
  );
};

export default AddServices;