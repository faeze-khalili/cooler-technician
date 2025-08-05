// import React, { useState, useEffect, useCallback } from "react";
// import { useForm } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
// import * as yup from "yup";
// import Button from "../button/ButtonCom";
// import { FaArrowRight, FaArrowLeft, FaCheckCircle } from "react-icons/fa";
// import useCoolerData from "../../hooks/useCoolerData";
// import { toast } from "react-toastify";
// import { showToastOnce, TOAST_IDS } from "../../services/toastService";
// import { TiTickOutline } from "react-icons/ti";

// const schema = yup.object().shape({
//   coolerCounts: yup
//     .object()
//     .test("at-least-one", "حداقل یک کولر را انتخاب کنید.", (value) =>
//       Object.values(value).some((count) => count > 0)
//     )
//     .test("max-total-count", "در هر سفارش بیش از 5 محصول امکان انجام نداریم. در صورتی که بیش از 5 سفارش دارید در سفارشات دیگر ثبت نمایید.", (value) => {
//       const totalCount = Object.values(value).reduce((sum, count) => sum + (count || 0), 0);
//       return totalCount <= 5;
//     }),
// });

// const StepFour = ({ onNext, onPrevious, formData, updateFormData }) => {
//   const {
//     data: availableCoolers,
//     loading: fetchLoading,
//     error: fetchError,
//   } = useCoolerData();

//   const {
//     register,
//     handleSubmit,
//     watch,
//     setValue,
//     formState: { errors },
//     trigger,
//   } = useForm({
//     defaultValues: {
//       coolerCounts: formData.coolerCounts || {},
//     },
//     resolver: yupResolver(schema),
//   });

//   // حالت مربوط به تعداد کولرهای انتخاب‌شده
//   const coolerCounts = watch("coolerCounts");

//   // محاسبه تعداد کل محصولات انتخاب شده
//   const totalSelectedCount = Object.values(coolerCounts).reduce(
//     (sum, count) => sum + (count || 0),
//     0
//   );

//   // بهینه‌سازی updateFormData با useCallback
//   const updateFormDataSafe = useCallback(
//     (key, value) => {
//       updateFormData(key, value);
//     },
//     [updateFormData]
//   );

//   // جلوگیری از re-render بی‌نهایت
//   useEffect(() => {
//     if (
//       JSON.stringify(formData.coolerCounts) !== JSON.stringify(coolerCounts)
//     ) {
//       updateFormDataSafe("coolerCounts", coolerCounts);
//     }
//   }, [coolerCounts, updateFormDataSafe, formData.coolerCounts]);

//   // توابع افزایش و کاهش تعداد کولر
//   const handleIncrement = (id) => {
//     const currentCount = coolerCounts[id] || 0;
//     const newTotalCount = totalSelectedCount + 1;

//     if (newTotalCount > 5) {
//       showToastOnce(
//         TOAST_IDS.MAX_PRODUCTS_ERROR,
//         "در هر سفارش امکان نصب و بهسازی بیش از 5 محصول را نداریم. در صورتی که بیش از 5 سفارش دارید در سفارشات دیگر ثبت نمایید.",
//         "error"
//       );
//       return;
//     }

//     setValue(`coolerCounts.${id}`, currentCount + 1);
//     // اعتبارسنجی مجدد برای بروزرسانی خطاها
//     trigger("coolerCounts");
//   };

//   useEffect(() => {
//     if (errors.coolerCounts?.message) {
//       showToastOnce(TOAST_IDS.STEP_FOUR_ERROR, errors.coolerCounts.message, "error");
//     }
//   }, [errors.coolerCounts]);

//   const handleDecrement = (id) => {
//     if ((coolerCounts[id] || 0) > 0) {
//       setValue(`coolerCounts.${id}`, coolerCounts[id] - 1);
//       // اعتبارسنجی مجدد برای بروزرسانی خطاها
//       trigger("coolerCounts");
//     }
//   };

//   // ارسال فرم و ذخیره اطلاعات انتخاب‌شده
//   const onSubmit = (data) => {
//     updateFormDataSafe("coolerCounts", coolerCounts);

