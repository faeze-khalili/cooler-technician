// // import { useNavigate } from "react-router-dom";
// // import { useContext } from "react";
// // import  { useState } from "react";
// // import { CityContext } from "../../context/CityContext";
// // import { LocationContext } from "../../context/LocationContext";
// // import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
// // import { motion } from "framer-motion";
// // import Navbar from "../navbar/Navbar";
// // import * as Yup from "yup";
// // import { yupResolver } from "@hookform/resolvers/yup";
// // import { useForm } from "react-hook-form";
// // import repairmanRegister from "../../assets/img/repairman1.png"
// // import ButtonCom from "../button/ButtonCom";
// // import { Spinner } from "@material-tailwind/react";

// // const Register = () => {
// //   const { cities, areas, handleCityChange } = useContext(CityContext);
// //   const { location, setLocation, address, fetchAddress } = useContext(LocationContext);

// //   const navigate = useNavigate(); // برای هدایت به صفحه لاگین
// //   const [isSubmitting, setIsSubmitting] = useState(false); // مدیریت وضعیت ارسال فرم

// //   // تعریف اسکیما اعتبارسنجی با Yup
// //   const validationSchema = Yup.object().shape({
// //     fullName: Yup.string().required("نام کامل الزامی است."),
// //     privatePhone: Yup.string()
// //       .matches(/^\d{10,11}$/, "شماره تماس باید ۱۰ یا ۱۱ رقم باشد.")
// //       .required("شماره تماس خصوصی الزامی است."),

// //       publicPhone: Yup.string()
// //       .matches(/^\d{10,11}$/, "شماره تماس باید ۱۰ یا ۱۱ رقم باشد.")
// //       .required("شماره تماس عمومی الزامی است."),
// //       city: Yup.string().required("انتخاب شهر الزامی است."),
// //       areas: Yup.array().min(1, "حداقل یک منطقه انتخاب کنید."),
// //   });

// //   // استفاده از React Hook Form
// //   const {
// //     register,
// //     handleSubmit,
// //     setValue,
// //     formState: { errors },
// //   } = useForm({
// //     resolver: yupResolver(validationSchema),
// //   });

// //   const handleMapClick = (lat, lng) => {
// //     setLocation({ lat, lng });
// //     fetchAddress(lat, lng);
// //   };

// //   const MapEvents = () => {
// //     useMapEvents({
// //       click: (e) => {
// //         const { lat, lng } = e.latlng;
// //         handleMapClick(lat, lng);
// //       },
// //     });
// //     return null;
// //   };

// //   const onSubmit = async (data) => {
// //     const formData = {
// //       ...data,
// //       location, // اطلاعات لوکیشن
// //       address,  // آدرس مربوطه
// //     };
// //     setIsSubmitting(true); // فعال کردن اسپینر

// //     try {
// //       const response = await axios.post("http://localhost:8000/register", formData);

// //       if (response.status === 201) {
// //         // پیام موفقیت‌آمیز
// //         alert("ثبت‌نام با موفقیت انجام شد!");
// //         navigate("/login");
// //       }
// //     } catch (error) {
// //       console.error("خطا در ارسال داده:", error);
// //       alert("خطا در ثبت‌نام! لطفاً دوباره تلاش کنید.");
// //     } finally{
// //       setIsSubmitting(false); // غیرفعال کردن اسپینر
// //     }
// //   };

// //   return (
// //     <>
// //       <Navbar />

// //       <motion.div
// //         initial={{ opacity: 0, y: 50 }}
// //         animate={{ opacity: 1, y: 0 }}
// //         transition={{ duration: 0.8, ease: "easeInOut" }}
// //         className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-100 to-purple-200"
// //       >

// //         <form
// //           onSubmit={handleSubmit(onSubmit)}
// //           className="bg-white shadow-lg rounded-lg p-8 m-8 w-full max-w-lg space-y-6"
// //         >
// //           <img
// //                   src={repairmanRegister}
// //                   alt="تصویر تعمیرات"
// //                   className="w-40 h-full object-cover rounded-full shadow-lg m-auto"
// //                 />
// //           <h2 className="text-2xl font-bold text-center text-gray-700">ثبت نام همکاران</h2>

