// import React, { useContext, useEffect, useState } from "react";
// import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
// import "leaflet/dist/leaflet.css";
// import { CityContext } from "../../context/CityContext";
// import { LocationContext } from "../../context/LocationContext";
// import Select from "react-select";
// import { useForm, Controller } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
// import * as Yup from "yup";
// import { motion } from "framer-motion";
// import repairman from "../../assets/img/repair.png";
// import Container from "../../components/container/Container";
// import Navbar from "../../components/navbar/Navbar";

// const deviceOptions = [
//   { value: "absal111", label: "آبسال 111", cost: 500 },
//   { value: "arg123", label: "ارج 123", cost: 1000 },
//   { value: "general1", label: "1جنرال", cost: 1500 },
//   { value: "absal222", label: "آبسال 222", cost: 500 },
//   { value: "arg124", label: "ارج 124", cost: 1000 },
//   { value: "general2", label: "2جنرال", cost: 1500 },
// ];

// const Register = () => {
//   const { cities, areas, handleCityChange } = useContext(CityContext);
//   const { location, setLocation, address, fetchAddress } =
//     useContext(LocationContext);
//   const [costDetails, setCostDetails] = useState(null);
//   const [isPaymentVisible, setIsPaymentVisible] = useState(false);
//   const [isProcessing, setIsProcessing] = useState(false);

//   // اعتبارسنجی فرم
//   const validationSchema = Yup.object().shape({
//     fullName: Yup.string().required("نام و نام خانوادگی الزامی است."),
//     phoneNumber: Yup.string()
//       .matches(/^\d{10,11}$/, "شماره موبایل باید ۱۰ یا ۱۱ رقم باشد.")
//       .required("شماره موبایل الزامی است."),
//     city: Yup.string().required("انتخاب شهر الزامی است."),
//     device: Yup.object().required("انتخاب دستگاه الزامی است."),
//     // areas: Yup.string().of(Yup.string()).min(1, "حداقل یک منطقه کاری باید انتخاب شود."),
//   });

//   const {
//     register,
//     handleSubmit,
//     setValue,
//     control,
//     formState: { errors },
//   } = useForm({
//     resolver: yupResolver(validationSchema),
//   });

//   const handleMapClick = (lat, lng) => {
//     setLocation({ lat, lng });
//     fetchAddress(lat, lng);
//   };

//   const MapEvents = () => {
//     useMapEvents({
//       click: (e) => {
//         const { lat, lng } = e.latlng;
//         handleMapClick(lat, lng);
//       },
//     });
//     return null;
//   };

//   const calculateCost = (data) => {
//     if (!data.device || !data.device.cost) {
//       alert("لطفاً دستگاه را به درستی انتخاب کنید.");
//       return;
//     }
//     const baseCost = data.device.cost;
//     const distanceCost = Math.random() * 50; // شبیه‌سازی هزینه مسافت
//     const tax = (baseCost + distanceCost) * 0.09;
//     const total = baseCost + distanceCost + tax;

//     setCostDetails({
//       baseCost,
//       distanceCost,
//       tax,
//       total,
//     });

//     setIsPaymentVisible(true); // نمایش گزینه‌های پرداخت
//     setIsOpen(true); // نمایش پاپ‌آپ
//   };

//   const onSubmit = async (data) => {
//     const formData = {
//       ...data,
//       // areas: Array.isArray(data.areas) ? data.areas : [data.areas], // تبدیل به آرایه
//       location,
//       address,
//     };

//     // ذخیره موقت داده‌های فرم برای ارسال پس از پرداخت
//     setCostDetails({ ...costDetails, formData });
//     calculateCost(data);
//   };

//  const handleCashPayment = async () => {
//   setIsProcessing(true);
//   try {
//     console.log("در حال انجام پرداخت نقدی...");
//     await new Promise((resolve) => setTimeout(resolve, 2000));
//     console.log("پرداخت نقدی موفقیت‌آمیز بود!");
//     await sendFormToServer(costDetails.formData, "پرداخت نقدی");
//   } catch (error) {
//     console.error("خطا در پرداخت نقدی:", error);
//     alert("خطا در ثبت پرداخت نقدی.");
//   } finally {
//     setIsProcessing(false);
//   }
// };
//   const handleInstallmentPayment = async () => {
//     try {
//       // شبیه‌سازی انجام پرداخت اقساطی
//       console.log("در حال انجام پرداخت اقساطی...");
//       await new Promise((resolve) => setTimeout(resolve, 2000)); // شبیه‌سازی تاخیر پرداخت
//       console.log("پرداخت اقساطی موفقیت‌آمیز بود!");

