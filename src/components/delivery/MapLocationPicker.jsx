// بقیه import ها بدون تغییر
import React, { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { FiMapPin, FiX, FiCheckCircle } from 'react-icons/fi';
import { BsGeoAlt } from 'react-icons/bs';
import { HiOutlineLocationMarker } from 'react-icons/hi';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';

// رفع مشکل آیکن‌ها در leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const LocationMarker = ({ position, setPosition }) => {
  const map = useMapEvents({
    click(e) {
      setPosition(e.latlng);
      map.flyTo(e.latlng, map.getZoom());
    },
  });
  return position ? <Marker position={position} /> : null;
};

const MapLocationPicker = ({ isOpen, onClose, onLocationSelect }) => {
  const [position, setPosition] = useState(null);
  const [loading, setLoading] = useState(false);
  const mapRef = useRef(null);
  const defaultCenter = [35.6892, 51.389];

  useEffect(() => {
    if (isOpen) {
      setPosition(null);
      if (navigator.geolocation) {
        setLoading(true);
        navigator.geolocation.getCurrentPosition(
          ({ coords }) => {
            const { latitude, longitude } = coords;
            const newPos = { lat: latitude, lng: longitude };
            setPosition(newPos);
            setLoading(false);
          },
          (err) => {
            console.error('Geolocation error:', err);
            setLoading(false);
          },
          { timeout: 10000, enableHighAccuracy: true }
        );
      }
    }
  }, [isOpen]);

  const handleCurrentLocation = () => {
    if (navigator.geolocation) {
      setLoading(true);
      navigator.geolocation.getCurrentPosition(
        ({ coords }) => {
          const newPos = { lat: coords.latitude, lng: coords.longitude };
          setPosition(newPos);
          setLoading(false);
          if (mapRef.current) {
            mapRef.current.flyTo(newPos, 16);
          }
        },
        (err) => {
          console.error('Geolocation error:', err);
          setLoading(false);
          alert('خطا در دریافت موقعیت مکانی. لطفاً روی نقشه کلیک کنید.');
        },
        { timeout: 10000, enableHighAccuracy: true }
      );
    }
  };

  const handleConfirm = () => {
    if (position) {
      onLocationSelect(position);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4 sm:p-6 md:p-8 overflow-auto">
      <div className="w-full max-w-4xl rounded-xl bg-white shadow-xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b px-4 sm:px-6 py-4">
          <h2 className="text-lg sm:text-xl font-bold text-gray-800 flex items-center gap-2">
            <FiMapPin className="text-blue-600 text-xl sm:text-2xl" />
            انتخاب موقعیت مکانی
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-red-500 transition-colors p-1"
          >
            <FiX className="text-xl sm:text-2xl" />
          </button>
        </div>

        {/* Info */}
        <div className="px-4 sm:px-6 pt-2 text-sm text-gray-600">
          برای انتخاب موقعیت، روی نقشه کلیک کنید یا دکمه موقعیت فعلی را بزنید.
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleCurrentLocation}
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition disabled:opacity-50 text-sm"
            >
              {loading ? (
                <>
                  <AiOutlineLoading3Quarters className="animate-spin" />
                  در حال دریافت موقعیت...
                </>
              ) : (
                <>
                  <BsGeoAlt />
                  موقعیت فعلی
                </>
              )}
            </button>

            {position && (
              <div className="flex items-center gap-2 text-sm bg-gray-100 rounded px-3 py-1 font-mono text-gray-700">
                <HiOutlineLocationMarker className="text-red-500 text-lg" />
                {position.lat.toFixed(5)}, {position.lng.toFixed(5)}
              </div>
            )}
          </div>

          {/* Map */}
          <div className="h-[60vh] sm:h-96 border rounded-lg overflow-hidden">
            <MapContainer
              center={position || defaultCenter}
              zoom={13}
              style={{ height: '100%', width: '100%' }}
              ref={mapRef}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <LocationMarker position={position} setPosition={setPosition} />
            </MapContainer>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 border-t px-4 sm:px-6 py-4">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50 transition text-sm"
          >
            انصراف
          </button>
          <button
            onClick={handleConfirm}
            disabled={!position}
            className="px-4 py-2 rounded-md bg-green-600 text-white hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 text-sm"
          >
            <FiCheckCircle />
            تأیید موقعیت
          </button>
        </div>
      </div>
    </div>
  );
};

export default MapLocationPicker;