// //           {/* فیلدهای عمومی */}
// //           <div>
// //             <label className="block text-gray-600 mb-2">نام کامل</label>
// //             <input
// //               type="text"
// //               placeholder="نام کامل"
// //               {...register("fullName")}
// //               className="w-full p-3 border rounded-lg shadow-sm focus:outline-none focus:ring focus:ring-blue-300"
// //             />
// //             {errors.fullName && <p className="text-red-500 text-sm">{errors.fullName.message}</p>}
// //           </div>

// //           <div>
// //             <label className="block text-gray-600 mb-2">شماره تماس خصوصی</label>
// //             <input
// //               type="text"
// //               placeholder="شماره تماس خصوصی"
// //               {...register("privatePhone")}
// //               className="w-full p-3 border rounded-lg shadow-sm focus:outline-none focus:ring focus:ring-blue-300"
// //             />
// //             {errors.privatePhone && (
// //               <p className="text-red-500 text-sm">{errors.privatePhone.message}</p>
// //             )}
// //           </div>

// //          {/* شماره تماس عمومی */}
// //           <div>
// //             <label className="block text-gray-600 mb-2">شماره تماس عمومی</label>
// //             <input
// //               type="text"
// //               placeholder="شماره تماس عمومی"
// //               {...register("publicPhone")}
// //               className="w-full p-3 border rounded-lg shadow-sm focus:outline-none focus:ring focus:ring-blue-300"
// //             />
// //             {errors.publicPhone && (
// //               <p className="text-red-500 text-sm">{errors.publicPhone.message}</p>
// //             )}
// //           </div>

// //           {/* انتخاب شهر */}
// //           <div>
// //             <label className="block text-gray-600 mb-2">انتخاب شهر</label>
// //             <select
// //               {...register("city")}
// //               onChange={(e) => {
// //                 setValue("city", e.target.value);
// //                 handleCityChange(e.target.value);
// //               }}
// //               className="w-full p-3 border rounded-lg shadow-sm focus:outline-none focus:ring focus:ring-blue-300"
// //             >
// //               <option value="">انتخاب شهر</option>
// //               {cities.map((city) => (
// //                 <option key={city.id} value={city.city}>
// //                   {city.city}
// //                 </option>
// //               ))}
// //             </select>
// //             {errors.city && <p className="text-red-500 text-sm">{errors.city.message}</p>}
// //           </div>

// //           {/* انتخاب مناطق */}
// //           <div>
// //             <label className="block text-gray-600 mb-2">مناطق کاری</label>
// //             <div className="grid grid-cols-2 gap-2">
// //               {areas.map((area) => (
// //                 <label key={area.id} className="flex items-center">
// //                   <input
// //                     type="checkbox"
// //                     value={area.name}
// //                     {...register("areas")}
// //                     className="mr-2"
// //                   />
// //                   {area.name}
// //                 </label>
// //               ))}
// //             </div>
// //           </div>

// //           {/* نقشه */}
// //           <div>
// //             <label className="block text-gray-600 mb-2">انتخاب لوکیشن</label>
// //             <div className="rounded-lg overflow-hidden shadow-md">
// //               <MapContainer
// //                 center={[location.lat, location.lng]}
// //                 zoom={13}
// //                 style={{ height: "300px", width: "100%" }}
// //               >
// //                 <TileLayer
// //                   url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
// //                   attribution="&copy; OpenStreetMap contributors"
// //                 />
// //                 <Marker position={[location.lat, location.lng]} />
// //                 <MapEvents />
// //               </MapContainer>
// //             </div>
// //           </div>

// //           {/* آدرس */}
// //           <div>
// //             <label className="block text-gray-600 mb-2">آدرس</label>
// //             <input
// //               type="text"
// //               value={address}
// //               readOnly
// //               className="w-full p-3 border rounded-lg shadow-sm bg-gray-100"
// //             />
// //           </div>

// //           {/* دکمه ارسال */}
// //           <ButtonCom
// //             type="submit"
// //             disabled={isSubmitting}
// //           >
// //            {isSubmitting ? (
// //               <Spinner size="h-20 w-20" color="text-blue-500" />
// //             ) : (
// //               "ثبت نام"
// //             )}
// //           </ButtonCom>
// //         </form>
// //       </motion.div>
// //     </>
// //   );
// // };