//       // ارسال فرم به سرور
//       await sendFormToServer(costDetails.formData, "پرداخت اقساطی");
//     } catch (error) {
//       console.error("خطا در پرداخت اقساطی:", error);
//       alert("خطا در ثبت پرداخت اقساطی.");
//     }
//   };

//   const sendFormToServer = async (formData, paymentMethod) => {
//     try {
//       const finalData = {
//         ...formData,
//         paymentMethod,
//         paymentStatus: "موفقیت‌آمیز", // این فیلد برای سرور ارسال می‌شود
//       };

//       console.log("در حال ارسال داده‌ها به سرور...", finalData);
//       const response = await fetch("http://localhost:8000/repairRequests", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(finalData),
//       });

//       if (!response.ok) {
//         throw new Error("خطا در ارسال داده‌ها به سرور");
//       }

//       const result = await response.json();
//       console.log("نتیجه ارسال فرم:", result);
//       alert("فرم با موفقیت ارسال شد!");
//     } catch (error) {
//       console.error("خطا در ارسال فرم:", error);
//       alert("خطایی در ارسال داده‌ها رخ داد. لطفاً دوباره تلاش کنید.");
//     }
//   };
//   useEffect(() => {
//     // تنظیمات اولیه فرم
//     setValue("city", "");
//     setValue("device", null);
//     setValue("areas", "");
//   }, [setValue]);

//   const [isOpen, setIsOpen] = useState(false);

//   const togglePopup = () => {
//     setIsOpen(!isOpen);
//   };

//   return (
//     <>
//       <Navbar />
//       <Container>
//         <motion.div
//           initial={{ opacity: 0, y: -50 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           className="w-full mb-5 "
//         >
//           <img
//             src={repairman}
//             alt="تصویر تعمیرات"
//             className="w-40 h-full object-cover rounded-lg shadow-lg m-auto"
//           />
//         </motion.div>
//         <div className="flex justify-center px-0 items-center my-5 flex-col md:flex-row">
//           {/* فرم سمت راست */}
//           <motion.div
//             initial={{ opacity: 0, x: 50 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.8 }}
//             className="md:w-2/3"
//           >
//             <form
//               onSubmit={handleSubmit(onSubmit)}
//               className="max-w-lg mx-auto bg-white shadow-lg rounded-lg p-6 space-y-6"
//             >
//               <h1 className="text-2xl font-bold text-center text-gray-700">
//                 فرم درخواست تعمیرات
//               </h1>

//               {/* نام و نام خانوادگی */}
//               <div>
//                 <label className="block text-gray-600 mb-2">
//                   نام و نام خانوادگی
//                 </label>
//                 <input
//                   type="text"
//                   {...register("fullName")}
//                   className="w-full p-3 border rounded-lg shadow-sm focus:outline-none focus:ring focus:ring-blue-300"
//                 />
//                 {errors.fullName && (
//                   <p className="text-red-500 text-sm">
//                     {errors.fullName.message}
//                   </p>
//                 )}
//               </div>

//               {/* شماره موبایل */}
//               <div>
//                 <label className="block text-gray-600 mb-2">شماره موبایل</label>
//                 <input
//                   type="text"
//                   {...register("phoneNumber")}
//                   className="w-full p-3 border rounded-lg shadow-sm focus:outline-none focus:ring focus:ring-blue-300"
//                 />
//                 {errors.phoneNumber && (
//                   <p className="text-red-500 text-sm">
//                     {errors.phoneNumber.message}
//                   </p>
//                 )}
//               </div>

//               {/* انتخاب دستگاه */}
//               <div>
//                 <label className="block text-gray-600 mb-2">
//                   انتخاب دستگاه
//                 </label>
//                 <Controller
//                   name="device"
//                   control={control}
//                   render={({ field }) => (
//                     <Select
//                       {...field}
//                       options={deviceOptions}
//                       placeholder="انتخاب دستگاه"
//                       getOptionLabel={(e) => `${e.label} (${e.cost} تومان)`}
//                       getOptionValue={(e) => e.value}
//                     />
//                   )}
//                 />
//                 {errors.device && (
//                   <p className="text-red-500 text-sm">
//                     {errors.device.message}
//                   </p>
//                 )}
//               </div>

