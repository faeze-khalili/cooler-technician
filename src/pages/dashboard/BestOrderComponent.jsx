import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchBestMatches, acceptJob } from "../../redux/slices/ordersSlice";
import { toast } from "react-toastify";
import {
  FaUserAlt,
  FaWrench,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaRoute,
  FaMapMarkedAlt,
} from "react-icons/fa";
import { notifyError, notifyWarn, notifySuccess } from "../../utils/toastHelper";


const BestOrderComponent = () => {
  const dispatch = useDispatch();
  const { orders, loading } = useSelector((state) => state.orders);
  const [coords, setCoords] = useState(null);
  const [locationTried, setLocationTried] = useState(false);
  const [navTarget, setNavTarget] = useState(null); // برای نشان دادن پاپ‌آپ مسیر‌یابی
  const token = localStorage.getItem("accessToken");

  const checkPermissionAndFetchLocation = async () => {
    if (!navigator.permissions || !navigator.geolocation) {
      notifyError("مرورگر از موقعیت مکانی یا مجوزها پشتیبانی نمی‌کند");
      fallbackToIP();
      return;
    }

    try {
      const permission = await navigator.permissions.query({ name: "geolocation" });
      if (permission.state === "denied") {
        notifyWarn("دسترسی به GPS رد شده است", "gps-denied");
        fallbackToIP();
        return;
      }
      fetchLocation();
    } catch {
      fallbackToIP();
    }
  };

  const fetchLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setCoords({ latitude, longitude });
        setLocationTried(true);
      },
      () => {
        notifyWarn("عدم دسترسی به GPS. استفاده از موقعیت بر اساس IP.");
        fallbackToIP();
      },
      {
        enableHighAccuracy: false,
        timeout: 8000,
        maximumAge: 0,
      }
    );
  };

  const fallbackToIP = async () => {
    try {
      const res = await fetch("https://geolocation-db.com/json/");
      const data = await res.json();
      setCoords({ latitude: data.latitude, longitude: data.longitude });
    } catch {
      notifyError("خطا در دریافت موقعیت بر اساس IP");
    } finally {
      setLocationTried(true);
    }
  };

  useEffect(() => {
    checkPermissionAndFetchLocation();
  }, []);

  useEffect(() => {
    if (!coords || !token) return;
    const { latitude, longitude } = coords;
    const isInTehran = latitude >= 35.4 && latitude <= 35.9 && longitude >= 51 && longitude <= 51.6;
    if (!isInTehran) {
        notifyError("موقعیت مکانی خارج از تهران", "outside-tehran");
        return;
    }
    dispatch(fetchBestMatches({ token, latitude, longitude }));
  }, [coords, token]);

  const onAcceptJob = (serviceRequestId) => {
    dispatch(acceptJob({ token, serviceRequestId }));
  };

  const openNavigation = (platform) => {
    if (!coords || !navTarget) return;
    const origin = `${coords.latitude},${coords.longitude}`;
    const destination = `${navTarget.lat},${navTarget.lng}`;

    let url = "";
    if (platform === "google") {
      url = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}`;
    } else if (platform === "neshan") {
      url = `https://web.neshan.org/route?destination=${destination}&origin=${origin}`;
    }

    window.open(url, "_blank");
    setNavTarget(null);
  };

  return (
    <div className="p-4 md:p-8 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-right">📍 سفارشات نزدیک</h2>

      {!locationTried && <p className="text-right text-sm text-gray-600">در حال دریافت موقعیت مکانی...</p>}

      {loading ? (
        <p className="text-right text-sm text-gray-600">در حال بارگذاری سفارش‌ها...</p>
      ) : orders?.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {orders.map((order) => (
            <div
              key={order.Id}
              className="bg-white shadow-md rounded-lg p-4 flex flex-col justify-between border hover:shadow-xl transition-shadow duration-300"
            >
              <div className="space-y-3 text-right">
                <div className="flex items-center justify-end gap-2 text-gray-700">
                  <span>{order.CustomerName}</span>
                  <FaUserAlt className="text-blue-500" />
                </div>
                <div className="flex items-center justify-end gap-2 text-gray-700">
                  <span>{order.ServiceType}</span>
                  <FaWrench className="text-indigo-500" />
                </div>
                <div className="flex items-center justify-end gap-2 text-gray-700">
                  <span>{order.Distance} کیلومتر</span>
                  <FaMapMarkerAlt className="text-red-500" />
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-2">
                <button
                  onClick={() => onAcceptJob(order.Id)}
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg flex items-center justify-center gap-2"
                >
                  <FaCheckCircle />
                  قبول سفارش
                </button>

                <button
                  onClick={() =>
                    setNavTarget({
                      lat: order.CustomerLatitude,
                      lng: order.CustomerLongitude,
                    })
                  }
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg flex items-center justify-center gap-2"
                >
                  <FaRoute />
                  مسیریابی
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        locationTried && <p className="text-right text-sm text-gray-600">سفارشی یافت نشد.</p>
      )}

      {/* 🧭 Modal انتخاب مسیر‌یاب */}
      {navTarget && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 w-80 text-center space-y-4">
            <h3 className="text-lg font-semibold text-gray-800">انتخاب مسیر‌یاب</h3>
            <div className="flex flex-col gap-3">
              <button
                onClick={() => openNavigation("neshan")}
                className="bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-lg flex items-center justify-center gap-2"
              >
                <FaMapMarkedAlt />
                مسیریابی با نشان
              </button>
              <button
                onClick={() => openNavigation("google")}
                className="bg-gray-700 hover:bg-gray-800 text-white py-2 rounded-lg flex items-center justify-center gap-2"
              >
                <FaMapMarkerAlt />
                مسیریابی با گوگل مپ
              </button>
              <button
                onClick={() => setNavTarget(null)}
                className="text-sm text-gray-500 mt-2 hover:underline"
              >
                انصراف
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BestOrderComponent;