// // export default Register;
// import { useNavigate } from "react-router-dom";
// import { useContext, useState } from "react";
// import { CityContext } from "../../context/CityContext";
// import { LocationContext } from "../../context/LocationContext";
// import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
// import { motion } from "framer-motion";
// import Navbar from "../navbar/Navbar";
// import * as Yup from "yup";
// import { yupResolver } from "@hookform/resolvers/yup";
// import { useForm } from "react-hook-form";
// import axios from "axios";
// import repairmanRegister from "../../assets/img/repairman1.png";
// import ButtonCom from "../button/ButtonCom";
// import { Spinner } from "@material-tailwind/react";

// const Register = () => {
//   const { cities, areas, handleCityChange } = useContext(CityContext);
//   const { location, setLocation, address, fetchAddress } = useContext(LocationContext);
//   const navigate = useNavigate(); // برای هدایت به صفحه لاگین
//   const [isSubmitting, setIsSubmitting] = useState(false); // مدیریت وضعیت ارسال فرم

//   // تعریف اسکیما اعتبارسنجی با Yup
//   const validationSchema = Yup.object().shape({
//     fullName: Yup.string().required("نام کامل الزامی است."),
//     privatePhone: Yup.string()
//       .matches(/^\d{10,11}$/, "شماره تماس باید ۱۰ یا ۱۱ رقم باشد.")
//       .required("شماره تماس خصوصی الزامی است."),
//     publicPhone: Yup.string()
//       .matches(/^\d{10,11}$/, "شماره تماس باید ۱۰ یا ۱۱ رقم باشد.")
//       .required("شماره تماس عمومی الزامی است."),
//     city: Yup.string().required("انتخاب شهر الزامی است."),
//     areas: Yup.array().min(1, "حداقل یک منطقه انتخاب کنید."),
//   });

//   // استفاده از React Hook Form
//   const {
//     register,
//     handleSubmit,
//     setValue,
//     formState: { errors },
//   } = useForm({
//     resolver: yupResolver(validationSchema),
//   });

//   // مدیریت کلیک روی نقشه
//   const handleMapClick = (lat, lng) => {
//     setLocation({ lat, lng });
//     fetchAddress(lat, lng);
//   };

//   // کامپوننت مدیریت رویداد نقشه
//   const MapEvents = () => {
//     useMapEvents({
//       click: (e) => {
//         const { lat, lng } = e.latlng;
//         handleMapClick(lat, lng);
//       },
//     });
//     return null;
//   };

//   // ارسال فرم
//   const onSubmit = async (data) => {
//     const formData = {
//       ...data,
//       areas: Array.isArray(data.areas) ? data.areas : [data.areas], // اطمینان از آرایه بودن مناطق
//       location,
//       address,
//     };

//     console.log("داده‌های ارسال‌شده:", formData); // بررسی داده‌های ارسالی

//     setIsSubmitting(true);

//     try {
//       const response = await axios.post("http://localhost:8000/users", formData);

//       if (response.status === 201) {
//         alert("ثبت‌نام با موفقیت انجام شد!");
//         navigate("/login");
//       }
//     } catch (error) {
//       console.error("خطا در ارسال داده:", error);
//       alert("خطا در ثبت‌نام! لطفاً دوباره تلاش کنید.");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <>
//       <Navbar />

//       <motion.div
//         initial={{ opacity: 0, y: 50 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8, ease: "easeInOut" }}
//         className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-100 to-purple-200"
//       >
//         <form
//           onSubmit={handleSubmit(onSubmit)}
//           className="bg-white shadow-lg rounded-lg p-8 m-8 w-full max-w-lg space-y-6"
//         >
//           <img
//             src={repairmanRegister}
//             alt="تصویر تعمیرات"
//             className="w-40 h-full object-cover rounded-full shadow-lg m-auto"
//           />
//           <h2 className="text-2xl font-bold text-center text-gray-700">
//             ثبت نام همکاران
//           </h2>