//               {/* انتخاب شهر */}
//               <div>
//                 <label className="block text-gray-600 mb-2">انتخاب شهر</label>
//                 <select
//                   {...register("city")}
//                   onChange={(e) => {
//                     setValue("city", e.target.value);
//                     handleCityChange(e.target.value);
//                   }}
//                   className="w-full p-3 border rounded-lg shadow-sm focus:outline-none focus:ring focus:ring-blue-300"
//                 >
//                   <option value="">انتخاب شهر</option>
//                   {cities.map((city) => (
//                     <option key={city.id} value={city.city}>
//                       {city.city}
//                     </option>
//                   ))}
//                 </select>
//                 {errors.city && (
//                   <p className="text-red-500 text-sm">{errors.city.message}</p>
//                 )}
//               </div>

//               {/* انتخاب مناطق کاری */}
//               <div>
//                 <label className="block text-gray-600 mb-2">انتخاب منطقه</label>
//                 <div className="grid grid-cols-2 gap-2">
//                   {areas.map((area) => (
//                     <label key={area.id} className="flex items-center">
//                       <input
//                         type="radio"
//                         value={area.name}
//                         {...register("areas")}
//                         className="mr-2"
//                       />
//                       {area.name}
//                     </label>
//                   ))}
//                 </div>
//                 {errors.areas && (
//                   <p className="text-red-500 text-sm">{errors.areas.message}</p>
//                 )}
//               </div>

//               {/* نقشه */}
//               <div>
//                 <label className="block text-gray-600 mb-2">
//                   انتخاب لوکیشن
//                 </label>
//                 <MapContainer
//                   className="z-0"
//                   center={[location.lat, location.lng]}
//                   zoom={13}
//                   style={{ height: "300px", width: "100%" }}
//                 >
//                   <TileLayer
//                     url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//                     attribution="&copy; OpenStreetMap contributors"
//                   />
//                   <Marker position={[location.lat, location.lng]} />
//                   <MapEvents />
//                 </MapContainer>
//               </div>

//               {/* آدرس */}
//               <div>
//                 <label className="block text-gray-600 mb-2">آدرس</label>
//                 <input
//                   type="text"
//                   value={address}
//                   readOnly
//                   className="w-full p-3 border rounded-lg shadow-sm bg-gray-100"
//                 />
//               </div>

//               {/* دکمه ارسال */}
//               <motion.button
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 type="button" // تغییر نوع دکمه به button برای جلوگیری از ارسال فرم
//                 onClick={handleSubmit(calculateCost)} // اجرای تابع calculateCost هنگام کلیک
//                 className="w-full bg-blue-500 text-white py-3 rounded-lg shadow-lg hover:bg-blue-600 transition duration-300"
//               >
//                 ارسال درخواست
//               </motion.button>
//             </form>

//             {isOpen && costDetails && (
//               <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-100">
//                 <div className="bg-white p-6 rounded shadow-lg w-80 z-110">
//                   <h2 className="text-xl font-bold mb-4">برآورد هزینه ها</h2>
//                   <div className="mt-4 border border-gray-300 p-4 rounded-lg shadow">
//                     <p>هزینه دستگاه: {costDetails.baseCost} تومان</p>
//                     <p>
//                       هزینه ایاب و ذهاب: {costDetails.distanceCost.toFixed(2)}{" "}
//                       تومان
//                     </p>
//                     <p>مالیات: {costDetails.tax.toFixed(2)} تومان</p>
//                     <p className="font-bold">
//                       هزینه کل: {costDetails.total.toFixed(2)} تومان
//                     </p>
//                   </div>
//                   {isPaymentVisible && (
//                     <div className="flex justify-between mt-4">
//                       <button
//                         onClick={handleCashPayment}
//                         className="bg-green-500 text-white py-2 px-4 rounded-md hover:bg-green-600"
//                       >
//                         پرداخت نقدی
//                       </button>
//                       <button
//                         onClick={handleInstallmentPayment}
//                         className="bg-yellow-500 text-white py-2 px-4 rounded-md hover:bg-yellow-600"
//                       >
//                         پرداخت اقساطی
//                       </button>
//                     </div>
//                   )}
//                   <button
//                     onClick={togglePopup}
//                     className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
//                   >
//                     بستن
//                   </button>
//                 </div>
//               </div>
//             )}
//           </motion.div>
//         </div>
//       </Container>
//     </>
//   );
// };

// export default Register;

