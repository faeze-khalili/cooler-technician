// import React, { useState, useEffect } from "react";
// import {
//   MapContainer,
//   TileLayer,
//   Marker,
//   Polyline,
//   useMap,
//   Popup,
// } from "react-leaflet";
// import { FiX, FiMapPin, FiAlertCircle, FiMap } from "react-icons/fi";
// import { FaMapMarkedAlt } from "react-icons/fa";
// import L from "leaflet";
// import "leaflet/dist/leaflet.css";

// const MapSelectorModal = ({ destination, onClose, onNeshanClick }) => {
//   const [currentPos, setCurrentPos] = useState(null);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     navigator.geolocation.getCurrentPosition(
//       (pos) =>
//         setCurrentPos({
//           lat: pos.coords.latitude,
//           lng: pos.coords.longitude,
//         }),
//       () => setError("⛔ دسترسی به مکان مقدور نیست.")
//     );
//   }, []);

//   const markerIcon = new L.Icon({
//     iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
//     iconSize: [25, 41],
//     iconAnchor: [12, 41],
//     popupAnchor: [0, -41],
//   });

//   const MapAutoZoom = ({ currentPos, destination }) => {
//     const map = useMap();

//     useEffect(() => {
//       if (currentPos && destination) {
//         setTimeout(() => {
//           map.invalidateSize();
//           const bounds = L.latLngBounds([currentPos, destination]);
//           map.fitBounds(bounds, { padding: [40, 40] });
//         }, 300);
//       }
//     }, [map, currentPos, destination]);

//     return null;
//   };

//   const googleLink = `https://www.google.com/maps/dir/?api=1&origin=${currentPos?.lat},${currentPos?.lng}&destination=${destination.lat},${destination.lng}`;
//   const neshanLink = `https://api.neshan.org/v2/direction?origin=${currentPos?.lat},${currentPos?.lng}&destination=${destination.lat},${destination.lng}`

//   return (
//     <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
//       <div className="relative bg-white p-6 rounded-2xl w-full max-w-md shadow-xl space-y-5">
//         {/* ❌ دکمه بستن */}
//         <button
//           onClick={onClose}
//           className="absolute top-4 right-4 text-gray-500 hover:text-red-500 transition"
//         >
//           <FiX size={22} />
//         </button>

//         {/* عنوان */}
//         <h2 className="text-xl font-bold flex items-center gap-2 text-gray-800">
//           <FaMapMarkedAlt className="text-green-600" /> مسیر‌یابی روی نقشه
//         </h2>

//         {/* نقشه یا خطا */}
//         {error ? (
//           <div className="text-red-600 text-sm flex items-center gap-2 bg-red-50 border border-red-200 p-3 rounded-md">
//             <FiAlertCircle /> {error}
//           </div>
//         ) : currentPos ? (
//           <div className="h-64 w-full rounded-xl overflow-hidden border shadow">
//             <MapContainer
//               center={currentPos}
//               zoom={13}
//               scrollWheelZoom={true}
//               className="w-full h-full"
//             >
//               <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
//               <Marker position={currentPos} icon={markerIcon}>
//                 <Popup>مکان من</Popup>
//               </Marker>
//               <Marker position={destination} icon={markerIcon}>
//                 <Popup>مقصد</Popup>
//               </Marker>
//               <Polyline positions={[currentPos, destination]} color="blue" />
//               <MapAutoZoom currentPos={currentPos} destination={destination} />
//             </MapContainer>
//           </div>
//         ) : (
//           <p className="text-center text-gray-500">در حال دریافت مکان فعلی...</p>
//         )}

//         {/* دکمه‌ها */}
//         <div className="flex flex-col gap-3 mt-4">
//           <a
//             href={googleLink}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-gradient-to-r from-blue-500 to-blue-700 text-white font-semibold shadow hover:brightness-110 transition-all duration-200"
//           >
//             <FiMap size={18} /> مشاهده در گوگل‌مپ
//           </a>
//              <a
//             href={neshanLink}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-gradient-to-r from-blue-500 to-blue-700 text-white font-semibold shadow hover:brightness-110 transition-all duration-200"
//           >
//             <FiMap size={18} /> مشاهده نشان
//           </a>

//           {/* <button
//             onClick={onNeshanClick}
//             className="flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-gradient-to-r from-emerald-500 to-green-700 text-white font-semibold shadow hover:brightness-110 transition-all duration-200"
//           >
//             <FaMapMarkedAlt size={18} /> مشاهده در نقشه نشان
//           </button> */}

//         </div>

//         {/* پاورقی */}
//         <p className="text-xs text-gray-400 text-center mt-2">
//           فقط برای نمایش مسیر است – اطلاعات مکانی ذخیره نمی‌شود.
//         </p>
//       </div>
//     </div>
//   );
// };

// export default MapSelectorModal;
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

  const googleLink = currentPos
    ? `https://www.google.com/maps/dir/?api=1&origin=${currentPos.lat},${currentPos.lng}&destination=${destination.lat},${destination.lng}`
    : "#";

 const neshanLink = currentPos
  ? `https://nshn.ir/maps?origin=${currentPos.lat},${currentPos.lng}&destination=${destination.lat},${destination.lng}&type=drive`
  : "#";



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
              <Polyline positions={[currentPos, destination]} color="#2563EB" weight={4} />
              <MapAutoZoom currentPos={currentPos} destination={destination} />
            </MapContainer>
          </div>
        ) : (
          <p className="text-center text-gray-500">در حال دریافت مکان فعلی...</p>
        )}

        <div className="flex flex-col gap-3 mt-4">
          <a
            href={googleLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow transition-all duration-200"
          >
            <FiMap size={18} /> باز کردن در گوگل‌مپ
          </a>
          <a
            href={neshanLink}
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
