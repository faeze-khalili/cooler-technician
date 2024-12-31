// import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom"; // برای هدایت کاربر

// const Register = () => {
//   const [formData, setFormData] = useState({
//     fullName: "",
//     privatePhone: "",
//     publicPhone: "",
//     city: "",
//     address: "",
//     location: { lat: 35.6892, lng: 51.3890 }, // موقعیت پیش‌فرض (تهران)
//     areas: [],
//   });
//   const [cities, setCities] = useState([]); // لیست شهرها
//   const [areas, setAreas] = useState([]); // لیست مناطق
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate(); // تعریف navigate
//   const formatAddress = (address) => {
//     if (!address) return "آدرس نامشخص";

//     const { road, suburb, city, state, country } = address;

//     // ترتیب: کشور > استان > شهر > منطقه > خیابان
//     return [
//       country || "",
//       state || "",
//       city || "",
//       suburb || "",
//       road || "",
//     ]
//       .filter((part) => part) // حذف بخش‌های خالی
//       .join("، ");
//   };

//   const handleMapClick = (lat, lng) => {
//     setFormData((prevData) => ({
//       ...prevData,
//       location: { lat, lng },
//     }));
//        // تبدیل مختصات به آدرس (Reverse Geocoding)
//        axios
//        .get(
//          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
//        )
//        .then((response) => {
//         const rawAddress = response.data.address; // اطلاعات خام آدرس
//         const formattedAddress = formatAddress(rawAddress); // ترتیب‌دهی آدرس         
//          setFormData((prevData) => ({
//            ...prevData,
//            address: formattedAddress,
//          }));
//        })
//        .catch((error) => {
//          console.error("خطا در دریافت آدرس:", error);
//        });
//    }
//    const MapEvents = () => {
//     useMapEvents({
//       click: (e) => {
//         const { lat, lng } = e.latlng;
//         handleMapClick(lat, lng);
//       },
//     });
//     return null;
//   };

//   // دریافت لیست شهرها
//   useEffect(() => {
//     const fetchCities = async () => {
//       try {
//         const response = await axios.get("http://localhost:8000/cities");
//         if (Array.isArray(response.data)) {
//           setCities(response.data);
//         } else {
//           console.error("داده‌های دریافتی صحیح نیست:", response.data);
//           setCities([]);
//         }
//       } catch (error) {
//         console.error("خطا در دریافت لیست شهرها:", error);
//         setCities([]);
//       }
//     };

//     fetchCities();
//   }, []);

//   // دریافت مناطق بر اساس شهر
//   const handleCityChange = async (city) => {
//     setFormData({ ...formData, city, areas: [] });
//     try {
//       const response = await axios.get(`/api/areas?city=${city}`);
//       setAreas(response.data);
//     } catch (error) {
//       console.error("خطا در دریافت مناطق:", error);
//     }
//   };

//   // ثبت لوکیشن کاری
//   const handleMapLocation = (lat, lng) => {
//     setFormData({
//       ...formData,
//       location: { lat, lng },
//       address: `Lat: ${lat}, Lng: ${lng}`,
//     });
//   };

//   // مدیریت انتخاب مناطق
//   const handleCheckboxChange = (area) => {
//     const selectedAreas = [...formData.areas];
//     if (selectedAreas.includes(area)) {
//       const index = selectedAreas.indexOf(area);
//       selectedAreas.splice(index, 1);
//     } else {
//       selectedAreas.push(area);
//     }
//     setFormData({ ...formData, areas: selectedAreas });
//   };

//   // ارسال فرم ثبت‌نام
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       await axios.post("/api/auth/register", formData); // ارسال اطلاعات ثبت‌نام
//       alert("ثبت‌نام موفقیت‌آمیز بود!");
//       navigate("/login"); // هدایت به صفحه ورود
//     } catch (error) {
//       console.error("خطا در ثبت‌نام:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gray-100">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white p-6 rounded shadow-md w-full max-w-xl"
//       >
//         <h2 className="text-xl font-bold mb-4">ثبت‌نام</h2>

//         {/* نام کامل */}
//         <input
//           type="text"
//           placeholder="نام کامل"
//           value={formData.fullName}
//           onChange={(e) =>
//             setFormData({ ...formData, fullName: e.target.value })
//           }
//           className="w-full mb-3 p-2 border rounded"
//           required
//         />

//         {/* شماره تماس خصوصی */}
//         <input
//           type="text"
//           placeholder="شماره تماس خصوصی"
//           value={formData.privatePhone}
//           onChange={(e) =>
//             setFormData({ ...formData, privatePhone: e.target.value })
//           }
//           className="w-full mb-3 p-2 border rounded"
//           required
//         />