//     // پیدا کردن کولرهای انتخاب‌شده از داده‌های API
//     const selectedCoolers = availableCoolers
//       .filter((cooler) => data.coolerCounts[cooler.Id] > 0)
//       .map((cooler) => ({
//         Id: cooler.Id,
//         Title: cooler.Title,
//         ManufactureYear: cooler.ManufactureYear,
//         Brand: cooler.Brand,
//         count: data.coolerCounts[cooler.Id],
//         price: cooler.Price,
//         selectedServices: (cooler.RelatedServices || []).map((service) => ({
//           Id: service.Id,
//           Title: service.Title,
//           Price: service.Price,
//           IsAutoAdd: service.IsAutoAdd,
//           Selected: service.IsAutoAdd ? 1 : 0,
//         })),
//       }));

//     updateFormDataSafe("coolerSelection", selectedCoolers);
//     onNext();
//   };

//   return (
//     <div className="p-4 bg-white max-w-2xl mx-auto shadow-md flex flex-col min-h-screen pb-10">
//       <div className="flex-grow overflow-y-auto">
//         {fetchLoading ? (
//           <p className="text-center text-blue-500">
//             ⏳ در حال دریافت اطلاعات...
//           </p>
//         ) : fetchError ? (
//           <p className="text-center text-red-500">{fetchError}</p>
//         ) : (
//           <>
//             {/* نمایش تعداد کل محصولات انتخاب شده */}
//             <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 mb-4">
//               <p className="text-sm text-gray-700 text-center">
//                 تعداد کل محصولات انتخاب شده: {totalSelectedCount} از 5
//               </p>
//               {totalSelectedCount >= 5 && (
//                 <p className="text-xs text-orange-600 text-center mt-1 min-h-10">
// در هر سفارش امکان نصب و بهسازی بیش از 5 محصول را نداریم. در صورتی که بیش از 5 سفارش دارید در سفارشات دیگر ثبت نمایید.                </p>
//               )}
//             </div>

//             {availableCoolers.map((cooler) => (
//               <div
//                 key={cooler.Id}
//                 className="border rounded-lg p-4 mb-3 shadow-sm bg-blue-50"
//               >
//                 <div className="flex justify-between items-center">
//                   <div className="flex flex-col px-4">
//                     <div className="flex items-center gap-2">
//                       <FaCheckCircle className="text-primary-blue" />
//                       <span className="text-sm sm:text-sm lg:text-base text-primary-blue">
//                         {cooler.Title}
//                       </span>
//                     </div>
//                     <p className="text-sm text-gray-600 mt-1">
//                       قیمت: {Number(cooler.Price).toLocaleString()} ریال
//                     </p>
//                   </div>
//                   <div className="flex items-center gap-3">
//                     <button
//                       type="button"
//                       onClick={() => handleDecrement(cooler.Id)}
//                       className="bg-gray-300 text-gray-700 px-3 py-1 rounded-full"
//                       disabled={(coolerCounts[cooler.Id] || 0) === 0}
//                     >
//                       -
//                     </button>
//                     <span className="text-lg">
//                       {coolerCounts[cooler.Id] || 0}
//                     </span>
//                     <button
//                       type="button"
//                       onClick={() => handleIncrement(cooler.Id)}
//                       className={`px-3 py-1 rounded-full ${
//                         totalSelectedCount >= 5
//                           ? "bg-gray-300 text-gray-500 cursor-not-allowed"
//                           : "bg-primary-blue text-white"
//                       }`}
//                       disabled={totalSelectedCount >= 5}
//                     >
//                       +
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </>
//         )}
//         <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
//           <p className="text-blue-800 text-sm flex items-start">
//             <TiTickOutline className="text-blue-600 text-lg mt-0.5 ml-2 flex-shrink-0" />
//             این طرح برای تمامی کولرهای آبی 5500 و 7500 قابل اجراست.
//           </p>
//         </div>
//       </div>

//       <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-xl p-4 bg-white flex flex-col gap-3">
//         <Button
//           type="submit"
//           onClick={handleSubmit(onSubmit)}
//           className="rounded w-full"
//         >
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
//     </div>
//   );
// };

