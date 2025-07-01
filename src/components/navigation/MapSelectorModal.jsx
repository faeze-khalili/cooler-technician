// import React, { useState, useEffect } from "react";
// import {
//   MapContainer,
//   TileLayer,
//   Marker,
//   Polyline,
//   useMap,
//   Popup,
// } from "react-leaflet";
// import { FiX, FiMap, FiAlertCircle } from "react-icons/fi";
// import { FaMapMarkerAlt } from "react-icons/fa";
// import L from "leaflet";
// import "leaflet/dist/leaflet.css";

// // Custom Icons
// const originIcon = new L.Icon({
//   iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
//   iconSize: [36, 36],
//   iconAnchor: [18, 36],
//   popupAnchor: [0, -30],
// });

// const destinationIcon = new L.Icon({
//   iconUrl: "https://cdn-icons-png.flaticon.com/512/854/854878.png",
//   iconSize: [36, 36],
//   iconAnchor: [18, 36],
//   popupAnchor: [0, -30],
// });

// const MapAutoZoom = ({ currentPos, destination }) => {
//   const map = useMap();
//   useEffect(() => {
//     if (currentPos && destination) {
//       setTimeout(() => {
//         map.invalidateSize();
//         const bounds = L.latLngBounds([currentPos, destination]);
//         map.fitBounds(bounds, { padding: [50, 50] });
//       }, 300);
//     }
//   }, [map, currentPos, destination]);
//   return null;
// };

// const MapSelectorModal = ({ destination, onClose }) => {
//   const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

//   const [currentPos, setCurrentPos] = useState(null);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     navigator.geolocation.getCurrentPosition(
//       (pos) => {
//         setCurrentPos({
//           lat: pos.coords.latitude,
//           lng: pos.coords.longitude,
//         });
//       },
//       () => setError("⛔ دسترسی به مکان فعلی ممکن نیست.")
//     );
//   }, []);

//   const buildGoogleMapLink = () => {
//     if (!currentPos) return "#";
//     const { lat, lng } = currentPos;
//     const dLat = destination.lat;
//     const dLng = destination.lng;

//     return isMobile
//       ? `intent://maps.google.com/maps?daddr=${dLat},${dLng}#Intent;scheme=https;package=com.google.android.apps.maps;end;`
//       : `https://www.google.com/maps/dir/?api=1&origin=${lat},${lng}&destination=${dLat},${dLng}`;
//   };

//   const buildNeshanLink = () => {
//     if (!currentPos) return "#";
//     const { lat, lng } = currentPos;
//     const dLat = destination.lat;
//     const dLng = destination.lng;

//     return isMobile
//       ? `nshn://route?origin=${lat},${lng}&destination=${dLat},${dLng}&type=drive`
//       : `https://nshn.ir/maps?origin=${lat},${lng}&destination=${dLat},${dLng}&type=drive`;
//   };

//   return (
//     <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
//       <div className="relative bg-white p-6 rounded-2xl w-full max-w-md shadow-xl space-y-5">
//         <button
//           onClick={onClose}
//           className="absolute top-4 right-4 text-gray-500 hover:text-red-500 transition"
//         >
//           <FiX size={22} />
//         </button>

//         <h2 className="text-xl font-bold flex items-center gap-2 text-gray-800">
//           <FaMapMarkerAlt className="text-green-600" /> نمایش موقعیت مکانی
//         </h2>

//         {error ? (
//           <div className="text-red-600 text-sm flex items-center gap-2 bg-red-50 border border-red-200 p-3 rounded-md">
//             <FiAlertCircle /> {error}
//           </div>
//         ) : currentPos ? (
//           <div className="h-64 w-full rounded-xl overflow-hidden border shadow">
//             <MapContainer
//               center={currentPos}
//               zoom={13}
//               scrollWheelZoom
//               style={{ height: "100%", width: "100%" }}
//             >
//               <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
//               <Marker position={currentPos} icon={originIcon}>
//                 <Popup>📍 موقعیت من</Popup>
//               </Marker>
//               <Marker position={destination} icon={destinationIcon}>
//                 <Popup>🏁 مقصد</Popup>
//               </Marker>
//               <Polyline
//                 positions={[currentPos, destination]}
//                 color="#2563EB"
//                 weight={4}
//               />
//               <MapAutoZoom currentPos={currentPos} destination={destination} />
//             </MapContainer>
//           </div>
//         ) : (
//           <p className="text-center text-gray-500">
//             در حال دریافت مکان فعلی...
//           </p>
//         )}

//         <div className="flex flex-col gap-3 mt-4">
//           <a
//             href={buildGoogleMapLink()}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow transition-all duration-200"
//           >
//             <FiMap size={18} /> باز کردن در گوگل‌مپ
//           </a>