//         {/* شماره تماس عمومی */}
//         <input
//           type="text"
//           placeholder="شماره تماس عمومی"
//           value={formData.publicPhone}
//           onChange={(e) =>
//             setFormData({ ...formData, publicPhone: e.target.value })
//           }
//           className="w-full mb-3 p-2 border rounded"
//         />

//         {/* انتخاب شهر */}
//         <select
//           value={formData.city}
//           onChange={(e) => handleCityChange(e.target.value)}
//           className="w-full mb-3 p-2 border rounded"
//           required
//         >
//          <option value="">انتخاب شهر</option>
//           {Array.isArray(cities) &&
//             cities.map((city) => (
//               <option key={city.id} value={city.name}>
//                 {city.name}
//               </option>
//             ))}
//         </select>

//       {/* نقشه برای انتخاب لوکیشن */}
//       <div className="mb-4">
//           <label className="block mb-2 font-semibold">انتخاب لوکیشن کاری:</label>
//           <MapContainer
//             center={[formData.location.lat, formData.location.lng]}
//             zoom={13}
//             style={{ height: "400px", width: "100%" }}
//           >
//             <TileLayer
//               url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//               attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
//             />
//             <Marker position={[formData.location.lat, formData.location.lng]} />
//             <MapEvents />
//           </MapContainer>
//         </div>

//         {/* فیلد آدرس */}
//         <input
//           type="text"
//           placeholder="آدرس"
//           value={formData.address}
//           onChange={(e) => setFormData({ ...formData, address: e.target.value })}
//           className="w-full mb-3 p-2 border rounded"
//         />

//         {/* انتخاب مناطق */}
//         <div className="mb-3">
//           <label className="block mb-2">مناطق کاری:</label>
//           {areas.map((area) => (
//             <div key={area.id} className="flex items-center mb-2">
//               <input
//                 type="checkbox"
//                 id={area.name}
//                 checked={formData.areas.includes(area.name)}
//                 onChange={() => handleCheckboxChange(area.name)}
//                 className="mr-2"
//               />
//               <label htmlFor={area.name}>{area.name}</label>
//             </div>
//           ))}
//         </div>

//         {/* دکمه ثبت‌نام */}
//         <button
//           type="submit"
//           className="bg-blue-500 text-white w-full py-2 rounded"
//           disabled={loading}
//         >
//           {loading ? "در حال ارسال..." : "ثبت‌نام"}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default Register;

