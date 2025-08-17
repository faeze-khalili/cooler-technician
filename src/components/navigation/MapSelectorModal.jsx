// import React, { useState } from 'react';
// import { MapContainer, TileLayer, Marker, Polyline } from 'react-leaflet';
// import L from 'leaflet';
// import 'leaflet/dist/leaflet.css';
// import {
//   FaTimes,
//   FaLocationArrow,
//   FaMobileAlt,
//   FaMapMarkerAlt,
//   FaExternalLinkAlt,
// } from 'react-icons/fa';

// // تنظیم آیکن‌های Leaflet
// delete L.Icon.Default.prototype._getIconUrl;
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl:
//     'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
//   iconUrl:
//     'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
//   shadowUrl:
//     'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
// });

// // آیکون مقصد
// const destinationIcon = new L.Icon({
//   iconUrl:
//     'data:image/svg+xml;base64,' +
//     btoa(`
//     <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
//       <circle cx="16" cy="16" r="12" fill="#ef4444" stroke="#fff" stroke-width="3"/>
//       <polygon points="16,8 12,20 16,18 20,20" fill="#fff"/>
//     </svg>
//   `),
//   iconSize: [32, 32],
//   iconAnchor: [16, 16],
// });

// // آیکون مبدا
// const originIcon = new L.Icon({
//   iconUrl:
//     'data:image/svg+xml;base64,' +
//     btoa(`
//     <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
//       <circle cx="16" cy="16" r="12" fill="#10b981" stroke="#fff" stroke-width="3"/>
//       <circle cx="16" cy="16" r="6" fill="#fff"/>
//     </svg>
//   `),
//   iconSize: [32, 32],
//   iconAnchor: [16, 16],
// });

// const MapSelectorModal = ({ destination, origin, onClose, onNeshanClick }) => {
//   const [statusMessage, setStatusMessage] = useState('');

//   const isAndroid = /Android/i.test(navigator.userAgent);
//   const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
//   const isMobile = isAndroid || isIOS;

//   // چک کردن اینکه destination معتبر باشه
//   if (!destination || !destination.lat || !destination.lng) {
//     return null;
//   }

//   // محاسبه مرکز نقشه
//   const mapCenter = origin && origin.lat && origin.lng 
//     ? [(origin.lat + destination.lat) / 2, (origin.lng + destination.lng) / 2]
//     : [destination.lat, destination.lng];

//   // تابع کمکی برای باز کردن اپ با fallback
//   const openAppWithFallback = (appUrl, webUrl, appName) => {
//     if (isMobile) {
//       // سعی در باز کردن اپ
//       window.location.href = appUrl;
      
//       // بعد از 2 ثانیه اگر اپ باز نشد، کاربر را به استور یا وب هدایت کن
//       setTimeout(() => {
//         if (!document.hidden) {
//           window.open(webUrl, '_blank');
//         }
//       }, 2000);
//     } else {
//       // در دسکتاپ مستقیم به وب برو
//       window.open(webUrl, '_blank');
//     }
//   };

//   const openGoogleMaps = () => {
//     const { lat, lng } = destination;
//     let appUrl, webUrl;
    
//     if (origin && origin.lat && origin.lng) {
//       // اگر مبدا موجود باشد، مسیر از مبدا به مقصد
//       appUrl = isAndroid
//         ? `google.navigation:q=${lat},${lng}&mode=d`
//         : `comgooglemaps://?saddr=${origin.lat},${origin.lng}&daddr=${lat},${lng}&directionsmode=driving`;
//       webUrl = `https://www.google.com/maps/dir/${origin.lat},${origin.lng}/${lat},${lng}`;
//     } else {
//       // اگر مبدا موجود نباشد، فقط مقصد
//       appUrl = isAndroid
//         ? `google.navigation:q=${lat},${lng}`
//         : `comgooglemaps://?daddr=${lat},${lng}&directionsmode=driving`;
//       webUrl = `https://www.google.com/maps/dir//${lat},${lng}`;
//     }

//     setStatusMessage('در حال باز کردن گوگل مپ...');
//     openAppWithFallback(appUrl, webUrl, 'Google Maps');
//   };

