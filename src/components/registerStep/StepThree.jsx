// import React, { useRef, useEffect } from "react";
// import "ol/ol.css"; // استایل OpenLayers
// import { Map, View } from "ol";
// import TileLayer from "ol/layer/Tile";
// import XYZ from "ol/source/XYZ";
// import { fromLonLat, toLonLat } from "ol/proj";
// import InputComponent from "./InputComponent";
// import Button from "../button/ButtonCom";
// import { FaArrowRight, FaArrowLeft } from "react-icons/fa"; // آیکون‌های فلش

// const StepThree = ({ onNext, onPrevious, formData, updateFormData }) => {
//   const mapRef = useRef(null);
//   const defaultLocation = { lat: 35.6892, lng: 51.389 }; // موقعیت پیش‌فرض: تهران
//   const location = formData.location || defaultLocation;
//   const address = formData.address || "";

//   useEffect(() => {
//     if (!mapRef.current) {
//       console.error("مرجع نقشه مقداردهی نشده است");
//       return;
//     }

//     // ایجاد نقشه با استفاده از OpenStreetMap
//     const map = new Map({
//       target: mapRef.current,
//       layers: [
//         new TileLayer({
//           source: new XYZ({
//             url: "https://{a-c}.tile.openstreetmap.org/{z}/{x}/{y}.png", // OpenStreetMap tiles
//           }),
//         }),
//       ],
//       view: new View({
//         center: fromLonLat([location.lng, location.lat]),
//         zoom: 13,
//       }),
//     });

//     // رویداد کلیک برای گرفتن مختصات
//     map.on("click", (event) => {
//       const [lng, lat] = toLonLat(event.coordinate);
//       console.log("مختصات کلیک:", { lat, lng });
//       updateFormData("location", { lat, lng });

//       // شبیه‌سازی دریافت آدرس از سرور
//       const simulatedAddress = `آدرس شبیه‌سازی‌شده (${lat.toFixed(
//         4
//       )}, ${lng.toFixed(4)})`;
//       updateFormData("address", simulatedAddress);
//     });

//     return () => {
//       map.setTarget(null); // پاک‌سازی منابع هنگام حذف کامپوننت
//     };
//   }, [location, updateFormData]);

//   const handleNextStep = () => {
//     if (!address || !location.lat || !location.lng) {
//       alert("لطفاً ابتدا یک موقعیت و آدرس معتبر انتخاب کنید.");
//       return;
//     }
//     onNext();
//   };

//   return (
//     <div className="p-4 bg-white rounded-lg max-w-md mx-auto shadow-md flex flex-col">
//       <p className="mb-4">لطفاً لوکیشن خود را انتخاب کنید:</p>

//       {/* نقشه */}
//       <div className="flex justify-center ">
//         <div
//           ref={mapRef}
//           className="rounded-lg overflow-hidden shadow-md"
//           style={{ height: "200px", width: "400px" }}
//         ></div>
//       </div>

//       {/* آدرس */}
//       <div className="mt-4">
//         <label className="block text-gray-600 mb-2">آدرس:</label>
//         <InputComponent
//           type="text"
//           value={address || "آدرس نامشخص"}
//           readOnly
//           className="w-full p-2 border rounded"
//         />
//       </div>

//       {/* مختصات */}
//       <p className="mt-4">{`Latitude: ${location.lat.toFixed(
//         4
//       )}, Longitude: ${location.lng.toFixed(4)}`}</p>

//       {/* دکمه‌های کنترل */}
//       <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white p-4 flex justify-between gap-4">
//       <Button className="rounded w-[45%]" onClick={onPrevious}>
//           <FaArrowRight />
//           مرحله قبل
//         </Button>
//         <Button className="rounded w-[45%]" onClick={handleNextStep}>
//           مرحله بعد
//           <FaArrowLeft />
//         </Button>
//       </div>
//     </div>
//   );
// };

// export default StepThree;

import React, { useRef, useEffect, useState } from "react";
import "ol/ol.css"; // استایل OpenLayers
import { Map, View } from "ol";
import TileLayer from "ol/layer/Tile";
import XYZ from "ol/source/XYZ";
import { fromLonLat, toLonLat } from "ol/proj";
import axios from "axios";
import InputComponent from "./InputComponent";
import Button from "../button/ButtonCom";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
import { API_BASE_URL, Api } from "../../services/Api";

