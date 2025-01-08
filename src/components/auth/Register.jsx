import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import  { useState } from "react";
import { CityContext } from "../../context/CityContext";
import { LocationContext } from "../../context/LocationContext";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import { motion } from "framer-motion";
import Navbar from "../navbar/Navbar";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import repairmanRegister from "../../assets/img/repairman1.png"
import ButtonCom from "../button/ButtonCom";
import { Spinner } from "@material-tailwind/react";


const Register = () => {
  const { cities, areas, handleCityChange } = useContext(CityContext);
  const { location, setLocation, address, fetchAddress } = useContext(LocationContext);
  
  const navigate = useNavigate(); // برای هدایت به صفحه لاگین
  const [isSubmitting, setIsSubmitting] = useState(false); // مدیریت وضعیت ارسال فرم

  // تعریف اسکیما اعتبارسنجی با Yup
  const validationSchema = Yup.object().shape({
    fullName: Yup.string().required("نام کامل الزامی است."),
    privatePhone: Yup.string()
      .matches(/^\d{10,11}$/, "شماره تماس باید ۱۰ یا ۱۱ رقم باشد.")
      .required("شماره تماس خصوصی الزامی است."),
    
      publicPhone: Yup.string()
      .matches(/^\d{10,11}$/, "شماره تماس باید ۱۰ یا ۱۱ رقم باشد.")
      .required("شماره تماس عمومی الزامی است."),
      city: Yup.string().required("انتخاب شهر الزامی است."),
      areas: Yup.array().min(1, "حداقل یک منطقه انتخاب کنید."),
  });

  // استفاده از React Hook Form
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema),
  });

  const handleMapClick = (lat, lng) => {
    setLocation({ lat, lng });
    fetchAddress(lat, lng);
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

  const onSubmit = async (data) => {
    const formData = {
      ...data,
      location, // اطلاعات لوکیشن
      address,  // آدرس مربوطه
    };
    setIsSubmitting(true); // فعال کردن اسپینر

    try {
      const response = await axios.post("http://localhost:8000/register", formData);
  
      if (response.status === 201) {
        // پیام موفقیت‌آمیز
        alert("ثبت‌نام با موفقیت انجام شد!");
        navigate("/login");
      }
    } catch (error) {
      console.error("خطا در ارسال داده:", error);
      alert("خطا در ثبت‌نام! لطفاً دوباره تلاش کنید.");
    } finally{
      setIsSubmitting(false); // غیرفعال کردن اسپینر
    }
  };
  

  return (
    <>
      <Navbar />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-100 to-purple-200"
      >
      
        
      
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white shadow-lg rounded-lg p-8 m-8 w-full max-w-lg space-y-6"
        >
          <img
                  src={repairmanRegister}
                  alt="تصویر تعمیرات"
                  className="w-40 h-full object-cover rounded-full shadow-lg m-auto"
                />
          <h2 className="text-2xl font-bold text-center text-gray-700">ثبت نام همکاران</h2>

          {/* فیلدهای عمومی */}
          <div>
            <label className="block text-gray-600 mb-2">نام کامل</label>
            <input
              type="text"
              placeholder="نام کامل"
              {...register("fullName")}
              className="w-full p-3 border rounded-lg shadow-sm focus:outline-none focus:ring focus:ring-blue-300"
            />
            {errors.fullName && <p className="text-red-500 text-sm">{errors.fullName.message}</p>}
          </div>

          <div>
            <label className="block text-gray-600 mb-2">شماره تماس خصوصی</label>
            <input
              type="text"
              placeholder="شماره تماس خصوصی"
              {...register("privatePhone")}
              className="w-full p-3 border rounded-lg shadow-sm focus:outline-none focus:ring focus:ring-blue-300"
            />
            {errors.privatePhone && (
              <p className="text-red-500 text-sm">{errors.privatePhone.message}</p>
            )}
          </div>

         {/* شماره تماس عمومی */}
          <div>
            <label className="block text-gray-600 mb-2">شماره تماس عمومی</label>
            <input
              type="text"
              placeholder="شماره تماس عمومی"
              {...register("publicPhone")}
              className="w-full p-3 border rounded-lg shadow-sm focus:outline-none focus:ring focus:ring-blue-300"
            />
            {errors.publicPhone && (
              <p className="text-red-500 text-sm">{errors.publicPhone.message}</p>
            )}
          </div>

          {/* انتخاب شهر */}
          <div>
            <label className="block text-gray-600 mb-2">انتخاب شهر</label>
            <select
              {...register("city")}
              onChange={(e) => {
                setValue("city", e.target.value);
                handleCityChange(e.target.value);
              }}
              className="w-full p-3 border rounded-lg shadow-sm focus:outline-none focus:ring focus:ring-blue-300"
            >
              <option value="">انتخاب شهر</option>
              {cities.map((city) => (
                <option key={city.id} value={city.city}>
                  {city.city}
                </option>
              ))}
            </select>
            {errors.city && <p className="text-red-500 text-sm">{errors.city.message}</p>}
          </div>

          {/* انتخاب مناطق */}
          <div>
            <label className="block text-gray-600 mb-2">مناطق کاری</label>
            <div className="grid grid-cols-2 gap-2">
              {areas.map((area) => (
                <label key={area.id} className="flex items-center">
                  <input
                    type="checkbox"
                    value={area.name}
                    {...register("areas")}
                    className="mr-2"
                  />
                  {area.name}
                </label>
              ))}
            </div>
          </div>

          {/* نقشه */}
          <div>
            <label className="block text-gray-600 mb-2">انتخاب لوکیشن</label>
            <div className="rounded-lg overflow-hidden shadow-md">
              <MapContainer
                center={[location.lat, location.lng]}
                zoom={13}
                style={{ height: "300px", width: "100%" }}
              >
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution="&copy; OpenStreetMap contributors"
                />
                <Marker position={[location.lat, location.lng]} />
                <MapEvents />
              </MapContainer>
            </div>
          </div>

          {/* آدرس */}
          <div>
            <label className="block text-gray-600 mb-2">آدرس</label>
            <input
              type="text"
              value={address}
              readOnly
              className="w-full p-3 border rounded-lg shadow-sm bg-gray-100"
            />
          </div>

          {/* دکمه ارسال */}
          <ButtonCom
            type="submit"
            disabled={isSubmitting}
          >
           {isSubmitting ? (
              <Spinner size="h-20 w-20" color="text-blue-500" />
            ) : (
              "ثبت نام"
            )}
          </ButtonCom>
        </form>
      </motion.div>
    </>
  );
};

export default Register;
