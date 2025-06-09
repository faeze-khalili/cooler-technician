import React, { useState, useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline,
  useMap,
} from "react-leaflet";
import { FiX, FiMap, FiAlertCircle } from "react-icons/fi";
import { FaMapMarkedAlt } from "react-icons/fa";
import L from "leaflet";

const MapSelectorModal = ({ destination, onClose }) => {
  const [currentPos, setCurrentPos] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) =>
        setCurrentPos({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => setError("⛔ مکان‌یابی انجام نشد. لطفاً دسترسی مکان را بررسی کنید.")
    );
  }, []);

  const { lat: destLat, lng: destLng } = destination || {};
  const { lat: currLat, lng: currLng } = currentPos || {};

  const urlGoogle = `https://www.google.com/maps/dir/?api=1&origin=${currLat},${currLng}&destination=${destLat},${destLng}`;
  const urlNeshanLink = `https://nshn.ir/maps?origin=${currLat},${currLng}&destination=${destLat},${destLng}&type=drive`;

  const center = currentPos || destination;

  const markerIcon = new L.Icon({
    iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [0, -41],
  });

  const MapAutoZoom = () => {
    const map = useMap();
    if (currentPos && destination) {
      const bounds = L.latLngBounds([currentPos, destination]);
      map.fitBounds(bounds, { padding: [40, 40] });
    }
    return null;
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center">
      <div className="relative bg-white p-4 rounded-xl shadow-2xl w-[90%] max-w-md space-y-4">
        {/* ضربدر بالا */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-red-500 transition"
        >
          <FiX size={22} />
        </button>

        <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
          <FaMapMarkedAlt /> نمایش مسیر روی نقشه
        </h2>

        {error ? (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm p-3 rounded flex items-center gap-2">
            <FiAlertCircle /> {error}
          </div>
        ) : currentPos ? (
          <div className="h-64 w-full rounded-lg overflow-hidden border">
            <MapContainer
              center={center}
              zoom={15}
              scrollWheelZoom={false}
              className="w-full h-full z-10"
            >
              <TileLayer
                attribution='&copy; <a href="https://openstreetmap.org">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker position={currentPos} icon={markerIcon} />
              <Marker position={destination} icon={markerIcon} />
              <Polyline positions={[currentPos, destination]} color="blue" />
              <MapAutoZoom />
            </MapContainer>
          </div>
        ) : (
          <p className="text-gray-500 text-sm text-center">
           در حال دریافت موقعیت فعلی...
          </p>
        )}

        <div className="flex flex-col gap-3 mt-3">
          <button
            onClick={() => window.open(urlGoogle, "_blank")}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-gradient-to-r from-primary-blue to-blue-800 text-white font-semibold hover:brightness-110 transition"
          >
            <FiMap size={18} /> مسیر در گوگل‌مپ
          </button>

          <button
            onClick={() => window.open(urlNeshanLink, "_blank")}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-gradient-to-r from-secondary to-green-800 text-white font-semibold hover:brightness-110 transition"
          >
            <FaMapMarkedAlt size={18} /> مسیر در نشان
          </button>
        </div>

        <p className="text-xs text-gray-400 text-center">
          فقط برای نمایش مسیر است، اطلاعات مکان ذخیره نمی‌شود.
        </p>
      </div>
    </div>
  );
};

export default MapSelectorModal;
