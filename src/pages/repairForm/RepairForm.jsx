import React, { useState } from "react";
import Select from "react-select";
import axios from "axios";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import repairman from "../../assets/img/repair.png";
import Container from "../../components/container/Container";

const deviceOptions = [
  { value: "absal111", label: "آبسال 111", cost: 500 },
  { value: "arg123", label: "ارج 123", cost: 1000 },
  { value: "general1", label: "1جنرال", cost: 1500 },
  { value: "absal222", label: "آبسال 222", cost: 500 },
  { value: "arg124", label: "ارج 124", cost: 1000 },
  { value: "general2", label: "2جنرال", cost: 1500 },
  { value: "absal111", label: "آبسال 111", cost: 500 },
  { value: "arg125", label: "ارج 125", cost: 1000 },
  { value: "general3", label: "3جنرال", cost: 1500 },
  { value: "absal111", label: "آبسال 111", cost: 500 },
  { value: "arg126", label: "ارج 126", cost: 1000 },
  { value: "general4", label: "4جنرال", cost: 1500 }
];

const RepairForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    verificationCode: "",
    device: null,
    address: "",
    location: { lat: 35.6892, lng: 51.389 },
    isPhoneVerified: false,
  });

  const [sentCode, setSentCode] = useState("");
  const [costDetails, setCostDetails] = useState(null);
  const [markerColor, setMarkerColor] = useState("blue"); // رنگ پیش‌فرض آیکن

  // ارسال کد تأیید (شبیه‌سازی)
  const sendVerificationCode = () => {
    const generatedCode = Math.floor(1000 + Math.random() * 9000).toString();
    setSentCode(generatedCode);
    alert(`کد تأیید: ${generatedCode}`);
  };

  // تأیید شماره موبایل
  const verifyPhoneNumber = () => {
    if (formData.verificationCode === sentCode) {
      setFormData((prev) => ({ ...prev, isPhoneVerified: true }));
      alert("شماره تلفن تأیید شد!");
    } else {
      alert("کد وارد شده اشتباه است!");
    }
  };

  // انتخاب لوکیشن روی نقشه
  const handleMapClick = async (e) => {
    const clickedLocation = e.latlng;

    // تغییر مختصات
    setFormData((prev) => ({ ...prev, location: clickedLocation }));

    // تغییر رنگ آیکن
    setMarkerColor("red");

    // دریافت آدرس از طریق Geocoding
    try {
      const response = await axios.get(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${clickedLocation.lat}&lon=${clickedLocation.lng}`
      );
      const address = response.data.display_name || "آدرس یافت نشد";
      setFormData((prev) => ({ ...prev, address }));
    } catch (error) {
      console.error("Error fetching address:", error);
      alert("خطا در دریافت آدرس");
    }
  };

  const LocationMarker = () => {
    useMapEvents({
      click: handleMapClick,
    });
    return (
      <Marker
        position={formData.location}
        icon={
          L.divIcon({
            className: "custom-marker",
            html: `<i style="color: ${markerColor}" class="fas fa-map-marker-alt fa-2x"></i>`,
          })
        }
      ></Marker>
    );
  };

  // محاسبه هزینه
  const calculateCost = () => {
    if (!formData.device || !formData.location) {
      alert("لطفاً تمام اطلاعات لازم را وارد کنید.");
      return;
    }
    const baseCost = formData.device.cost;
    const distanceCost = Math.random() * 50; // شبیه‌سازی هزینه بر اساس مسافت
    const tax = (baseCost + distanceCost) * 0.09;
    const total = baseCost + distanceCost + tax;

    setCostDetails({
      baseCost,
      distanceCost,
      tax,
      total,
    });
  };

  // پرداخت نقدی
  const handleCashPayment = async () => {
    try {
      const response = await axios.post("http://localhost:5000/api/repair-requests", {
        ...formData,
        costDetails,
        paymentMethod: "cash",
      });
      alert("پرداخت نقدی با موفقیت ثبت شد!");
    } catch (error) {
      console.error("Error during cash payment:", error);
      alert("خطایی در ثبت پرداخت نقدی رخ داده است.");
    }
  };

  // پرداخت اقساطی
  const handleInstallmentPayment = async () => {
    try {
      const response = await axios.post("http://localhost:5000/api/repair-requests", {
        ...formData,
        costDetails,
        paymentMethod: "installment",
      });
      alert("پرداخت اقساطی با موفقیت ثبت شد!");
    } catch (error) {
      console.error("Error during installment payment:", error);
      alert("خطایی در ثبت پرداخت اقساطی رخ داده است.");
    }
  };

return (
  <Container>  
      <div className="flex px-0 items-center my-5 flex-col md:flex-row">
        {/* سمت چپ: تصویر */}
        <div className="hidden md:block md:w-1/2">
            <img
                src={repairman}
                alt="تصویر تعمیرات"
                className="w-full h-full object-cover"
            />
        </div>

        {/* سمت راست: فرم */}
        <div className="md:w-1/2">
            <form
                onSubmit={(e) => e.preventDefault()}
                className="max-w-lg mx-auto bg-white shadow-lg rounded-lg p-6 space-y-6"
            >
                <h1 className="text-2xl font-bold">فرم درخواست تعمیرات کولر</h1>

                {/* نام و نام خانوادگی */}
                <div>
                    <input
                        type="text"
                        placeholder="نام و نام خانوادگی"
                        className="border border-gray-300 rounded-md p-2 w-full focus:shadow-lg"
                        value={formData.fullName}
                        onChange={(e) =>
                            setFormData((prev) => ({ ...prev, fullName: e.target.value }))
                        }
                    />
                </div>

                {/* شماره موبایل */}
                <div>
                    <input
                        type="text"
                        placeholder="شماره موبایل"
                        className="border border-gray-300 rounded-md p-2 w-full focus:shadow-lg"
                        value={formData.phoneNumber}
                        onChange={(e) =>
                            setFormData((prev) => ({ ...prev, phoneNumber: e.target.value }))
                        }
                    />
                    {!formData.isPhoneVerified && (
                        <button
                            type="button"
                            onClick={sendVerificationCode}
                            className="mt-2 text-blue-500 hover:underline"
                        >
                            ارسال کد تأیید
                        </button>
                    )}
                </div>

                {/* کد تأیید */}
                {!formData.isPhoneVerified && sentCode && (
                    <div>
                        <input
                            type="text"
                            placeholder="کد تأیید"
                            className="border border-gray-300 rounded-md p-2 w-full"
                            value={formData.verificationCode}
                            onChange={(e) =>
                                setFormData((prev) => ({
                                    ...prev,
                                    verificationCode: e.target.value,
                                }))
                            }
                        />
                        <button
                            type="button"
                            onClick={verifyPhoneNumber}
                            className="mt-2 text-green-500 hover:underline"
                        >
                            تأیید شماره
                        </button>
                    </div>
                )}

                {/* انتخاب دستگاه */}
                <div>
                    <Select
                        options={deviceOptions}
                        placeholder="انتخاب دستگاه"
                        onChange={(selected) =>
                            setFormData((prev) => ({ ...prev, device: selected }))
                        }
                    />
                </div>

                {/* آدرس */}
                <div>
                    <textarea
                        placeholder="آدرس خود را وارد کنید"
                        className="border border-gray-300 rounded-md p-2 w-full"
                        value={formData.address}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, address: e.target.value }))
                        }
                    />
                </div>

                {/* نقشه */}
                <div>
                    <h2 className="font-semibold mb-2">انتخاب لوکیشن روی نقشه:</h2>
                    <MapContainer
                        center={[formData.location.lat, formData.location.lng]}
                        zoom={13}
                        className="h-64 rounded-md"
                    >
                        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                        <LocationMarker />
                    </MapContainer>
                </div>

                {/* دکمه محاسبه هزینه */}
                <button
                    type="button"
                    onClick={calculateCost}
                    className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 w-full"
                >
                    محاسبه هزینه
                </button>

                {/* نمایش هزینه */}
                {costDetails && (
                    <div className="border border-gray-300 p-4 rounded-md">
                        <p>هزینه دستگاه: {costDetails.baseCost} تومان</p>
                        <p>هزینه ایاب و ذهاب: {costDetails.distanceCost.toFixed(2)} تومان</p>
                        <p>مالیات: {costDetails.tax.toFixed(2)} تومان</p>
                        <p className="font-bold">هزینه کل: {costDetails.total.toFixed(2)} تومان</p>
                    </div>
                )}

                {/* دکمه‌های پرداخت */}
                {costDetails && (
                    <div className="flex justify-between">
                        <button
                            type="button"
                            onClick={handleInstallmentPayment}
                            className="bg-primary text-white py-2 px-4 rounded-md hover:bg-primary-light"
                        >
                            پرداخت اقساطی
                        </button>
                        <button
                            type="button"
                            onClick={handleCashPayment}
                            className="bg-red-500 text-white py-2 px-4 rounded-md hover:bg-red-600"
                        >
                            پرداخت نقدی
                        </button>
                    </div>
                )}
            </form>
        </div>
    </div>
 </Container>
);
};

export default RepairForm;