//           {/* فیلدهای عمومی */}
//           <div>
//             <label className="block text-gray-600 mb-2">نام کامل</label>
//             <input
//               type="text"
//               placeholder="نام کامل"
//               {...register("fullName")}
//               className="w-full p-3 border rounded-lg shadow-sm focus:outline-none focus:ring focus:ring-blue-300"
//             />
//             {errors.fullName && (
//               <p className="text-red-500 text-sm">{errors.fullName.message}</p>
//             )}
//           </div>

//           {/* شماره تماس خصوصی */}
//           <div>
//             <label className="block text-gray-600 mb-2">شماره تماس خصوصی</label>
//             <input
//               type="text"
//               placeholder="شماره تماس خصوصی"
//               {...register("privatePhone")}
//               className="w-full p-3 border rounded-lg shadow-sm focus:outline-none focus:ring focus:ring-blue-300"
//             />
//             {errors.privatePhone && (
//               <p className="text-red-500 text-sm">{errors.privatePhone.message}</p>
//             )}
//           </div>

//           {/* شماره تماس عمومی */}
//           <div>
//             <label className="block text-gray-600 mb-2">شماره تماس عمومی</label>
//             <input
//               type="text"
//               placeholder="شماره تماس عمومی"
//               {...register("publicPhone")}
//               className="w-full p-3 border rounded-lg shadow-sm focus:outline-none focus:ring focus:ring-blue-300"
//             />
//             {errors.publicPhone && (
//               <p className="text-red-500 text-sm">{errors.publicPhone.message}</p>
//             )}
//           </div>

//           {/* انتخاب شهر */}
//           <div>
//             <label className="block text-gray-600 mb-2">انتخاب شهر</label>
//             <select
//               {...register("city")}
//               onChange={(e) => {
//                 setValue("city", e.target.value);
//                 handleCityChange(e.target.value);
//               }}
//               className="w-full p-3 border rounded-lg shadow-sm focus:outline-none focus:ring focus:ring-blue-300"
//             >
//               <option value="">انتخاب شهر</option>
//               {cities.map((city) => (
//                 <option key={city.id} value={city.city}>
//                   {city.city}
//                 </option>
//               ))}
//             </select>
//             {errors.city && (
//               <p className="text-red-500 text-sm">{errors.city.message}</p>
//             )}
//           </div>

//           {/* انتخاب مناطق */}
//           <div>
//             <label className="block text-gray-600 mb-2">مناطق کاری</label>
//             <div className="grid grid-cols-2 gap-2">
//               {areas.map((area) => (
//                 <label key={area.id} className="flex items-center">
//                   <input
//                     type="checkbox"
//                     value={area.name}
//                     {...register("areas")}
//                     className="mr-2"
//                   />
//                   {area.name}
//                 </label>
//               ))}
//             </div>
//           </div>

//           {/* نقشه */}
//           <div>
//             <label className="block text-gray-600 mb-2">انتخاب لوکیشن</label>
//             <div className="rounded-lg overflow-hidden shadow-md">
//               <MapContainer
//                 center={[location.lat, location.lng]}
//                 zoom={13}
//                 style={{ height: "300px", width: "100%" }}
//               >
//                 <TileLayer
//                   url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//                   attribution="&copy; OpenStreetMap contributors"
//                 />
//                 <Marker position={[location.lat, location.lng]} />
//                 <MapEvents />
//               </MapContainer>
//             </div>
//           </div>

//           {/* آدرس */}
//           <div>
//             <label className="block text-gray-600 mb-2">آدرس</label>
//             <input
//               type="text"
//               value={address}
//               readOnly
//               className="w-full p-3 border rounded-lg shadow-sm bg-gray-100"
//             />
//           </div>

//           {/* دکمه ارسال */}
//           <ButtonCom type="submit" disabled={isSubmitting}>
//             {isSubmitting ? (
//               <Spinner size="h-20 w-20" color="text-blue-500" />
//             ) : (
//               "ثبت نام"
//             )}
//           </ButtonCom>
//         </form>
//       </motion.div>
//     </>
//   );
// };

// export default Register;
// import React from "react";
// import { FormProvider } from "../../context/FormContext";
// import FormStep1 from "../registerStep/StepOne";
// import FormStep2 from "../registerStep/StepTwo";
// import FormStep3 from "../registerStep/StepThree";
// import FinalSubmit from "../registerStep/FinalSubmit";

