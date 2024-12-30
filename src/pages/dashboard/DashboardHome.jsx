import React, { useState, useEffect } from "react";
import axios from "axios";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const Dashboard = () => {
  const [requests, setRequests] = useState([]);
  const [completedRequests, setCompletedRequests] = useState([]);
  const [profile, setProfile] = useState({
    location: { lat: 35.6892, lng: 51.389 }, // پیش‌فرض تهران
    profileImage: null,
  });

  // دریافت درخواست‌ها از سرور
  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/repair-requests");
        setRequests(response.data);
      } catch (error) {
        console.error("Error fetching requests:", error);
      }
    };
    fetchRequests();
  }, []);

  // مرتب‌سازی درخواست‌ها بر اساس فاصله
  const sortedRequests = requests
    .map((req) => ({
      ...req,
      distance: calculateDistance(
        profile.location.lat,
        profile.location.lng,
        req.location.lat,
        req.location.lng
      ),
    }))
    .sort((a, b) => a.distance - b.distance)
    .slice(0, 5); // محدود کردن به 5 درخواست

  // تابع محاسبه فاصله
  const calculateDistance = (lat1, lng1, lat2, lng2) => {
    const R = 6371; // شعاع زمین بر حسب کیلومتر
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLng = ((lng2 - lng1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // فاصله بر حسب کیلومتر
  };

  // انتقال درخواست به لیست تکمیل‌شده‌ها
  const completeRequest = (id) => {
    const request = requests.find((req) => req.id === id);
    setCompletedRequests([...completedRequests, request]);
    setRequests(requests.filter((req) => req.id !== id));
  };

  // تغییر مکان تعمیرکار
  const handleMapClick = (e) => {
    setProfile((prev) => ({ ...prev, location: e.latlng }));
  };

  const LocationMarker = () => {
    useMapEvents({
      click: handleMapClick,
    });
    return profile.location ? <Marker position={profile.location}></Marker> : null;
  };

  // آپلود تصویر پروفایل
  const uploadProfileImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfile((prev) => ({ ...prev, profileImage: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">داشبورد تعمیرکاران</h1>

      {/* پروفایل و تنظیمات */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-4">تنظیمات کاربری</h2>
        <div className="flex items-center gap-4">
          <div>
            {profile.profileImage ? (
              <img
                src={profile.profileImage}
                alt="Profile"
                className="w-20 h-20 rounded-full object-cover"
              />
            ) : (
              <div className="w-20 h-20 rounded-full bg-gray-300 flex items-center justify-center">
                پروفایل
              </div>
            )}
          </div>
          <input
            type="file"
            accept="image/*"
            onChange={uploadProfileImage}
            className="text-sm"
          />
        </div>

        <div className="mt-4">
          <h3 className="font-semibold mb-2">تعیین مکان شما:</h3>
          <MapContainer
            center={[profile.location.lat, profile.location.lng]}
            zoom={13}
            className="h-64 rounded-md"
          >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <LocationMarker />
          </MapContainer>
        </div>
      </div>

      {/* درخواست‌های فعال */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-4">درخواست‌های فعال</h2>
        <ul className="space-y-4">
          {sortedRequests.map((req) => (
            <li key={req.id} className="p-4 border border-gray-300 rounded-md">
              <p><strong>نام مشتری:</strong> {req.fullName}</p>
              <p><strong>آدرس:</strong> {req.address}</p>
              <p><strong>فاصله:</strong> {req.distance.toFixed(2)} کیلومتر</p>
              <button
                onClick={() => completeRequest(req.id)}
                className="mt-2 bg-green-500 text-white py-1 px-4 rounded-md hover:bg-green-600"
              >
                تکمیل شد
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* درخواست‌های تکمیل‌شده */}
      <div>
        <h2 className="text-xl font-semibold mb-4">درخواست‌های تکمیل‌شده</h2>
        <ul className="space-y-4">
          {completedRequests.map((req, index) => (
            <li key={index} className="p-4 border border-gray-300 rounded-md">
              <p><strong>نام مشتری:</strong> {req.fullName}</p>
              <p><strong>آدرس:</strong> {req.address}</p>
              <label className="block mt-2">
                <span className="text-sm">آپلود عکس:</span>
                <input type="file" accept="image/*" className="mt-1 text-sm" />
              </label>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
