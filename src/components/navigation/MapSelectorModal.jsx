
//   import React from "react";
// import { MapContainer, TileLayer, Marker, Polyline } from "react-leaflet";
// import L from "leaflet";
// import { FiX } from "react-icons/fi";

// // آیکون ساده‌شده با ایموجی
// const createIcon = (emoji) =>
//   L.divIcon({
//     className: "",
//     html: `<div style="font-size: 20px">${emoji}</div>`,
//     iconSize: [24, 24],
//     iconAnchor: [12, 24],
//   });

// const MapSelectorModal = ({ origin, destination, onClose }) => {
//   console.log("🗺️ origin:", origin);
// console.log("🗺️ destination:", destination);

//   if (!origin || !destination) return null;

//   const openGoogleMaps = () => {
//     const s = `${origin.lat},${origin.lng}`;
//     const d = `${destination.lat},${destination.lng}`;
//     window.open(`https://www.google.com/maps/dir/?api=1&origin=${s}&destination=${d}`, "_blank");
//   };

//   const openWaze = () => {
//     const { lat, lng } = destination;
//     window.open(`https://waze.com/ul?ll=${lat},${lng}&navigate=yes`, "_blank");
//   };

//   return (
//     <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
//       <div className="bg-white p-5 rounded-2xl w-full max-w-lg shadow-xl space-y-4">
//         {/* Header */}
//         <div className="flex justify-between items-center">
//           <h2 className="text-lg font-bold text-gray-800">مشاهده مسیر</h2>
//           <button onClick={onClose}>
//             <FiX size={20} />
//           </button>
//         </div>

//         {/* نقشه */}
//         <div className="h-64 rounded-xl overflow-hidden">
//           <MapContainer
//             center={[origin.lat, origin.lng]}
//             zoom={13}
//             scrollWheelZoom={false}
//             style={{ height: "100%", width: "100%" }}
//           >
//             <TileLayer
//               attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>'
//               url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//             />

//             <Marker position={[origin.lat, origin.lng]} icon={createIcon("📍")} />
//             <Marker position={[destination.lat, destination.lng]} icon={createIcon("🏁")} />
//             <Polyline
//               positions={[
//                 [origin.lat, origin.lng],
//                 [destination.lat, destination.lng],
//               ]}
//               pathOptions={{ color: "#3b82f6", weight: 4 }}
//             />
//           </MapContainer>
//         </div>

//         {/* دکمه‌ها */}
//         <div className="grid grid-cols-2 gap-3 pt-2">
//           <button
//             onClick={openGoogleMaps}
//             className="bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
//           >
//             Google Maps
//           </button>
//           <button
//             onClick={openWaze}
//             className="bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition"
//           >
//             Waze
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default MapSelectorModal;
import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  FaTimes,
  FaLocationArrow,
  FaMobileAlt,
  FaMapMarkerAlt,
  FaExternalLinkAlt,
} from 'react-icons/fa';

// تنظیم آیکن‌های Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// آیکون مقصد
const destinationIcon = new L.Icon({
  iconUrl:
    'data:image/svg+xml;base64,' +
    btoa(`
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
      <circle cx="16" cy="16" r="12" fill="#ef4444" stroke="#fff" stroke-width="3"/>
      <polygon points="16,8 12,20 16,18 20,20" fill="#fff"/>
    </svg>
  `),
  iconSize: [32, 32],
  iconAnchor: [16, 16],
});