//   const openNeshan = () => {
//     const { lat, lng } = destination;
//     let appUrl, webUrl;
    
//     if (origin && origin.lat && origin.lng) {
//       // مسیریابی از مبدا به مقصد
//       appUrl = `neshan://direction?origin=${origin.lat},${origin.lng}&destination=${lat},${lng}`;
//       webUrl = `https://nshn.ir?origin=${origin.lat},${origin.lng}&destination=${lat},${lng}&vehicle=d`;
//     } else {
//       // فقط نمایش مقصد
//       appUrl = `neshan://direction?destination=${lat},${lng}`;
//       webUrl = `https://neshan.org/maps/directions?destination=${lat},${lng}`;
//     }

//     setStatusMessage('در حال باز کردن نشان...');
    
//     if (isMobile) {
//       openAppWithFallback(appUrl, webUrl, 'Neshan');
//     } else {
//       if (onNeshanClick) {
//         onNeshanClick();
//       } else {
//         window.open(webUrl, '_blank');
//       }
//     }
//   };

//   const openWaze = () => {
//     const { lat, lng } = destination;
//     let appUrl, webUrl;
    
//     if (origin && origin.lat && origin.lng) {
//       appUrl = `waze://?ll=${lat},${lng}&navigate=yes&from=${origin.lat},${origin.lng}`;
//       webUrl = `https://waze.com/ul?ll=${lat},${lng}&navigate=yes&from=${origin.lat},${origin.lng}`;
//     } else {
//       appUrl = `waze://?ll=${lat},${lng}&navigate=yes`;
//       webUrl = `https://waze.com/ul?ll=${lat},${lng}&navigate=yes`;
//     }

//     setStatusMessage('در حال باز کردن ویز...');
//     openAppWithFallback(appUrl, webUrl, 'Waze');
//   };

 

//   const openAppleMaps = () => {
//     if (isIOS) {
//       const { lat, lng } = destination;
//       let appUrl;
      
//       if (origin && origin.lat && origin.lng) {
//         appUrl = `maps://?saddr=${origin.lat},${origin.lng}&daddr=${lat},${lng}`;
//       } else {
//         appUrl = `maps://?daddr=${lat},${lng}`;
//       }
      
//       setStatusMessage('در حال باز کردن اپل مپ...');
//       window.location.href = appUrl;
//     } else {
//       setStatusMessage('اپل مپ فقط برای iOS در دسترس است');
//     }
//   };

//   // پاک کردن پیام وضعیت بعد از 3 ثانیه
//   React.useEffect(() => {
//     if (statusMessage) {
//       const timer = setTimeout(() => {
//         setStatusMessage('');
//       }, 3000);
//       return () => clearTimeout(timer);
//     }
//   }, [statusMessage]);

//   return (
//     <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
//       <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
//         {/* Header */}
//         <div className="flex items-center justify-between p-6 border-b">
//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
//               <FaLocationArrow className="text-white" size={20} />
//             </div>
//             <div>
//               <h2 className="text-xl font-bold text-gray-800">مسیریابی</h2>
//               <p className="text-sm text-gray-600">انتخاب اپلیکیشن مسیریابی</p>
//             </div>
//           </div>
//           <div className="flex items-center gap-3">
//             <div className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-600 flex items-center gap-1">
//               <FaMobileAlt size={16} />
//               {isAndroid && 'Android'}
//               {isIOS && 'iOS'}
//               {!isMobile && 'Desktop'}
//             </div>
//             <button
//               onClick={onClose}
//               className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-500"
//             >
//               <FaTimes size={20} />
//             </button>
//           </div>
//         </div>

//         {/* Content */}
//         <div className="p-6 space-y-6">
//           {/* Location Info */}
//           {/* <div className="grid grid-cols-2 gap-6 space-y-3">
//             {origin && origin.lat && origin.lng && (
//               <div className="p-4 bg-green-50 rounded-xl">
//                 <div className="flex items-center gap-3">
//                   <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
//                     <FaMapMarkerAlt className="text-white" size={16} />
//                   </div>
//                   <div>
//                     <p className="font-medium text-green-800">مبدا</p>
//                     <p className="text-sm text-green-600">
//                       {origin.lat.toFixed(6)}, {origin.lng.toFixed(6)}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             )}
            
