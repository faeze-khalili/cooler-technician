import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaCheckCircle,
  FaMapMarkerAlt,
  FaPhone,
  FaMoneyBillWave,
  FaSnowflake,
  FaListAlt,
  FaChevronDown,
  FaChevronUp,
  FaRoute,
  FaFilter,
  FaSearch,
} from "react-icons/fa";
import Api from "../../services/Api";

const Orders = () => {
  const navigate = useNavigate();
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [userLocation, setUserLocation] = useState(null);
  const [sortByDistance, setSortByDistance] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [locationError, setLocationError] = useState(null); // state برای خطای موقعیت مکانی

  // داده‌های فیک برای نمایش (mock data)
  const Orders = [
    {
      id: 1,
      fullName: "علی رضایی",
      phoneNumber: "09123456789",
      address: "تهران، میدان آزادی، خیابان ولیعصر",
      location: { lat: 35.6892, lng: 51.389 },
      paymentStatus: "paid",
      device: { label: "Android" },
      coolerType: "مدل A",
      coolerCount: 2,
      price: 500000,
    },
    {
      id: 2,
      fullName: "مینا محمدی",
      phoneNumber: "09121112233",
      address: "اصفهان، میدان نقش جهان، خیابان امام",
      location: { lat: 32.6546, lng: 51.6680 },
      paymentStatus: "unpaid",
      device: { label: "iOS" },
      coolerType: "مدل B",
      coolerCount: 1,
      price: 300000,
    },
    {
      id: 3,
      fullName: "حسین احمدی",
      phoneNumber: "09331234567",
      address: "شیراز، بلوار زند، خیابان زند",
      location: { lat: 29.5918, lng: 52.5836 },
      paymentStatus: "paid",
      device: { label: "Web" },
      coolerType: "مدل A",
      coolerCount: 3,
      price: 750000,
    },
  ];

  const displayOrders = Orders; // فقط داده‌های فیک برای نمایش

  // 📌 بررسی اندازه صفحه برای تشخیص موبایل یا دسکتاپ
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // 📌 دریافت موقعیت مکانی کاربر
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      (error) => {
        setLocationError(
          "⚠️ خطا در دریافت موقعیت مکانی. لطفاً دسترسی به موقعیت مکانی خود را بررسی کنید."
        );
        console.warn("⚠️ خطا در دریافت موقعیت مکانی:", error.message);
      }
    );
  }, []);

  // 📌 محاسبه فاصله بین دو نقطه جغرافیایی
  const calculateDistance = (lat1, lng1, lat2, lng2) => {
    if (!lat1 || !lng1 || !lat2 || !lng2) return null;
    const toRadians = (degree) => (degree * Math.PI) / 180;
    const R = 6371; // شعاع زمین به کیلومتر
    const dLat = toRadians(lat2 - lat1);
    const dLng = toRadians(lng2 - lng1);

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRadians(lat1)) *
        Math.cos(toRadians(lat2)) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // فاصله به کیلومتر
  };

  // 📌 پردازش و مرتب‌سازی سفارشات
  const processedOrders = displayOrders
    .map((order) => ({
      ...order,
      distance: userLocation
        ? calculateDistance(
            userLocation.lat,
            userLocation.lng,
            order.location?.lat,
            order.location?.lng
          )
        : null,
    }))
    .sort((a, b) =>
      sortByDistance
        ? (a.distance ?? Infinity) - (b.distance ?? Infinity)
        : 0
    )
    .filter(
      (order) =>
        order.fullName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.phoneNumber?.includes(searchQuery) ||
        order.address?.toLowerCase().includes(searchQuery.toLowerCase())
    );

  // نمایش ارور موقعیت مکانی
  const renderLocationError = locationError ? (
    <p className="text-red-500 text-center">{locationError}</p>
  ) : null;

  if (displayOrders.length === 0)
    return (
      <p className="text-gray-500 text-center">هیچ سفارشی وجود ندارد.</p>
    );

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-center text-blue-900 mb-6">
        لیست سفارشات
      </h1>

      {/* نمایش خطای موقعیت مکانی */}
      {renderLocationError}

      {/* 📌 نوار جستجو و مرتب‌سازی */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <button
          onClick={() => setSortByDistance(!sortByDistance)}
          className="flex items-center bg-blue-600 text-white px-5 py-2 rounded-lg shadow-md hover:bg-blue-700 transition duration-300"
        >
          <FaFilter className="mr-2" />
          {sortByDistance ? "🔄 نمایش عادی" : "مرتب‌سازی بر اساس مسافت"}
        </button>

        <div className="relative w-full sm:w-auto">
          <input
            type="text"
            placeholder="جستجو بر اساس نام، شماره یا آدرس..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full sm:w-72 px-4 py-2 rounded-lg shadow-md border"
          />
          <FaSearch className="absolute right-4 top-3 text-gray-400" />
        </div>
      </div>

      {/* نمایش لیست سفارشات */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {processedOrders.map((order) => (
          <div
            key={order.id}
            className="bg-white p-4 rounded-lg shadow-md border hover:bg-blue-50 transition duration-300"
          >
            <h3 className="font-semibold text-lg">{order.fullName}</h3>
            <p className="text-sm text-gray-600">
              <FaPhone className="inline-block mr-2" />
              {order.phoneNumber}
            </p>
            <p className="text-sm text-gray-600">
              <FaMapMarkerAlt className="inline-block mr-2" />
              {order.address}
            </p>

            <div className="mt-4 flex items-center justify-between">
              <button
                className="bg-green-500 text-white px-4 py-2 rounded-md"
                onClick={() => {}}
              >
                تکمیل سفارش
              </button>

              <button
                onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                className="text-gray-600"
              >
                {expandedOrder === order.id ? <FaChevronUp /> : <FaChevronDown />}
              </button>
            </div>

            {expandedOrder === order.id && (
              <div className="mt-4">
                <p className="text-gray-700">
                  <FaMoneyBillWave className="inline-block mr-2" />
                  {order.paymentStatus === "paid" ? "پرداخت شده" : "پرداخت نشده"}
                </p>
                <p className="text-gray-700">
                  <FaSnowflake className="inline-block mr-2" />
                  {order.coolerCount} عدد {order.coolerType} کولر
                </p>
                <p className="text-gray-700">
                  <FaListAlt className="inline-block mr-2" />
                  دستگاه: {order.device.label}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