// const App = () => {
//   return (
//     <FormProvider>
//       <div className="max-w-screen-lg mx-auto p-6">
//         <FormStep1 />
//         <FormStep2 />
//         <FormStep3 />
//         <FinalSubmit />
//       </div>
//     </FormProvider>
//   );
// };

// export default App;
// src/App.jsx
import React, { useState } from "react";
import { useFormContext } from "../../context/FormContext";
import { useNavigate } from "react-router-dom";
import fillform from "../../assets/img/backform.jpg";
import Timeline from "../registerStep/Timeline";
import StepOne from "../registerStep/StepOneInfo";
import StepTwo from "../registerStep/StepTwo";
import StepThree from "../registerStep/StepThree";
import StepFour from "../registerStep/StepFour";
import StepFive from "../registerStep/StepFive"; 
import FinalSubmit from "../registerStep/FinalSubmitSummary";
import OtpSubmit from "../registerStep/FinalSubmitOTP";
import fill from "../../assets/img/fillform.png"

import {
  FaMobileAlt,
  FaUser,
  FaMapMarkerAlt,
  FaRegBuilding,
  FaMap,
  FaCheckCircle,
} from "react-icons/fa";

const steps = [
  { title: "ثبت شماره همراه", description: "ثبت‌نام و ورود اطلاعات", icon: <FaMobileAlt /> },
  // { title: "مرحله دوم", description: "تایید اطلاعات و اسناد", icon: <FaUser /> },
  { title: "انتخاب لوکیشن", description: "انتخاب لوکیشن", icon: <FaMapMarkerAlt /> },
  // { title: "مرحله چهارم", description: "ثبت مدارک", icon: <FaRegBuilding /> },
  { title: "انتخاب مناطق کاری", description: "انتخاب مناطق کاری", icon: <FaMap /> }, 
  { title: "اعتبار سنجی شماره همراه", description: "شماره همراه", icon: <FaCheckCircle /> },
  { title: "اعتبار سنجی", description: "شماره همراه", icon: <FaCheckCircle /> },

];

const Register = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();

  const { formData, updateFormData } = useFormContext();

  const handleNext = () => {
    if (currentStep < steps.length - 1) setCurrentStep(currentStep + 1);
  };

  const handlePrevious = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

 

  return (
    
      <div className="container relative bg-gradient-to-r from-blue-950 to-blue-900
       mx-auto bg-cover bg-center" style={{ backgroundImage: `url(${fillform})` }}>
      <img src={fill} alt="تصویر تعمیرات" className="absolute hidden md:block h-auto object-cover animate-float" />

        {/* Timeline */}
        <Timeline currentStep={currentStep} steps={steps} title="ثبت نام سرویس کاران"/>

        {/* Step Content */}
        <div className="flex justify-center items-center mt-0">
          <div className="w-full md:w-1/2">
            {currentStep === 0 && <StepOne onNext={handleNext} formData={formData} updateFormData={updateFormData} mode="register" />}
            {/* {currentStep === 1 && <StepTwo onNext={handleNext} onPrevious={handlePrevious} formData={formData} updateFormData={updateFormData} />} */}
            {currentStep === 1 && <StepThree onNext={handleNext} onPrevious={handlePrevious} formData={formData} updateFormData={updateFormData} />}
            {/* {currentStep === 2 && <StepFour onNext={handleNext} onPrevious={handlePrevious} formData={formData} updateFormData={updateFormData} />} */}
            {currentStep === 2 && <StepFive onNext={handleNext} onPrevious={handlePrevious} formData={formData} updateFormData={updateFormData} />} 
            {currentStep === 3 && <FinalSubmit onNext={handleNext} onPrevious={handlePrevious} formData={formData} updateFormData={updateFormData}  />}
            {currentStep === 4 && <OtpSubmit onPrevious={handlePrevious}  />}

          </div>
          {/* <img src={repairmanRegister} alt="تصویر تعمیرات" className="hidden md:block w-1/4 h-auto object-cover rounded-lg shadow-lg" /> */}
        </div>
      </div>
 
  );
};

export default Register;

