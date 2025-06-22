import React, { useState, useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline,
  useMap,
  Popup,
} from "react-leaflet";
import { FiX, FiMap, FiAlertCircle } from "react-icons/fi";
import { FaMapMarkerAlt } from "react-icons/fa";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Custom Icons
const originIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  iconSize: [36, 36],
  iconAnchor: [18, 36],
  popupAnchor: [0, -30],
});

const destinationIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/854/854878.png",
  iconSize: [36, 36],
  iconAnchor: [18, 36],
  popupAnchor: [0, -30],
});

const MapAutoZoom = ({ currentPos, destination }) => {
  const map = useMap();
  useEffect(() => {
    if (currentPos && destination) {
      setTimeout(() => {
        map.invalidateSize();
        const bounds = L.latLngBounds([currentPos, destination]);
        map.fitBounds(bounds, { padding: [50, 50] });
      }, 300);
    }
  }, [map, currentPos, destination]);
  return null;
};

const MapSelectorModal = ({ destination, onClose }) => {
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  const [currentPos, setCurrentPos] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCurrentPos({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      () => setError("⛔ دسترسی به مکان فعلی ممکن نیست.")
    );
  }, []);

  const buildGoogleMapLink = () => {
    if (!currentPos) return "#";
    const { lat, lng } = currentPos;
    const dLat = destination.lat;
    const dLng = destination.lng;

    return isMobile
      ? `intent://maps.google.com/maps?daddr=${dLat},${dLng}#Intent;scheme=https;package=com.google.android.apps.maps;end;`
      : `https://www.google.com/maps/dir/?api=1&origin=${lat},${lng}&destination=${dLat},${dLng}`;
  };

  const buildNeshanLink = () => {
    if (!currentPos) return "#";
    const { lat, lng } = currentPos;
    const dLat = destination.lat;
    const dLng = destination.lng;

    return isMobile
      ? `nshn://route?origin=${lat},${lng}&destination=${dLat},${dLng}&type=drive`
      : `https://nshn.ir/maps?origin=${lat},${lng}&destination=${dLat},${dLng}&type=drive`;
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="relative bg-white p-6 rounded-2xl w-full max-w-md shadow-xl space-y-5">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-red-500 transition"
        >
          <FiX size={22} />
        </button>

        <h2 className="text-xl font-bold flex items-center gap-2 text-gray-800">
          <FaMapMarkerAlt className="text-green-600" /> نمایش موقعیت مکانی
        </h2>

        {error ? (
          <div className="text-red-600 text-sm flex items-center gap-2 bg-red-50 border border-red-200 p-3 rounded-md">
            <FiAlertCircle /> {error}
          </div>
        ) : currentPos ? (
          <div className="h-64 w-full rounded-xl overflow-hidden border shadow">
            <MapContainer
              center={currentPos}
              zoom={13}
              scrollWheelZoom
              style={{ height: "100%", width: "100%" }}
            >
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <Marker position={currentPos} icon={originIcon}>
                <Popup>📍 موقعیت من</Popup>
              </Marker>
              <Marker position={destination} icon={destinationIcon}>
                <Popup>🏁 مقصد</Popup>
              </Marker>
              <Polyline
                positions={[currentPos, destination]}
                color="#2563EB"
                weight={4}
              />
              <MapAutoZoom currentPos={currentPos} destination={destination} />
            </MapContainer>
          </div>
        ) : (
          <p className="text-center text-gray-500">
            در حال دریافت مکان فعلی...
          </p>
        )}

        <div className="flex flex-col gap-3 mt-4">
          <a
            href={buildGoogleMapLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow transition-all duration-200"
          >
            <FiMap size={18} /> باز کردن در گوگل‌مپ
          </a>

          <a
            href={buildNeshanLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow transition-all duration-200"
          >
            <FiMap size={18} /> باز کردن در نشان
          </a>
        </div>

        <p className="text-xs text-center text-gray-400 mt-2">
          فقط برای نمایش مسیر است – اطلاعات مکانی ذخیره نمی‌شود.
        </p>
      </div>
    </div>
  );
};

export default MapSelectorModal;