const MapSelectorModal = ({ destination, onClose }) => {
  const [statusMessage, setStatusMessage] = useState('');

  const isAndroid = /Android/i.test(navigator.userAgent);
  const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
  const isMobile = isAndroid || isIOS;

  const openGoogleMaps = () => {
    const { lat, lng } = destination;
    if (isMobile) {
      const appUrl = isAndroid
        ? `google.navigation:q=${lat},${lng}&mode=d`
        : `comgooglemaps://?daddr=${lat},${lng}&directionsmode=driving`;
      window.location.href = appUrl;
      setStatusMessage('در حال باز کردن گوگل مپ...');
      setTimeout(() => {
        window.open(
          `https://www.google.com/maps/dir//${lat},${lng}`,
          '_blank'
        );
      }, 1500);
    } else {
      window.open(
        `https://www.google.com/maps/dir//${lat},${lng}`,
        '_blank'
      );
      setStatusMessage('گوگل مپ در مرورگر باز شد');
    }
  };

  const openNeshan = () => {
    const { lat, lng } = destination;
    if (isMobile) {
      window.location.href = `neshan://search?q=${lat},${lng}`;
      setStatusMessage('در حال باز کردن نشان...');
      setTimeout(() => {
        window.open(
          `https://neshan.org/maps/@${lat},${lng},15z`,
          '_blank'
        );
      }, 1500);
    } else {
      window.open(
        `https://neshan.org/maps/@${lat},${lng},15z`,
        '_blank'
      );
      setStatusMessage('نشان در مرورگر باز شد');
    }
  };

  const openWaze = () => {
    const { lat, lng } = destination;
    if (isMobile) {
      window.location.href = `waze://?ll=${lat},${lng}&navigate=yes`;
      setStatusMessage('در حال باز کردن ویز...');
      setTimeout(() => {
        window.open(
          `https://waze.com/ul?ll=${lat},${lng}&navigate=yes`,
          '_blank'
        );
      }, 1500);
    } else {
      window.open(
        `https://waze.com/ul?ll=${lat},${lng}&navigate=yes`,
        '_blank'
      );
      setStatusMessage('ویز در مرورگر باز شد');
    }
  };

  const openBalad = () => {
    const { lat, lng } = destination;
    if (isMobile) {
      window.location.href = `balad://search?q=${lat},${lng}`;
      setStatusMessage('در حال باز کردن بلد...');
      setTimeout(() => {
        const storeUrl = isAndroid
          ? 'https://play.google.com/store/apps/details?id=ir.map.balad'
          : 'https://apps.apple.com/ir/app/balad/id1039484099';
        window.open(storeUrl, '_blank');
      }, 1500);
    } else {
      setStatusMessage('بلد فقط برای موبایل در دسترس است');
    }
  };

  const openAppleMaps = () => {
    if (isIOS) {
      const { lat, lng } = destination;
      window.location.href = `maps://?daddr=${lat},${lng}`;
      setStatusMessage('در حال باز کردن اپل مپ...');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
              <FaLocationArrow className="text-white" size={20} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800">مسیریابی</h2>
              <p className="text-sm text-gray-600">انتخاب اپلیکیشن مسیریابی</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-600 flex items-center gap-1">
              <FaMobileAlt size={16} />
              {isAndroid && 'Android'}
              {isIOS && 'iOS'}
              {!isMobile && 'Desktop'}
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-500"
            >
              <FaTimes size={20} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Destination Info */}
          <div className="p-4 bg-red-50 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                <FaMapMarkerAlt className="text-white" size={16} />
              </div>
              <div>
                <p className="font-medium text-red-800">مقصد</p>
                <p className="text-sm text-red-600">
                  {destination.lat.toFixed(6)}, {destination.lng.toFixed(6)}
                </p>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="relative">
            <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 shadow-lg">
              <div className="flex items-center gap-2 text-sm">
                <div className="w-3 h-3 bg-red-500 rounded-full" />
                <span className="text-gray-700">مقصد</span>
              </div>
            </div>

            <MapContainer
              center={[destination.lat, destination.lng]}
              zoom={15}
              style={{ height: '300px', borderRadius: '12px' }}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
              />
              <Marker
                position={[destination.lat, destination.lng]}
                icon={destinationIcon}
              />
            </MapContainer>
          </div>

          {/* Navigation Buttons */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              <FaExternalLinkAlt size={20} />
              انتخاب مسیر
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              <button
                onClick={openGoogleMaps}
                className="flex items-center justify-center gap-2 p-4 bg-blue-100 text-blue-700 rounded-xl hover:bg-blue-200 transition-colors"
              >
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">G</span>
                </div>
                گوگل مپ
              </button>

              <button
                onClick={openNeshan}
                className="flex items-center justify-center gap-2 p-4 bg-purple-100 text-purple-700 rounded-xl hover:bg-purple-200 transition-colors"
              >
                <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">N</span>
                </div>
                نشان
              </button>

              <button
                onClick={openWaze}
                className="flex items-center justify-center gap-2 p-4 bg-green-100 text-green-700 rounded-xl hover:bg-green-200 transition-colors"
              >
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">W</span>
                </div>
                ویز
              </button>

              <button
                onClick={openBalad}
                className="flex items-center justify-center gap-2 p-4 bg-yellow-100 text-yellow-700 rounded-xl hover:bg-yellow-200 transition-colors"
              >
                <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">B</span>
                </div>
                بلد
              </button>

              {isIOS && (
                <button
                  onClick={openAppleMaps}
                  className="flex items-center justify-center gap-2 p-4 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors"
                >
                  <div className="w-6 h-6 bg-gray-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">A</span>
                  </div>
                  اپل مپ
                </button>
              )}
            </div>
          </div>

          {/* Status Message */}
          {statusMessage && (
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-700">{statusMessage}</p>
            </div>
          )}

          {/* Tips */}
          <div className="p-4 bg-gray-50 rounded-xl">
            <h4 className="font-medium text-gray-800 mb-2">نکات مهم:</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• موقعیت فعلی شما توسط اپلیکیشن مسیریابی تشخیص داده می‌شود</li>
              <li>• در صورت عدم نصب اپ، به نسخه وب هدایت می‌شوید</li>
              <li>• برای بهترین تجربه، اپلیکیشن‌ها را از فروشگاه رسمی نصب کنید</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};



 export default MapSelectorModal;
      
                  
                 

                 