//           <a
//             href={buildNeshanLink()}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow transition-all duration-200"
//           >
//             <FiMap size={18} /> باز کردن در نشان
//           </a>
//         </div>

//         <p className="text-xs text-center text-gray-400 mt-2">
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
import { FaMapMarkerAlt, FaRoute } from "react-icons/fa";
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
  const isAndroid = /Android/i.test(navigator.userAgent);
  const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);

  const [currentPos, setCurrentPos] = useState(null);
  const [error, setError] = useState(null);
  const [testResults, setTestResults] = useState("");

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

    if (isAndroid) {
      return `intent://maps.google.com/maps?daddr=${dLat},${dLng}#Intent;scheme=https;package=com.google.android.apps.maps;end;`;
    } else if (isIOS) {
      return `maps://maps.google.com/maps?daddr=${dLat},${dLng}`;
    } else {
      return `https://www.google.com/maps/dir/?api=1&origin=${lat},${lng}&destination=${dLat},${dLng}`;
    }
  };

  // Handler برای کلیک روی نشان
  const handleNeshanClick = async (e) => {
    e.preventDefault();
    
    if (!currentPos) {
      alert("لطفاً منتظر بمانید تا موقعیت شما دریافت شود");
      return;
    }

    const { lat, lng } = currentPos;
    const dLat = destination.lat;
    const dLng = destination.lng;

    if (isMobile) {
      // تست URL schemes مختلف برای نشان
      const neshanSchemes = [
        `neshan://route?origin=${lat},${lng}&destination=${dLat},${dLng}`,
        `neshan://routing?from=${lat},${lng}&to=${dLat},${dLng}`,
        `neshan://maps?slat=${lat}&slng=${lng}&dlat=${dLat}&dlng=${dLng}`,
        `neshan://navigate?origin=${lat},${lng}&destination=${dLat},${dLng}`,
      ];

      let appOpened = false;
      
      for (let i = 0; i < neshanSchemes.length; i++) {
        try {
          window.location.href = neshanSchemes[i];
          setTestResults(`تست نشان ${i + 1}: ${neshanSchemes[i]}`);
          appOpened = true;
          break;
        } catch (error) {
          console.log(`Failed Neshan scheme ${i + 1}: ${neshanSchemes[i]}`);
        }
      }

      // اگر اپ باز نشد، به وب ورژن برو
      setTimeout(() => {
        if (!appOpened || document.hasFocus()) {
          const webUrl = `https://neshan.org/maps/@${dLat},${dLng},15z`;
          window.open(webUrl, '_blank');
          setTestResults(prev => prev + " | وب ورژن باز شد");
        }
      }, 2000);
    } else {
      const webUrl = `https://neshan.org/maps/@${dLat},${dLng},15z`;
      window.open(webUrl, '_blank');
    }
  };

  // Handler برای کلیک روی بلد
  const handleBaladClick = async (e) => {
    e.preventDefault();
    
    if (!currentPos) {
      alert("لطفاً منتظر بمانید تا موقعیت شما دریافت شود");
      return;
    }

    const { lat, lng } = currentPos;
    const dLat = destination.lat;
    const dLng = destination.lng;

    if (isMobile) {
      // تست URL schemes مختلف برای بلد
      const baladSchemes = [
        `balad://route?origin=${lat},${lng}&destination=${dLat},${dLng}`,
        `balad://routing?from=${lat},${lng}&to=${dLat},${dLng}`,
        `balad://navigate?slat=${lat}&slng=${lng}&dlat=${dLat}&dlng=${dLng}`,
        `balad://maps?origin=${lat},${lng}&destination=${dLat},${dLng}`,
        `com.baladmaps://route?origin=${lat},${lng}&destination=${dLat},${dLng}`,
        `baladmaps://routing?from=${lat},${lng}&to=${dLat},${dLng}`,
      ];

      let appOpened = false;
      
      for (let i = 0; i < baladSchemes.length; i++) {
        try {
          window.location.href = baladSchemes[i];
          setTestResults(`تست بلد ${i + 1}: ${baladSchemes[i]}`);
          appOpened = true;
          break;
        } catch (error) {
          console.log(`Failed Balad scheme ${i + 1}: ${baladSchemes[i]}`);
        }
      }

      // اگر اپ باز نشد، سعی کن از طریق intent (Android)
      setTimeout(() => {
        if (!appOpened || document.hasFocus()) {
          if (isAndroid) {
            const intentUrl = `intent://route?origin=${lat},${lng}&destination=${dLat},${dLng}#Intent;scheme=balad;package=com.baladmaps;end;`;
            try {
              window.location.href = intentUrl;
              setTestResults(prev => prev + " | Android Intent تست شد");
            } catch (error) {
              // اگر همه چیز فیل شد، حداقل لوکیشن رو بفرست
              const playStoreUrl = `https://play.google.com/store/apps/details?id=com.baladmaps`;
              window.open(playStoreUrl, '_blank');
              setTestResults(prev => prev + " | Play Store باز شد");
            }
          } else {
            // برای iOS
            const appStoreUrl = `https://apps.apple.com/app/balad/id1039484597`;
            window.open(appStoreUrl, '_blank');
            setTestResults(prev => prev + " | App Store باز شد");
          }
        }
      }, 2000);
    } else {
      // برای دسکتاپ، فعلاً به Play Store هدایت کن
      alert("بلد فقط برای موبایل در دسترس است. لطفاً از موبایل امتحان کنید.");
    }
  };

  // تست کردن وب ورژن نشان
  const handleNeshanWebClick = (version) => {
    if (!currentPos) return;
    
    const { lat, lng } = currentPos;
    const dLat = destination.lat;
    const dLng = destination.lng;

    const urls = {
      v1: `https://neshan.org/maps/@${lat},${lng},15z/route/destination/${dLat},${dLng}`,
      v2: `https://neshan.org/maps/@${dLat},${dLng},15z`,
      v3: `https://neshan.org/maps?origin=${lat},${lng}&destination=${dLat},${dLng}`,
    };

    window.open(urls[version], '_blank');
    setTestResults(`نشان ${version.toUpperCase()}: ${urls[version]}`);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="relative bg-white p-6 rounded-2xl w-full max-w-md shadow-xl space-y-5 max-h-[90vh] overflow-y-auto">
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
          {/* گوگل مپ */}
          <a
            href={buildGoogleMapLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow transition-all duration-200"
          >
            <FiMap size={18} /> باز کردن در گوگل‌مپ
          </a>

          {/* بلد (اصلی) */}
          <button
            onClick={handleBaladClick}
            disabled={!currentPos}
            className={`flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-semibold shadow transition-all duration-200 ${
              currentPos 
                ? 'bg-purple-600 hover:bg-purple-700 text-white cursor-pointer' 
                : 'bg-gray-400 text-gray-200 cursor-not-allowed'
            }`}
          >
            <FaRoute size={18} /> باز کردن در بلد
          </button>

          {/* نشان (اصلی) */}
          <button
            onClick={handleNeshanClick}
            disabled={!currentPos}
            className={`flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-semibold shadow transition-all duration-200 ${
              currentPos 
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer' 
                : 'bg-gray-400 text-gray-200 cursor-not-allowed'
            }`}
          >
            <FiMap size={18} /> باز کردن در نشان
          </button>

          {/* دکمه‌های تست نشان */}
          <div className="grid grid-cols-3 gap-2 mt-2">
            <button
              onClick={() => handleNeshanWebClick('v1')}
              disabled={!currentPos}
              className="flex items-center justify-center gap-1 py-2 px-2 rounded-lg bg-gray-500 hover:bg-gray-600 text-white text-sm font-medium shadow transition-all duration-200 disabled:bg-gray-300"
            >
              نشان V1
            </button>
            <button
              onClick={() => handleNeshanWebClick('v2')}
              disabled={!currentPos}
              className="flex items-center justify-center gap-1 py-2 px-2 rounded-lg bg-gray-500 hover:bg-gray-600 text-white text-sm font-medium shadow transition-all duration-200 disabled:bg-gray-300"
            >
              نشان V2
            </button>
            <button
              onClick={() => handleNeshanWebClick('v3')}
              disabled={!currentPos}
              className="flex items-center justify-center gap-1 py-2 px-2 rounded-lg bg-gray-500 hover:bg-gray-600 text-white text-sm font-medium shadow transition-all duration-200 disabled:bg-gray-300"
            >
              نشان V3
            </button>
          </div>
        </div>

        {/* نمایش نتایج تست */}
        {testResults && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mt-4">
            <p className="text-sm text-yellow-800">
              <strong>نتیجه تست:</strong> {testResults}
            </p>
          </div>
        )}

        <p className="text-xs text-center text-gray-400 mt-2">
          فقط برای نمایش مسیر است – اطلاعات مکانی ذخیره نمی‌شود.
        </p>

        {/* راهنمای استفاده */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mt-4">
          <p className="text-xs text-blue-800">
            <strong>راهنما:</strong> اگر اپ‌ها باز نشدند، ممکنه نصب نباشند یا URL scheme متفاوت باشه. 
            
          </p>
        </div>
      </div>
    </div>
  );
};

export default MapSelectorModal;