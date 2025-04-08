

import React, { useEffect, useState } from "react";
import { useOrders } from "../../context/OrdersContext";
import { useDashboard } from "../../context/DashboardContext";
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
  const { orders, loading, error, completeOrder } = useOrders();
  const { addCompletedOrder, sendNotification } = useDashboard();
  const navigate = useNavigate();

  const [expandedOrder, setExpandedOrder] = useState(null);
  const [userLocation, setUserLocation] = useState(null);
  const [sortByDistance, setSortByDistance] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [locationError, setLocationError] = useState(null); // state برای خطای موقعیت مکانی

  // داده‌های فیک برای نمایش (mock data)
  const fakeOrders = [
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

  // اگر در کانتکست سفارش‌ها داده‌ای موجود نباشد، از داده‌های فیک استفاده شود
  const displayOrders =
  process.env.NODE_ENV === "development"
    ? fakeOrders
    : (Array.isArray(orders) && orders.length > 0 ? orders : []);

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

  // 📌 تکمیل سفارش
  const handleCompleteOrder = async (order) => {
    try {
      // کامنت شده: دریافت از سرور
      // await Api.put(`/completeOrder/${order.id}`);
      completeOrder(order.id);
      addCompletedOrder(order);
      sendNotification(
        "✅ سفارش شما تکمیل شد! لطفاً مدارک را ارسال نمایید.",
        "success"
      );
      navigate(`/upload-documents/${order.id}`);
    } catch (err) {
      console.error("❌ خطا در تکمیل سفارش:", err);
      sendNotification(
        "⛔ مشکلی پیش آمد. لطفاً دوباره تلاش کنید.",
        "error"
      );
    }
  };

  // 📌 ارسال لوکیشن مبدا و مقصد به نشان
  const openNavigation = (lat, lng) => {
    if (lat && lng && userLocation?.lat && userLocation?.lng) {
      const neshanUrl = `https://neshan.org/maps/directions?origin=${userLocation.lat},${userLocation.lng}&destination=${lat},${lng}`;
      window.open(neshanUrl, "_blank");
    } else {
      alert("⛔ مختصات این سفارش یا موقعیت کاربر موجود نیست.");
    }
  };

  // شرط loading کامنت شده تا داده‌های فیک نمایش داده شوند
  // if (loading)
  //   return <p className="text-center text-lg">⏳ در حال بارگذاری...</p>;

  {/* کامنت شده: نمایش خطای دریافت اطلاعات */}
  {/*
  if (error)
    return <p className="text-red-500 text-center">{error}</p>;
  */}

  if (displayOrders.length === 0)
    return (
      <p className="text-gray-500 text-center">هیچ سفارشی وجود ندارد.</p>
    );

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-center text-blue-900 mb-6">
        لیست سفارشات
      </h1>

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
            className="w-full p-3 pl-12 border border-gray-300 rounded-lg shadow-md focus:ring-2 focus:ring-blue-500"
          />
          <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" />
        </div>
      </div>

      {/* نمایش سفارش‌ها در قالب کارت‌های زیبا */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {processedOrders.map((order) => (
          <div
            key={order.id}
            className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 transition transform hover:-translate-y-1 hover:shadow-2xl"
          >
            {/* اطلاعات اولیه */}
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-semibold text-gray-800">
                {order.fullName}
              </h3>
              <button
                onClick={() =>
                  setExpandedOrder(expandedOrder === order.id ? null : order.id)
                }
                className="text-gray-600 hover:text-blue-500 transition"
              >
                {expandedOrder === order.id ? (
                  <FaChevronUp size={20} />
                ) : (
                  <FaChevronDown size={20} />
                )}
              </button>
            </div>

            <p className="text-gray-600 mt-2 flex items-center">
              <FaPhone className="ml-2 text-primary-blue" /> {order.phoneNumber}
            </p>

            <p className="text-gray-600 mt-2 flex items-center">
              <FaMapMarkerAlt className="ml-2 text-red-500" />{" "}
              {order.address.split(",")[0]}
            </p>

            <p className="text-gray-600 mt-2">
              {order.distance !== null
                ? `${order.distance.toFixed(2)} km`
                : "فاصله نامشخص"}
            </p>

            {/* اطلاعات بیشتر */}
           
              {expandedOrder === order.id && (
                <div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-gray-50 p-4 rounded-lg mt-4 border border-gray-200"
                >
                  <p className="text-gray-700 flex items-center">
                    <FaListAlt className="ml-2 text-secondary" /> نوع کولر:{" "}
                    {order.coolerType}
                  </p>
                  <p className="text-gray-700 flex items-center mt-2">
                    <FaSnowflake className="ml-2 text-secondary" /> تعداد کولر:{" "}
                    {order.coolerCount}
                  </p>
                  <p className="text-gray-700 flex items-center mt-2">
                    <FaMoneyBillWave className="ml-2 text-secondary" /> مبلغ:{" "}
                    {order.price} تومان
                  </p>
                  <p className="text-gray-700 flex items-center mt-2">
                    <FaMapMarkerAlt className="ml-2 text-secondary" /> آدرس کامل:{" "}
                    {order.address}
                  </p>
                </div>
              )}
         

            {/* دکمه‌ها */}
            <div className="flex justify-between items-center mt-4">
              <button
                onClick={() =>
                  openNavigation(
                    order.location?.lat,
                    order.location?.lng
                  )
                }
                className="flex items-center gap-2 px-4 py-2 bg-primary-blue text-white rounded-lg shadow-md hover:bg-blue-600 transition duration-300"
              >
                <FaRoute />
                مسیریابی
              </button>

              <button
                onClick={() => handleCompleteOrder(order)}
                className="flex items-center gap-2 px-4 py-2 bg-secondary text-white rounded-lg shadow-md hover: hover:border-secondary transition duration-300"
              >
                <FaCheckCircle />
                تکمیل سفارش
              </button>
            </div>
          </div>
        ))}
      </div>
      {/* نمایش خطای موقعیت مکانی در صورت بروز مشکل */}
      {locationError && (
        <p className="text-red-600 text-center mt-6">{locationError}</p>
      )}
    </div>
  );
};

export default Orders;