import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    privatePhone: "",
    publicPhone: "",
    city: "",
    address: "",
    location: { lat: 35.6892, lng: 51.3890 }, // موقعیت پیش‌فرض (تهران)
    areas: [],
  });
  const [cities, setCities] = useState([]);
  const [areas, setAreas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const navigate = useNavigate();

  // دریافت لیست شهرها
  useEffect(() => {
    const fetchCities = async () => {
      try {
        const response = await axios.get("http://localhost:8000/cities");
        setCities(response.data);
      } catch (error) {
        console.error("خطا در دریافت لیست شهرها:", error);
        setCities([]);
      }
    };
    fetchCities();
  }, []);

  // تغییر شهر و دریافت مناطق
  const handleCityChange = async (city) => {
    setFormData({ ...formData, city, areas: [] });
    try {
      const response = await axios.get(`http://localhost:8000/cities?city=${city}`);
      console.log("Areas data:", response.data.areas); // بررسی داده‌های برگشتی
      if (Array.isArray(response.data.areas)) {
        setAreas(response.data.areas);
      } else {
        console.error("داده‌های نامعتبر از API:", response.data);
        setAreas([]); // تنظیم به آرایه خالی
      }
    } catch (error) {
      console.error("خطا در دریافت مناطق:", error);
      setAreas([]); // تنظیم به آرایه خالی
    }
  };
  

  // مدیریت انتخاب مناطق
  const handleCheckboxChange = (area) => {
    const selectedAreas = [...formData.areas];
    if (selectedAreas.includes(area)) {
      const index = selectedAreas.indexOf(area);
      selectedAreas.splice(index, 1);
    } else {
      selectedAreas.push(area);
    }
    setFormData({ ...formData, areas: selectedAreas });
  };

  const formatAddress = (address) => {
    if (!address) return "آدرس نامشخص";
    const { road, suburb, city, state, country } = address;
    return [country, state, city, suburb, road].filter((part) => part).join("، ");
  };

  const handleMapClick = async (lat, lng) => {
    setFormData((prevData) => ({ ...prevData, location: { lat, lng } }));
    try {
      const response = await axios.get(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
      );
      const rawAddress = response.data.address;
      const formattedAddress = formatAddress(rawAddress);
      setFormData((prevData) => ({ ...prevData, address: formattedAddress }));
    } catch (error) {
      console.error("خطا در دریافت آدرس:", error);
    }
  };

  const MapEvents = () => {
    useMapEvents({
      click: (e) => {
        const { lat, lng } = e.latlng;
        handleMapClick(lat, lng);
      },
    });
    return null;
  };

  // مدیریت ارسال فرم
  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setLoading(true);
    try {
      await axios.post("/api/auth/register", formData);
      alert("ثبت‌نام موفقیت‌آمیز بود!");
      navigate("/login");
    } catch (error) {
      console.error("خطا در ثبت‌نام:", error);
    } finally {
      setLoading(false);
    }
  };

  // اعتبارسنجی فرم
  const validateForm = () => {
    const errors = {};
    if (!formData.fullName.trim()) errors.fullName = "نام کامل الزامی است.";
    if (!formData.privatePhone.trim())
      errors.privatePhone = "شماره تماس خصوصی الزامی است.";
    if (!/^\d{10,11}$/.test(formData.privatePhone))
      errors.privatePhone = "شماره تماس خصوصی نامعتبر است.";
    if (!formData.city) errors.city = "انتخاب شهر الزامی است.";
    return errors;
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow-md w-full max-w-xl"
      >
        <h2 className="text-xl font-bold mb-4">ثبت‌نام</h2>

        {/* فیلدهای عمومی */}
        <input
          type="text"
          placeholder="نام کامل"
          value={formData.fullName}
          onChange={(e) =>
            setFormData({ ...formData, fullName: e.target.value })
          }
          className="w-full mb-3 p-2 border rounded"
        />
        {formErrors.fullName && (
          <p className="text-red-500 text-sm">{formErrors.fullName}</p>
        )}

        <input
          type="text"
          placeholder="شماره تماس خصوصی"
          value={formData.privatePhone}
          onChange={(e) =>
            setFormData({ ...formData, privatePhone: e.target.value })
          }
          className="w-full mb-3 p-2 border rounded"
        />
        {formErrors.privatePhone && (
          <p className="text-red-500 text-sm">{formErrors.privatePhone}</p>
        )}
           <input
          type="text"
          placeholder="شماره تماس عمومی"
          value={formData.publicPhone}
          onChange={(e) =>
            setFormData({ ...formData, publicPhone: e.target.value })
          }
          className="w-full mb-3 p-2 border rounded"
        />
        {formErrors.publicPhone && (
          <p className="text-red-500 text-sm">{formErrors.publicPhone}</p>
        )}

        {/* انتخاب شهر */}
        <select
          value={formData.city}
          onChange={(e) => handleCityChange(e.target.value)}
          className="w-full mb-3 p-2 border rounded"
        >
          <option value="">انتخاب شهر</option>
          {cities.map((city) => (
            <option key={city.id} value={city.name}>
              {city.name}
            </option>
          ))}
        </select>
        {formErrors.city && (
          <p className="text-red-500 text-sm">{formErrors.city}</p>
        )}

        {/* انتخاب مناطق */}
        <div className="mb-3">
          <label className="block mb-2">مناطق کاری:</label>
          {areas.map((area) => (
            <div key={area.id} className="flex items-center mb-2">
              <input
                type="checkbox"
                id={area.name}
                checked={formData.areas.includes(area.name)}
                onChange={() => handleCheckboxChange(area.name)}
                className="mr-2"
              />
              <label htmlFor={area.name}>{area.name}</label>
            </div>
          ))}
        </div>

        {/* نقشه */}
        <div className="mb-4">
          <label className="block mb-2 font-semibold">انتخاب لوکیشن:</label>
          <MapContainer
            center={[formData.location.lat, formData.location.lng]}
            zoom={13}
            style={{ height: "400px", width: "100%" }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            <Marker position={[formData.location.lat, formData.location.lng]} />
            <MapEvents />
          </MapContainer>
        </div>

        {/* آدرس */}
        <input
          type="text"
          placeholder="آدرس"
          value={formData.address}
          readOnly
          className="w-full mb-3 p-2 border rounded bg-gray-100"
        />

        {/* دکمه ارسال */}
        <button
          type="submit"
          className="bg-blue-500 text-white w-full py-2 rounded"
          disabled={loading}
        >
          {loading ? "در حال ارسال..." : "ثبت‌نام"}
        </button>
      </form>
    </div>
  );
};

export default Register;