//             <div className="p-4 bg-red-50 rounded-xl">
//               <div className="flex items-center gap-3">
//                 <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
//                   <FaMapMarkerAlt className="text-white" size={16} />
//                 </div>
//                 <div>
//                   <p className="font-medium text-red-800">مقصد</p>
//                   <p className="text-sm text-red-600">
//                     {destination.lat.toFixed(6)}, {destination.lng.toFixed(6)}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div> */}

//           {/* Map */}
//           <div className="relative">
//             <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 shadow-lg">
//               <div className="space-y-2">
//                 {origin && origin.lat && origin.lng && (
//                   <div className="flex items-center gap-2 text-sm">
//                     <div className="w-3 h-3 bg-green-500 rounded-full" />
//                     <span className="text-gray-700">مبدا</span>
//                   </div>
//                 )}
//                 <div className="flex items-center gap-2 text-sm">
//                   <div className="w-3 h-3 bg-red-500 rounded-full" />
//                   <span className="text-gray-700">مقصد</span>
//                 </div>
//               </div>
//             </div>

//             <MapContainer
//               center={mapCenter}
//               zoom={origin && origin.lat && origin.lng ? 13 : 15}
//               style={{ height: '300px', borderRadius: '12px' }}
//             >
//               <TileLayer
//                 url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//                 attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
//               />
              
//               {origin && origin.lat && origin.lng && (
//                 <Marker
//                   position={[origin.lat, origin.lng]}
//                   icon={originIcon}
//                 />
//               )}
              
//               <Marker
//                 position={[destination.lat, destination.lng]}
//                 icon={destinationIcon}
//               />
              
//               {origin && origin.lat && origin.lng && (
//                 <Polyline
//                   positions={[
//                     [origin.lat, origin.lng],
//                     [destination.lat, destination.lng],
//                   ]}
//                   pathOptions={{ color: "#3b82f6", weight: 4 }}
//                 />
//               )}
//             </MapContainer>
//           </div>

//           {/* Navigation Buttons */}
//           <div className="space-y-3">
//             <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
//               <FaExternalLinkAlt size={20} />
//               انتخاب مسیر
//             </h3>

//             <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
//               <button
//                 onClick={openGoogleMaps}
//                 className="flex items-center justify-center gap-2 p-4 bg-blue-100 text-blue-700 rounded-xl hover:bg-blue-200 transition-colors"
//               >
//                 <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
//                   <span className="text-white text-xs font-bold">G</span>
//                 </div>
//                 گوگل مپ
//               </button>

//               <button
//                 onClick={openNeshan}
//                 className="flex items-center justify-center gap-2 p-4 bg-purple-100 text-purple-700 rounded-xl hover:bg-purple-200 transition-colors"
//               >
//                 <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
//                   <span className="text-white text-xs font-bold">ن</span>
//                 </div>
//                 نشان
//               </button>

//               <button
//                 onClick={openWaze}
//                 className="flex items-center justify-center gap-2 p-4 bg-green-100 text-green-700 rounded-xl hover:bg-green-200 transition-colors"
//               >
//                 <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
//                   <span className="text-white text-xs font-bold">W</span>
//                 </div>
//                 ویز
//               </button>

             

//               {isIOS && (
//                 <button
//                   onClick={openAppleMaps}
//                   className="flex items-center justify-center gap-2 p-4 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors"
//                 >
//                   <div className="w-6 h-6 bg-gray-500 rounded-full flex items-center justify-center">
//                     <span className="text-white text-xs font-bold">🍎</span>
//                   </div>
//                   اپل مپ
//                 </button>
//               )}
//             </div>
//           </div>

//           {/* Status Message */}
//           {statusMessage && (
//             <div className="text-center p-3 bg-blue-50 rounded-lg border border-blue-200">
//               <p className="text-sm text-blue-700 font-medium">{statusMessage}</p>
//             </div>
//           )}