import React, { useState } from "react";
import Timeline from "../../components/registerStep/Timeline";
import StepOne from "../../components/registerStep/StepOne";
import StepTwo from "../../components/registerStep/StepTwo";
import StepThree from "../../components/registerStep/StepThree";
import StepFour from "../../components/repairSteps/StepFour";
import StepFive from "../../components/repairSteps/StepFive";
import FinalSubmit from "../../components/registerStep/FinalSubmit";
import PaymentSuccess from "../../components/repairSteps/PaymentSucces";
import TimePicker from "../../components/repairSteps/TimePicker";
import Summary from "../../components/repairSteps/Summary";
import { RepairProvider, useRepairContext } from "../../context/RepairContext";
import fill from "../../assets/img/fillform.png"
import fillform from "../../assets/img/backform.jpg";

// import back from "../../assets/img/back2.png"


import {
  FaMobileAlt,
  FaKey,
  FaUser,
  FaMapMarkerAlt,
  FaTools,
  FaDollarSign,
  FaClock,
  FaCheckCircle,
} from "react-icons/fa";

const steps = [
  {
    title: "ورود موبایل",
    description: "شماره موبایل را وارد کنید",
    icon: <FaMobileAlt />,
  },
  {
    title: "اطلاعات شخصی",
    description: "نام، نام خانوادگی و کد ملی",
    icon: <FaUser />,
  },
  {
    title: "انتخاب لوکیشن",
    description: "محل ارائه خدمات را مشخص کنید",
    icon: <FaMapMarkerAlt />,
  },
  {
    title: "نوع کولر",
    description: "نوع و تعداد کولر را مشخص کنید",
    icon: <FaTools />,
  },
  { title: "انتخاب زمان", description: "انتخاب بازه زمانی", icon: <FaClock /> },

  {
    title: "پرداخت",
    description: "هزینه را پرداخت کنید",
    icon: <FaDollarSign />,
  },
  // {
  //   title: "وضعیت پرداخت",
  //   description: "بررسی نتیجه پرداخت",
  //   icon: <FaCheckCircle />,
  // },
  // {
  //   title: "تایید نهایی",
  //   description: "مشاهده اطلاعات و ارسال سفارش",
  //   icon: <FaCheckCircle />,
  // },
];



const RepairForm = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const { repairData, updateRepairData } = useRepairContext(); // استفاده از کانتکست جدید

  const handleNext = () => {
    if (currentStep < steps.length - 1) setCurrentStep(currentStep + 1);
  };

  const handlePrevious = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  return (
     <div className="container shadow-2xl shadow-blue-100 relative bg-gradient-to-r from-blue-950 to-blue-900
           mx-auto bg-cover bg-center" style={{ backgroundImage: `url(${fillform})` }}>
          <img src={fill} alt="تصویر تعمیرات" className="absolute hidden md:block h-auto object-cover animate-float" />
      <RepairProvider>
        {/* نوار پیشرفت مراحل */}
        <Timeline currentStep={currentStep} steps={steps} title="ثبت درخواست"  />

        {/* نمایش کامپوننت مربوط به هر مرحله */}
        <div className="mt-0">
          {currentStep === 0 && (
            <StepOne
              onNext={handleNext}
              formData={repairData}
              updateFormData={updateRepairData}
            />
          )}
          {currentStep === 1 && (
            <StepTwo
              onNext={handleNext}
              onPrevious={handlePrevious}
              formData={repairData}
              updateFormData={updateRepairData}
            />
          )}
          {currentStep === 2 && (
            <StepThree
              onNext={handleNext}
              onPrevious={handlePrevious}
              formData={repairData}
              updateFormData={updateRepairData}
            />
          )}
          {currentStep === 3 && (
            <StepFour
              onNext={handleNext}
              onPrevious={handlePrevious}
              formData={repairData}
              updateFormData={updateRepairData}
            />
          )}
          {currentStep === 4 && (
            <TimePicker
              onNext={handleNext}
              onPrevious={handlePrevious}
              formData={repairData}
              updateFormData={updateRepairData}
            />
          )}
          {currentStep === 5 && (
            <StepFive
              onNext={handleNext}
              onPrevious={handlePrevious}
              formData={repairData}
              updateFormData={updateRepairData}
            />
          )}
          {/* {currentStep === 5 && (
            <FinalSubmit
              onNext={handleNext}
              onPrevious={handlePrevious}
              formData={repairData}
              updateFormData={updateRepairData}
            />
          )} */}
          {/* {currentStep === 6 && <PaymentSuccess onNext={handleNext} />}
          {currentStep === 7 && (
            <TimePicker
              onNext={handleNext}
              onPrevious={handlePrevious}
              formData={repairData}
              updateFormData={updateRepairData}
            />
          )} */}
          
        </div>
      </RepairProvider>
    </div>
  );
};

export default RepairForm;