// export default StepFour;
import React, { useState, useEffect, useCallback } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Button from "../button/ButtonCom";
import {
  FaArrowRight,
  FaArrowLeft,
  FaCheckCircle,
  FaTimes,
  FaExpand,
} from "react-icons/fa";
import useCoolerData from "../../hooks/useCoolerData";
import { toast } from "react-toastify";
import { showToastOnce, TOAST_IDS } from "../../services/toastService";
import { TiTickOutline } from "react-icons/ti";
import ImageBLDC from "../../assets/img/motorImage1.webp";

const schema = yup.object().shape({
  coolerCounts: yup
    .object()
    .test("at-least-one", "حداقل یک کولر را انتخاب کنید.", (value) =>
      Object.values(value).some((count) => count > 0)
    )
    .test(
      "max-total-count",
      "در هر سفارش بیش از 5 محصول امکان انجام نداریم. در صورتی که بیش از 5 سفارش دارید در سفارشات دیگر ثبت نمایید.",
      (value) => {
        const totalCount = Object.values(value).reduce(
          (sum, count) => sum + (count || 0),
          0
        );
        return totalCount <= 5;
      }
    ),
});

// کامپوننت Modal برای نمایش عکس بزرگ
const ImageModal = ({ isOpen, onClose, imageSrc, title }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div className="relative max-w-4xl max-h-full">
        <button
          onClick={onClose}
          className="absolute -top-4 -right-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors z-10"
        >
          <FaTimes className="text-gray-600" />
        </button>
        <img
          src={imageSrc}
          alt={title}
          className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4 rounded-b-lg">
          <h3 className="text-white text-lg font-semibold">{title}</h3>
        </div>
      </div>
    </div>
  );
};