//           {/* Tips */}
//           <div className="p-4 bg-gray-50 rounded-xl">
//             <h4 className="font-medium text-gray-800 mb-2">نکات مهم:</h4>
//             <ul className="text-sm text-gray-600 space-y-1">
//               <li>• {origin && origin.lat && origin.lng ? 'مسیر از موقعیت مبدا به مقصد نمایش داده می‌شود' : 'موقعیت فعلی شما توسط اپلیکیشن مسیریابی تشخیص داده می‌شود'}</li>
//               <li>• در صورت عدم نصب اپ، به نسخه وب یا استور هدایت می‌شوید</li>
//               <li>• برای بهترین تجربه، اپلیکیشن‌ها را از فروشگاه رسمی نصب کنید</li>
//               <li>• برای iOS از اپ استور و برای Android از گوگل پلی یا کافه بازار استفاده کنید</li>
//             </ul>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default MapSelectorModal;

import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Polyline } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  MdClose,
  MdNavigation,
  MdSmartphone,
  MdLocationOn,
  MdOpenInNew,
  MdMyLocation,
  MdPlace,
  MdDirections,
  MdAndroid,
  MdPhoneIphone,
  MdDesktopWindows,
  MdPlayArrow,
  MdLaunch
} from 'react-icons/md';
import {
  FaGoogle,
  FaApple,
  FaRoute,
  FaCompass,
  FaLocationArrow,
  FaMap
} from 'react-icons/fa';
import { 
  SiWaze,
  SiGooglemaps 
} from 'react-icons/si';
import { 
  HiOutlineSparkles,
  HiOutlineLocationMarker,
  HiOutlineClock,
  HiOutlineDeviceMobile
} from 'react-icons/hi';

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

// آیکون مقصد با گرادیانت قرمز
const destinationIcon = new L.Icon({
  iconUrl:
    'data:image/svg+xml;base64,' +
    btoa(`
    <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36">
      <defs>
        <linearGradient id="redGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#ef4444;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#dc2626;stop-opacity:1" />
        </linearGradient>
      </defs>
      <circle cx="18" cy="18" r="14" fill="url(#redGradient)" stroke="#fff" stroke-width="3"/>
      <polygon points="18,8 13,22 18,20 23,22" fill="#fff"/>
    </svg>
  `),
  iconSize: [36, 36],
  iconAnchor: [18, 18],
});

// آیکون مبدا با گرادیانت سبز
const originIcon = new L.Icon({
  iconUrl:
    'data:image/svg+xml;base64,' +
    btoa(`
    <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36">
      <defs>
        <linearGradient id="greenGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#10b981;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#059669;stop-opacity:1" />
        </linearGradient>
      </defs>
      <circle cx="18" cy="18" r="14" fill="url(#greenGradient)" stroke="#fff" stroke-width="3"/>
      <circle cx="18" cy="18" r="8" fill="#fff"/>
      <circle cx="18" cy="18" r="4" fill="url(#greenGradient)"/>
    </svg>
  `),
  iconSize: [36, 36],
  iconAnchor: [18, 18],
});