const StepThree = ({ onNext, onPrevious, formData, updateFormData }) => {
  const mapRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // مقدار اولیه (مختصات تهران اگر مقدار نداشت)
  const defaultLocation = { lat: 35.6892, lng: 51.389 };
  const location = formData.location || defaultLocation;
  const address = formData.address || "";

  useEffect(() => {
    if (!mapRef.current) {
      console.error("مرجع نقشه مقداردهی نشده است");
      return;
    }

    const map = new Map({
      target: mapRef.current,
      layers: [
        new TileLayer({
          source: new XYZ({
            // url: "https://api.neshan.org/v1/map/tiles/{z}/{x}/{y}", // نقشه نشان
            url: "https://{a-c}.tile.openstreetmap.org/{z}/{x}/{y}.png", // OpenStreetMap tiles

            // attributions: "© Neshan Map",
          }),
        }),
      ],
      view: new View({
        center: fromLonLat([
          formData.location?.lng || 51.389,
          formData.location?.lat || 35.6892,
        ]),
        zoom: 13,
      }),
    });

    // رویداد کلیک روی نقشه برای انتخاب موقعیت
    map.on("click", async (event) => {
      const [lng, lat] = toLonLat(event.coordinate);
      console.log("مختصات انتخاب‌شده:", { lat, lng });

      updateFormData("location", { lat, lng }); // ذخیره در فرم
      await fetchAddress(lat, lng); // دریافت آدرس و ذخیره در فرم
    });

    return () => {
      map.setTarget(null);
    };
  }, [location, updateFormData]);

  // دریافت آدرس از API نقشه نشان براساس مختصات
  // const fetchAddress = async (lat, lng) => {
  //   if (!lat || !lng) return;
  //   setLoading(true);
  //   setError(null);

  //   try {
  //     const response = await Api.get(
  //       `${API_BASE_URL}/Customer/address-format?lat=${lat}&lng=${lng}`//از بک اند بگیرم
  //     );
  //     console.log(response)
  //     const rawAddress = response.data.formatted_address;
  //     updateFormData("address", rawAddress || "آدرس یافت نشد");
  //     console.log(rawAddress)
  //   } catch (error) {
  //     console.error("خطا در دریافت آدرس :", error);
  //     setError("خطا در دریافت آدرس");
  //     updateFormData("address", "خطا در دریافت آدرس");
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  const fetchAddress = async (lat, lng) => {
    if (!lat || !lng) return;
    setLoading(true);
    setError(null);
  
    try {
      const response = await Api.get(
        `${API_BASE_URL}/Customer/address-format?lat=${lat}&lng=${lng}`
      );
  
      console.log("🔍 داده دریافتی از API:", response.data); // بررسی لاگ
  
      const addressData = response.data;
      if (!addressData || !addressData.address) {
        throw new Error("آدرس معتبر دریافت نشد");
      }
  
      // فرمت نهایی آدرس را بساز
      const formattedAddress = `${addressData.address}, ${addressData.city}, ${addressData.state}`;
  
      console.log("✅ آدرس نهایی:", formattedAddress); // بررسی مقدار آدرس
  
      updateFormData("address", formattedAddress);
    } catch (error) {
      console.error("❌ خطا در دریافت آدرس:", error);
      setError("خطا در دریافت آدرس");
      updateFormData("address", "خطا در دریافت آدرس");
    } finally {
      setLoading(false);
    }
  };
  

  const handleNextStep = () => {
    if (
      !formData.address ||
      !formData.location?.lat ||
      !formData.location?.lng
    ) {
      alert("لطفاً یک موقعیت و آدرس معتبر انتخاب کنید.");
      return;
    }
    onNext();
  };

  return (
    <div className="p-4 bg-white max-w-md mx-auto shadow-md flex flex-col h-[70vh]">
      <p className="mb-4">لطفاً لوکیشن خود را انتخاب کنید:</p>

      {/* نقشه */}
      <div className="flex justify-center">
        <div
          ref={mapRef}
          className="rounded-lg overflow-hidden shadow-md"
          style={{ height: "200px", width: "400px" }}
        ></div>
      </div>

      {/* آدرس */}
      <div className="mt-4">
        <label className="block text-gray-600 mb-2">آدرس:</label>
        <InputComponent
          isTextarea={true}
          value={
            loading
              ? "در حال دریافت آدرس..."
              : formData.address || "آدرس یافت نشد"
          }
          onChange={(e) => updateFormData("address", e.target.value)}
          className="h-20"
        />
      </div>

      {/* مختصات */}

      <p className="mt-4 font-bold text-blue-900">
        مختصات انتخاب‌شده: <br />
        Latitude: {formData.location?.lat?.toFixed(6)} | Longitude:{" "}
        {formData.location?.lng?.toFixed(6)}
      </p>

      {error && <p className="text-red-500 text-sm">{error}</p>}

      {/* دکمه‌های کنترل */}
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white p-4 flex justify-between gap-4">
        <Button className="rounded w-[45%]" onClick={onPrevious}>
          <FaArrowRight />
          مرحله قبل
        </Button>
        <Button className="rounded w-[45%]" onClick={handleNextStep}>
          مرحله بعد
          <FaArrowLeft />
        </Button>
      </div>
    </div>
  );
};

export default StepThree;