const StepFour = ({ onNext, onPrevious, formData, updateFormData }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // عکس‌های فرانت (موقتی)
  // const mockImages = {
  //   1: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&crop=center", // کولر آبی مدرن
  //   2: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&crop=center", // کولر سفید
  //   3: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&crop=center", // کولر خاکستری
  // };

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
    trigger,
  } = useForm({
    defaultValues: {
      coolerCounts: formData.coolerCounts || {},
    },
    resolver: yupResolver(schema),
  });

  // حالت مربوط به تعداد کولرهای انتخاب‌شده
  const coolerCounts = watch("coolerCounts");

  // محاسبه تعداد کل محصولات انتخاب شده
  const totalSelectedCount = Object.values(coolerCounts).reduce(
    (sum, count) => sum + (count || 0),
    0
  );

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
    const currentCount = coolerCounts[id] || 0;
    const newTotalCount = totalSelectedCount + 1;

    if (newTotalCount > 5) {
      showToastOnce(
        TOAST_IDS.MAX_PRODUCTS_ERROR,
        "در هر سفارش امکان نصب و بهسازی بیش از 5 محصول را نداریم. در صورتی که بیش از 5 سفارش دارید در سفارشات دیگر ثبت نمایید.",
        "error"
      );
      return;
    }

    setValue(`coolerCounts.${id}`, currentCount + 1);
    // اعتبارسنجی مجدد برای بروزرسانی خطاها
    trigger("coolerCounts");
  };

  useEffect(() => {
    if (errors.coolerCounts?.message) {
      showToastOnce(
        TOAST_IDS.STEP_FOUR_ERROR,
        errors.coolerCounts.message,
        "error"
      );
    }
  }, [errors.coolerCounts]);

  const handleDecrement = (id) => {
    if ((coolerCounts[id] || 0) > 0) {
      setValue(`coolerCounts.${id}`, coolerCounts[id] - 1);
      // اعتبارسنجی مجدد برای بروزرسانی خطاها
      trigger("coolerCounts");
    }
  };

  // تابع باز کردن modal عکس
  const handleImageClick = (imageSrc, title) => {
    setSelectedImage({ src: imageSrc, title });
    setIsModalOpen(true);
  };

  // تابع بستن modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedImage(null);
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
    <div className="p-4 bg-white max-w-2xl mx-auto shadow-md flex flex-col min-h-screen pb-10">
      <div className="flex-grow overflow-y-auto">
        {fetchLoading ? (
          <p className="text-center text-blue-500">
            ⏳ در حال دریافت اطلاعات...
          </p>
        ) : fetchError ? (
          <p className="text-center text-red-500">{fetchError}</p>
        ) : (
          <>
            {/* نمایش تعداد کل محصولات انتخاب شده */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 mb-4 min-h-10">
              <p className="text-sm text-gray-700 text-center">
                تعداد کل محصولات انتخاب شده: {totalSelectedCount} از 5
              </p>
              {totalSelectedCount >= 5 && (
                <p className="text-xs text-orange-600 text-center mt-1">
                  در هر سفارش امکان نصب و بهسازی بیش از 5 محصول را نداریم. در
                  صورتی که بیش از 5 سفارش دارید در سفارشات دیگر ثبت نمایید.
                </p>
              )}
            </div>

            {availableCoolers.map((cooler, index) => {
              // استفاده از عکس موقتی (بعداً از API می‌آید)
              // const imageSrc = mockImages[cooler.Id] || `https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&crop=center&sig=${cooler.Id}`;
              const imageSrc = [ImageBLDC];

              return (
                <div
                  key={cooler.Id}
                  className="border rounded-xl p-4 mb-4 shadow-sm bg-gradient-to-r from-blue-50 to-indigo-50 hover:shadow-md transition-shadow duration-200"
                >
                  <div className="flex flex-row items-center gap-4">
                    <div className="flex-shrink-0 relative">
                      {/* بخش عکس تامبنیل */}
                      <div
                        className="w-16 h-16 sm:w-24 sm:h-24 rounded-lg overflow-hidden cursor-pointer group shadow-sm hover:shadow-lg transition-all duration-200"
                        onClick={() => handleImageClick(imageSrc, cooler.Title)}
                      >
                        <img
                          src={imageSrc}
                          alt={cooler.Title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 flex items-center justify-center transition-all duration-200">
                          <FaExpand className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                        </div>
                      </div>
                    </div>

                    {/* بخش اطلاعات محصول */}
                    <div className="flex flex-1 flex-row items-center justify-between gap-4">
                      <div className="flex flex-col">
                        <div className="flex items-center gap-2 mb-2">
                          <FaCheckCircle className="text-primary-blue flex-shrink-0" />
                          <span className="text-xs md:text-sm text-primary-blue font-medium">
                            {cooler.Title}
                          </span>
                        </div>
                        <p className="text-xs md:text-sm text-gray-600">
                          قیمت:{" "}
                          <span className="font-semibold">
                            {Number(cooler.Price).toLocaleString()}
                          </span>{" "}
                          ریال
                        </p>
                        <p className="text-xs md:text-sm text-gray-500">
                          {cooler.Description}
                        </p>
                      </div>

                      {/* بخش کنترل تعداد */}
                      <div className="flex items-center justify-end gap-3 mt-3">
                        <button
                          type="button"
                          onClick={() => handleDecrement(cooler.Id)}
                          className="bg-gray-200 hover:bg-gray-300 text-gray-700 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
                          disabled={(coolerCounts[cooler.Id] || 0) === 0}
                        >
                          -
                        </button>
                        <span className="text-lg font-semibold min-w-[24px] text-center">
                          {coolerCounts[cooler.Id] || 0}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleIncrement(cooler.Id)}
                          className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-150 ${
                            totalSelectedCount >= 5
                              ? "bg-gray-200 text-gray-500 cursor-not-allowed opacity-50"
                              : "bg-primary-blue hover:bg-blue-600 text-white shadow-sm hover:shadow-md"
                          }`}
                          disabled={totalSelectedCount >= 5}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </>
        )}

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-blue-800 text-sm flex items-start">
            <TiTickOutline className="text-blue-600 text-lg mt-0.5 ml-2 flex-shrink-0" />
            این طرح برای تمامی کولرهای آبی 5500 و 7500 قابل اجراست.
          </p>
        </div>
      </div>

      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-xl p-4 bg-white flex flex-col gap-3">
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

      {/* Modal برای نمایش عکس بزرگ */}
      <ImageModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        imageSrc={selectedImage?.src}
        title={selectedImage?.title}
      />
    </div>
  );
};

export default StepFour;