const MapSelectorModal = ({ destination, origin, onClose, onNeshanClick }) => {
  const [statusMessage, setStatusMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const isAndroid = /Android/i.test(navigator.userAgent);
  const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
  const isMobile = isAndroid || isIOS;

  // چک کردن اینکه destination معتبر باشه
  if (!destination || !destination.lat || !destination.lng) {
    return null;
  }

  // محاسبه مرکز نقشه
  const mapCenter = origin && origin.lat && origin.lng 
    ? [(origin.lat + destination.lat) / 2, (origin.lng + destination.lng) / 2]
    : [destination.lat, destination.lng];

  // تابع کمکی برای باز کردن اپ با fallback
  const openAppWithFallback = (appUrl, webUrl, appName) => {
    setIsLoading(true);
    
    if (isMobile) {
      // سعی در باز کردن اپ
      window.location.href = appUrl;
      
      // بعد از 2 ثانیه اگر اپ باز نشد، کاربر را به استور یا وب هدایت کن
      setTimeout(() => {
        if (!document.hidden) {
          window.open(webUrl, '_blank');
        }
        setIsLoading(false);
      }, 2000);
    } else {
      // در دسکتاپ مستقیم به وب برو
      window.open(webUrl, '_blank');
      setIsLoading(false);
    }
  };

  const openGoogleMaps = () => {
    const { lat, lng } = destination;
    let appUrl, webUrl;
    
    if (origin && origin.lat && origin.lng) {
      // اگر مبدا موجود باشد، مسیر از مبدا به مقصد
      appUrl = isAndroid
        ? `google.navigation:q=${lat},${lng}&mode=d`
        : `comgooglemaps://?saddr=${origin.lat},${origin.lng}&daddr=${lat},${lng}&directionsmode=driving`;
      webUrl = `https://www.google.com/maps/dir/${origin.lat},${origin.lng}/${lat},${lng}`;
    } else {
      // اگر مبدا موجود نباشد، فقط مقصد
      appUrl = isAndroid
        ? `google.navigation:q=${lat},${lng}`
        : `comgooglemaps://?daddr=${lat},${lng}&directionsmode=driving`;
      webUrl = `https://www.google.com/maps/dir//${lat},${lng}`;
    }

    setStatusMessage('در حال باز کردن گوگل مپ...');
    openAppWithFallback(appUrl, webUrl, 'Google Maps');
  };

  const openNeshan = () => {
    const { lat, lng } = destination;
    let appUrl, webUrl;
    
    if (origin && origin.lat && origin.lng) {
      // مسیریابی از مبدا به مقصد
      appUrl = `https://nshn.ir?origin=${origin.lat},${origin.lng}&destination=${lat},${lng}&vehicle=d`;
      webUrl = `https://nshn.ir?origin=${origin.lat},${origin.lng}&destination=${lat},${lng}&vehicle=d`;
    } else {
      // فقط نمایش مقصد
      appUrl = `https://nshn.ir/?lat=${lat}&lng=${lng}`;
      webUrl = `https://nshn.ir/?lat=${lat}&lng=${lng}`;
    }

    setStatusMessage('در حال باز کردن نشان...');
    
    if (isMobile) {
      openAppWithFallback(appUrl, webUrl, 'Neshan');
    } else {
      if (onNeshanClick) {
        onNeshanClick();
      } else {
        window.open(webUrl, '_blank');
      }
    }
  };

  const openWaze = () => {
    const { lat, lng } = destination;
    let appUrl, webUrl;
    
    if (origin && origin.lat && origin.lng) {
      appUrl = `waze://?ll=${lat},${lng}&navigate=yes&from=${origin.lat},${origin.lng}`;
      webUrl = `https://waze.com/ul?ll=${lat},${lng}&navigate=yes&from=${origin.lat},${origin.lng}`;
    } else {
      appUrl = `waze://?ll=${lat},${lng}&navigate=yes`;
      webUrl = `https://waze.com/ul?ll=${lat},${lng}&navigate=yes`;
    }

    setStatusMessage('در حال باز کردن ویز...');
    openAppWithFallback(appUrl, webUrl, 'Waze');
  };

  const openAppleMaps = () => {
    if (isIOS) {
      const { lat, lng } = destination;
      let appUrl;
      
      if (origin && origin.lat && origin.lng) {
        appUrl = `maps://?saddr=${origin.lat},${origin.lng}&daddr=${lat},${lng}`;
      } else {
        appUrl = `maps://?daddr=${lat},${lng}`;
      }
      
      setStatusMessage('در حال باز کردن اپل مپ...');
      window.location.href = appUrl;
    } else {
      setStatusMessage('اپل مپ فقط برای iOS در دسترس است');
    }
  };

  // پاک کردن پیام وضعیت بعد از 3 ثانیه
  useEffect(() => {
    if (statusMessage) {
      const timer = setTimeout(() => {
        setStatusMessage('');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [statusMessage]);

  const getPlatformIcon = () => {
    if (isAndroid) return <MdAndroid size={18} />;
    if (isIOS) return <MdPhoneIphone size={18} />;
    return <MdDesktopWindows size={18} />;
  };

  const getPlatformText = () => {
    if (isAndroid) return 'Android';
    if (isIOS) return 'iOS';
    return 'Desktop';
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-lg w-full max-w-3xl max-h-[95vh] overflow-y-auto shadow-2xl border border-gray-200" onClick={(e) => e.stopPropagation()}>
        {/* Header با گرادیانت */}
        <div className="relative bg-gradient-to-r from-blue-900 to-blue-800 text-white p-3 rounded-t-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <MdNavigation className="text-white" size={20} />
              </div>
              <div>
                <h2 className="text-lg font-bold">مسیریابی هوشمند</h2>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm flex items-center gap-2">
                {getPlatformIcon()}
                {getPlatformText()}
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/20 transition-colors"
              >
                <MdClose size={24} />
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">

          {/* Enhanced Map */}
          <div className="relative rounded-2xl overflow-hidden shadow-xl border border-gray-200">
            <div className="absolute top-4 left-4 z-10 bg-white/95 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg border border-gray-200">
              <div className="space-y-2">
                {origin && origin.lat && origin.lng && (
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-4 h-4 bg-gradient-to-br from-emerald-500 to-green-600 rounded-full shadow-sm" />
                    <span className="text-gray-700 font-medium">مبدا</span>
                  </div>
                )}
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-4 h-4 bg-gradient-to-br from-red-500 to-pink-600 rounded-full shadow-sm" />
                  <span className="text-gray-700 font-medium">مقصد</span>
                </div>
              </div>
            </div>

            <MapContainer
              center={mapCenter}
              zoom={origin && origin.lat && origin.lng ? 13 : 15}
              style={{ height: '350px' }}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                // attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
              />
              
              {origin && origin.lat && origin.lng && (
                <Marker
                  position={[origin.lat, origin.lng]}
                  icon={originIcon}
                />
              )}
              
              <Marker
                position={[destination.lat, destination.lng]}
                icon={destinationIcon}
              />
              
              {origin && origin.lat && origin.lng && (
                <Polyline
                  positions={[
                    [origin.lat, origin.lng],
                    [destination.lat, destination.lng],
                  ]}
                  pathOptions={{ 
                    color: "#3b82f6", 
                    weight: 5,
                    opacity: 0.8,
                    dashArray: "10, 10"
                  }}
                />
              )}
            </MapContainer>
          </div>

          {/* Navigation Apps */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <MdDirections className="text-white" size={20} />
              </div>
              <h3 className="text-xl font-bold text-gray-800">اپلیکیشن‌های مسیریابی</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Google Maps */}
              <button
                onClick={openGoogleMaps}
                disabled={isLoading}
                className="group relative overflow-hidden p-5 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl border border-blue-200 hover:from-blue-100 hover:to-indigo-200 transition-all duration-300 hover:shadow-lg hover:scale-[1.02] disabled:opacity-50"
              >
                <div className="absolute top-0 right-0 w-16 h-16 bg-blue-500/10 rounded-full -mr-8 -mt-8 group-hover:bg-blue-500/20 transition-colors" />
                <div className="flex items-center gap-3 relative">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                    <SiGooglemaps className="text-white" size={24} />
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-blue-800 text-lg">گوگل مپ</p>
                    <p className="text-sm text-blue-600">Google Maps</p>
                  </div>
                </div>
                <MdLaunch className="absolute bottom-3 left-3 text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity" size={16} />
              </button>

              {/* Neshan */}
              <button
                onClick={openNeshan}
                disabled={isLoading}
                className="group relative overflow-hidden p-5 bg-gradient-to-br from-purple-50 to-violet-100 rounded-2xl border border-purple-200 hover:from-purple-100 hover:to-violet-200 transition-all duration-300 hover:shadow-lg hover:scale-[1.02] disabled:opacity-50"
              >
                <div className="absolute top-0 right-0 w-16 h-16 bg-purple-500/10 rounded-full -mr-8 -mt-8 group-hover:bg-purple-500/20 transition-colors" />
                <div className="flex items-center gap-3 relative">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-violet-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                    <FaCompass className="text-white" size={24} />
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-purple-800 text-lg">نشان</p>
                    <p className="text-sm text-purple-600">Neshan</p>
                  </div>
                </div>
                <MdLaunch className="absolute bottom-3 left-3 text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity" size={16} />
              </button>

              {/* Waze */}
              <button
                onClick={openWaze}
                disabled={isLoading}
                className="group relative overflow-hidden p-5 bg-gradient-to-br from-cyan-50 to-blue-100 rounded-2xl border border-cyan-200 hover:from-cyan-100 hover:to-blue-200 transition-all duration-300 hover:shadow-lg hover:scale-[1.02] disabled:opacity-50"
              >
                <div className="absolute top-0 right-0 w-16 h-16 bg-cyan-500/10 rounded-full -mr-8 -mt-8 group-hover:bg-cyan-500/20 transition-colors" />
                <div className="flex items-center gap-3 relative">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                    <SiWaze className="text-white" size={24} />
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-cyan-800 text-lg">ویز</p>
                    <p className="text-sm text-cyan-600">Waze</p>
                  </div>
                </div>
                <MdLaunch className="absolute bottom-3 left-3 text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity" size={16} />
              </button>

              {/* Apple Maps - فقط برای iOS */}
              {isIOS && (
                <button
                  onClick={openAppleMaps}
                  disabled={isLoading}
                  className="group relative overflow-hidden p-5 bg-gradient-to-br from-gray-50 to-slate-100 rounded-2xl border border-gray-200 hover:from-gray-100 hover:to-slate-200 transition-all duration-300 hover:shadow-lg hover:scale-[1.02] disabled:opacity-50"
                >
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gray-500/10 rounded-full -mr-8 -mt-8 group-hover:bg-gray-500/20 transition-colors" />
                  <div className="flex items-center gap-3 relative">
                    <div className="w-12 h-12 bg-gradient-to-br from-gray-500 to-slate-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                      <FaApple className="text-white" size={24} />
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-800 text-lg">اپل مپ</p>
                      <p className="text-sm text-gray-600">Apple Maps</p>
                    </div>
                  </div>
                  <MdLaunch className="absolute bottom-3 left-3 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" size={16} />
                </button>
              )}
            </div>
          </div>

          {/* Status Message */}
          {statusMessage && (
            <div className="relative overflow-hidden p-4 bg-gradient-to-r from-blue-50 to-indigo-100 rounded-2xl border border-blue-200">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-indigo-500/5" />
              <div className="flex items-center gap-3 relative">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center animate-pulse">
                  <HiOutlineClock className="text-white" size={18} />
                </div>
                <p className="text-blue-800 font-medium">{statusMessage}</p>
              </div>
            </div>
          )}

          {/* Enhanced Tips */}
          <div className="relative overflow-hidden p-6 bg-gradient-to-br from-amber-50 to-orange-100 rounded-2xl border border-amber-200">
            <div className="absolute top-0 left-0 w-24 h-24 bg-amber-500/10 rounded-full -ml-12 -mt-12" />
            <div className="relative">
              <div className="flex items-center gap-3 mb-4">
                {/* <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg">
                  <HiOutlineClock className="text-white" size={20} />
                </div> */}
                <h4 className="text-lg font-bold text-amber-800">نکات مفید</h4>
              </div>
              <div className="space-y-3 text-sm text-amber-700">
                <div className="flex items-start gap-3">
                  <HiOutlineLocationMarker className="text-amber-600 mt-0.5 flex-shrink-0" size={16} />
                  <p>{origin && origin.lat && origin.lng ? 'مسیر از موقعیت مبدا به مقصد نمایش داده می‌شود' : 'موقعیت فعلی شما توسط اپلیکیشن مسیریابی تشخیص داده می‌شود'}</p>
                </div>
                {/* <div className="flex items-start gap-3">
                  <HiOutlineDeviceMobile className="text-amber-600 mt-0.5 flex-shrink-0" size={16} />
                  <p>در صورت عدم نصب اپ، به نسخه وب یا استور هدایت می‌شوید</p>
                </div> */}
                {/* <div className="flex items-start gap-3">
                  <HiOutlineSparkles className="text-amber-600 mt-0.5 flex-shrink-0" size={16} />
                  <p>برای بهترین تجربه، اپلیکیشن‌ها را از فروشگاه رسمی نصب کنید</p>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapSelectorModal;