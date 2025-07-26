// // import React, { useState, useEffect } from "react";
// // import { useDispatch, useSelector } from "react-redux";
// // import { FaPlay, FaMapMarkerAlt, FaLocationArrow } from "react-icons/fa";
// // import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
// // import L from "leaflet";
// // import { toast } from "react-toastify";
// // import { showToastOnce, TOAST_IDS } from "../../services/toastService";

// // import {
// //   fetchPendingAssignments,
// //   acceptAssignment,
// // } from "../../redux/slices/assignmentSlice";

// // import AssignmentModal from "./AssignmentModal";
// // import MapSelectorModal from "../../components/navigation/MapSelectorModal";
// // import NeshanRouteModal from "../../components/navigation/NeshanRouteModal";

// // import "leaflet/dist/leaflet.css";
// // import { accessToken } from "@neshan-maps-platform/mapbox-gl";

// // // Fix for default markers in react-leaflet
// // delete L.Icon.Default.prototype._getIconUrl;
// // L.Icon.Default.mergeOptions({
// //   iconRetinaUrl:
// //     "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
// //   iconUrl:
// //     "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
// //   shadowUrl:
// //     "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
// // });

// // // کامپوننت مارکر قابل جابجایی
// // const LocationMarker = ({ position, onLocationSelect }) => {
// //   const [markerPosition, setMarkerPosition] = useState(position);

// //   const map = useMapEvents({
// //     click(e) {
// //       const { lat, lng } = e.latlng;
// //       setMarkerPosition([lat, lng]);
// //       onLocationSelect({ lat, lng });
// //     },
// //   });

// //   useEffect(() => {
// //     if (position) {
// //       setMarkerPosition(position);
// //       map.flyTo(position, 15);
// //     }
// //   }, [position, map]);

// //   return markerPosition ? <Marker position={markerPosition} /> : null;
// // };

// // const AssignmentFetcher = () => {
// //   const dispatch = useDispatch();
// //   const { loading, error } = useSelector((state) => state.assignment || {});

// //   const [modalOpen, setModalOpen] = useState(false);
// //   const [showMapModal, setShowMapModal] = useState(false);
// //   const [showNeshanModal, setShowNeshanModal] = useState(false);
// //   const [isProcessing, setIsProcessing] = useState(false);
// //   const [gettingLocation, setGettingLocation] = useState(false);

// //   const [assignmentData, setAssignmentData] = useState(null);
// //   const [coords, setCoords] = useState(null);
// //   const [activeRequest, setActiveRequest] = useState(null);
// //   const [mapPosition, setMapPosition] = useState([35.6892, 51.389]); // مرکز تهران

// //   // ذخیره موقعیت کاربر برای استفاده در مسیریابی
// //   const [userCurrentLocation, setUserCurrentLocation] = useState(null);

// //   const getUserLocation = async () => {
// //     try {
// //       return await new Promise((resolve, reject) => {
// //         if (!navigator.geolocation)
// //           return reject(new Error("Geolocation not supported"));
// //         navigator.geolocation.getCurrentPosition(
// //           (pos) =>
// //             resolve({
// //               lat: pos.coords.latitude,
// //               lng: pos.coords.longitude,
// //               source: "browser",
// //             }),
// //           () => reject(new Error("Permission denied")),
// //           { timeout: 5000 }
// //         );
// //       });
// //     } catch {
// //       try {
// //         const res = await fetch("https://ipapi.co/json/");
// //         const data = await res.json();
// //         if (data.latitude && data.longitude) {
// //           showToastOnce(
// //             "موقعیت تقریبی با IP دریافت شد.",
// //             "warning",
// //             TOAST_IDS.SUCCESS
// //           );
// //           return { lat: data.latitude, lng: data.longitude, source: "ip" };
// //         }
// //         throw new Error("IP failed");
// //       } catch {
// //         throw new Error("موقعیت‌یابی ناموفق بود.");
// //       }
// //     }
// //   };

// //   const handleGetCurrentLocation = async () => {
// //     setGettingLocation(true);
// //     try {
// //       const position = await getUserLocation();
// //       setCoords(position);
// //       setUserCurrentLocation(position); // ذخیره موقعیت کاربر
// //       setMapPosition([position.lat, position.lng]);
// //       showToastOnce("موقعیت شما دریافت شد!", "success", TOAST_IDS.SUCCESS);
// //     } catch (error) {
// //       console.error("خطا در دریافت موقعیت:", error);
// //       showToastOnce(
// //         "نتوانستیم موقعیت شما را دریافت کنیم. لطفاً دستی انتخاب کنید.",
// //         "warning",
// //         TOAST_IDS.Warning
// //       );
// //     } finally {
// //       setGettingLocation(false);
// //     }
// //   };

// //   const handleMapLocationSelect = (location) => {
// //     const selectedLocation = {
// //       lat: location.lat,
// //       lng: location.lng,
// //       source: "manual",
// //     };
// //     setCoords(selectedLocation);
// //     setUserCurrentLocation(selectedLocation); // ذخیره موقعیت انتخاب شده
// //     showToastOnce("موقعیت انتخاب شد!", "success", TOAST_IDS.SUCCESS);
// //   };

// //   const handleGetAssignment = async () => {
// //     if (isProcessing) return;

// //     if (!coords) {
// //       showToastOnce(
// //         "لطفاً ابتدا موقعیت خود را انتخاب کنید.",
// //         "warning",
// //         TOAST_IDS.Warning
// //       );
// //       return;
// //     }

// //     setIsProcessing(true);

// //     try {
// //       const result = await dispatch(
// //         fetchPendingAssignments({
// //           currentLat: coords.lat,
// //           currentLng: coords.lng,
// //         })
// //       );

// //       const payload = result.payload;
// //       console.log("result pending", result.payload);

// //       if (!fetchPendingAssignments.fulfilled.match(result)) {
// //         showToastOnce(
// //           payload?.Message || "❌ دریافت سفارش ناموفق بود.",
// //           "error",
// //           TOAST_IDS.ERROR
// //         );
// //         return;
// //       }

// //       if (payload?.Message) {
// //         showToastOnce(payload.Message, "info", TOAST_IDS.INFO);
// //       }

// //       // حالت 1: سفارش فعال وجود دارد
// //       if (payload.HasActiveRequest && payload.ActiveRequest) {
// //         setActiveRequest(payload.ActiveRequest);
// //         setAssignmentData(null);
// //         setModalOpen(true);
// //         return;
// //       }

// //       // حالت 2: سفارش جدید وجود دارد
// //       if (payload.Assignment && payload.Assignment.Request) {
// //         const assignment = payload.Assignment;
// //         const location = assignment.Request?.Location;

// //         if (!location?.Latitude || !location?.Longitude) {
// //           toast.error("📌 مختصات سفارش ناقص است.");
// //           return;
// //         }

// //         const isOutOfTehran =
// //           location.Latitude < 35.4 ||
// //           location.Latitude > 35.9 ||
// //           location.Longitude < 51.1 ||
// //           location.Longitude > 51.6;

// //         if (isOutOfTehran) {
// //           showToastOnce(
// //             "⚠️ سفارش خارج از محدوده تهران است. لطفاً فیلترشکن را خاموش کنید.",
// //             "warning",
// //             TOAST_IDS.Warning
// //           );
// //           return;
// //         }

// //         setAssignmentData(assignment);
// //         setActiveRequest(null);
// //         setModalOpen(true);
// //         showToastOnce("✅ سفارش جدید دریافت شد!", "success", TOAST_IDS.SUCCESS);
// //         return;
// //       }

// //       // هیچ سفارشی موجود نیست
// //       showToastOnce("هیچ سفارشی برای شما یافت نشد.", "info", TOAST_IDS.INFO);
// //     } catch (e) {
// //       console.error("❌ خطا در ارتباط با سرور:", e);
// //       toast.error("❌ خطا در ارتباط با سرور.");
// //     } finally {
// //       setIsProcessing(false);
// //     }
// //   };
// // const handleAcceptAndShowMap = async () => {
// //   if (!assignmentData && !activeRequest) return;

// //   try {
// //     if ((assignmentData && !assignmentData.IsAccepted) || (activeRequest)) {
// //       const result = await dispatch(acceptAssignment(assignmentData.Id));

// //       // بررسی موفقیت
// //       if (acceptAssignment.fulfilled.match(result)) {
// //         showToastOnce("✅ بریم برای نصب سفارش", "success", TOAST_IDS.SUCCESS);
// //       } else {
// //         // اگر ارور برگشت خورد، پیام خطا نشون بده
// //         throw new Error(result.payload || "خطا در قبول سفارش");
// //       }
// //     }

// //     let currentUserLocation = userCurrentLocation;
// //     if (!currentUserLocation) {
// //       try {
// //         currentUserLocation = await getUserLocation();
// //         setUserCurrentLocation(currentUserLocation);
// //       } catch (error) {
// //         console.error("خطا در دریافت موقعیت:", error);
// //         currentUserLocation = coords;
// //       }
// //     }

// //     setModalOpen(false);
// //     setShowMapModal(true);
// //   } catch (error) {
// //     console.error("خطا در قبول سفارش:", error);
// //     showToastOnce("❌ " + error.message, "error", TOAST_IDS.ERROR);
// //   }
// // };



// //   const navLinks = () => {
// //     const loc = assignmentData?.Request?.Location;
// //     const origin = userCurrentLocation; // استفاده از موقعیت ذخیره شده

// //     return {
// //       google: `https://www.google.com/maps/dir/${origin?.lat},${origin?.lng}/${loc?.Latitude},${loc?.Longitude}`,
// //       neshan: `https://neshan.org/maps/route/from/${origin?.lat},${origin?.lng}/to/${loc?.Latitude},${loc?.Longitude}`,
// //     };
// //   };

// //   // دریافت موقعیت فعلی در ابتدا
// //   useEffect(() => {
// //     handleGetCurrentLocation();
// //   }, []);

// //   return (
// //     <div className="flex flex-col items-center mt-2 px-4 w-full mx-auto">
// //       {/* نقشه */}
// //       <div className="w-full mb-6">
// //         <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200">
// //           <div className="h-72 relative">
// //             <MapContainer
// //               center={mapPosition}
// //               zoom={15}
// //               style={{ height: "100%", width: "100%" }}
// //               className="z-0"
// //             >
// //               <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
// //               <LocationMarker
// //                 position={coords ? [coords.lat, coords.lng] : mapPosition}
// //                 onLocationSelect={handleMapLocationSelect}
// //               />
// //             </MapContainer>

// //             {/* دکمه موقعیت فعلی روی نقشه */}
// //             <button
// //               onClick={handleGetCurrentLocation}
// //               disabled={gettingLocation}
// //               className={`absolute top-4 left-4 z-10 px-3 py-2 rounded-full text-white font-medium transition-all duration-200 flex items-center gap-2 shadow-lg ${
// //                 gettingLocation
// //                   ? "bg-gray-500 cursor-not-allowed"
// //                   : "bg-blue-500 hover:bg-blue-600 hover:scale-105"
// //               }`}
// //             >
// //               <FaLocationArrow
// //                 className={gettingLocation ? "animate-spin" : ""}
// //               />
// //               {gettingLocation ? "..." : "GPS"}
// //             </button>
// //           </div>

// //           <div className="p-4 bg-gradient-to-r from-gray-50 to-gray-100 border-t">
// //             <div className="flex justify-between items-center">
// //               <div className="flex-1">
// //                 {coords ? (
// //                   <div className="text-sm">
// //                     <div className="flex items-center gap-2 mb-1">
// //                       <div
// //                         className={`w-3 h-3 rounded-full ${
// //                           coords.source === "browser"
// //                             ? "bg-green-500"
// //                             : coords.source === "manual"
// //                             ? "bg-blue-500"
// //                             : "bg-yellow-500"
// //                         }`}
// //                       ></div>
// //                       <p className="text-gray-700 font-semibold">
// //                         موقعیت تأیید شده (
// //                         {coords.source === "manual"
// //                           ? "دستی"
// //                           : coords.source === "browser"
// //                           ? "GPS"
// //                           : "IP"}
// //                         )
// //                       </p>
// //                     </div>
// //                     <p className="text-gray-600 font-mono text-xs">
// //                       {coords.lat.toFixed(6)}, {coords.lng.toFixed(6)}
// //                     </p>
// //                   </div>
// //                 ) : (
// //                   <div className="text-sm text-gray-500 flex items-center gap-2">
// //                     <div className="w-3 h-3 rounded-full bg-gray-400 animate-pulse"></div>
// //                     در حال دریافت موقعیت...
// //                   </div>
// //                 )}
// //               </div>

// //               {coords && <div className="text-green-600 text-2xl">✓</div>}
// //             </div>
// //           </div>
// //         </div>
// //       </div>

// //       {/* منطقه اصلی عمل */}
// //       <div className="w-full max-w-7xl mx-auto">
// //         {/* دکمه اصلی */}
// //         <div className="relative mb-6">
// //           <button
// //             onClick={handleGetAssignment}
// //             disabled={loading || isProcessing || !coords}
// //             className={`relative w-full h-20 flex items-center justify-center rounded-2xl text-white font-bold transition-all duration-200 text-lg ${
// //               loading || isProcessing || !coords
// //                 ? "bg-gray-400 cursor-not-allowed"
// //                 : "bg-gradient-to-r from-green-400 to-green-600 shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
// //             }`}
// //           >
// //             {!(loading || isProcessing) && coords && (
// //               <div className="absolute inset-0 rounded-2xl bg-white/10 backdrop-blur-sm"></div>
// //             )}
// //             <div className="relative z-10 flex items-center gap-3">
// //               {loading || isProcessing ? (
// //                 <>
// //                   <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
// //                   <span>در حال دریافت سفارش...</span>
// //                 </>
// //               ) : !coords ? (
// //                 <>
// //                   <FaMapMarkerAlt />
// //                   <span>لطفاً موقعیت خود را انتخاب کنید</span>
// //                 </>
// //               ) : (
// //                 <>
// //                   <FaPlay />
// //                   <span>دریافت سفارش</span>
// //                 </>
// //               )}
// //             </div>
// //           </button>
// //         </div>

// //         {/* راهنمای وضعیت */}
// //         <div className="text-center">
// //           {loading || isProcessing ? (
// //             <div className="flex items-center justify-center gap-2 text-blue-600">
// //               <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
// //               <div
// //                 className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"
// //                 style={{ animationDelay: "0.1s" }}
// //               ></div>
// //               <div
// //                 className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"
// //                 style={{ animationDelay: "0.2s" }}
// //               ></div>
// //             </div>
// //           ) : !coords ? (
// //             <p className="text-gray-600 text-sm">
// //               برای شروع، ابتدا موقعیت خود را روی نقشه مشخص کنید
// //             </p>
// //           ) : (
// //             <p className="text-green-600 text-sm font-medium">
// //               آماده دریافت سفارش هستید! 🚀
// //             </p>
// //           )}
// //         </div>
// //       </div>

// //       {error && <p className="text-red-500 mt-4">{error}</p>}

// //       <AssignmentModal
// //         isOpen={modalOpen}
// //         onClose={() => {
// //           setModalOpen(false);
// //           //setActiveRequest(null);
// //           // setAssignmentData(null);
// //         }}
// //         activeRequest={activeRequest}
// //         assignmentData={assignmentData}
// //         coords={coords}
// //         userCurrentLocation={userCurrentLocation}
// //         onAccept={handleAcceptAndShowMap}
// //         navLinks={navLinks}
// //       />

// //       {showMapModal && userCurrentLocation && assignmentData && (
// //         <MapSelectorModal
// //           destination={{
// //             lat: assignmentData?.Request?.Location?.Latitude,
// //             lng: assignmentData?.Request?.Location?.Longitude,
// //           }}
// //           origin={userCurrentLocation}
// //           onClose={() => setShowMapModal(false)}
// //           onNeshanClick={() => {
// //             setShowMapModal(false);
// //             setShowNeshanModal(true);
// //           }}
// //         />
// //       )}

// //       {/* {showNeshanModal && (
// //         <NeshanRouteModal
// //           destination={{
// //             lat: assignmentData?.Request?.Location?.Latitude,
// //             lng: assignmentData?.Request?.Location?.Longitude,
// //           }}
// //           origin={userCurrentLocation} // ارسال موقعیت کاربر
// //           onClose={() => setShowNeshanModal(false)}
// //         />
// //       )} */}
// //     </div>
// //   );
// // };

// // export default AssignmentFetcher;
// import React, { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { FaPlay, FaMapMarkerAlt, FaLocationArrow } from "react-icons/fa";
// import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
// import L from "leaflet";
// import { toast } from "react-toastify";
// import { showToastOnce, TOAST_IDS } from "../../services/toastService";

// import {
//   fetchPendingAssignments,
//   acceptAssignment,
// } from "../../redux/slices/assignmentSlice";

// import AssignmentModal from "./AssignmentModal";
// import MapSelectorModal from "../../components/navigation/MapSelectorModal";
// import NeshanRouteModal from "../../components/navigation/NeshanRouteModal";

// import "leaflet/dist/leaflet.css";
// import { accessToken } from "@neshan-maps-platform/mapbox-gl";

// // Fix for default markers in react-leaflet
// delete L.Icon.Default.prototype._getIconUrl;
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl:
//     "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
//   iconUrl:
//     "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
//   shadowUrl:
//     "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
// });

// // کامپوننت مارکر قابل جابجایی
// const LocationMarker = ({ position, onLocationSelect }) => {
//   const [markerPosition, setMarkerPosition] = useState(position);

//   const map = useMapEvents({
//     click(e) {
//       const { lat, lng } = e.latlng;
//       setMarkerPosition([lat, lng]);
//       onLocationSelect({ lat, lng });
//     },
//   });

//   useEffect(() => {
//     if (position) {
//       setMarkerPosition(position);
//       map.flyTo(position, 15);
//     }
//   }, [position, map]);

//   return markerPosition ? <Marker position={markerPosition} /> : null;
// };

// const AssignmentFetcher = () => {
//   const dispatch = useDispatch();
//   const { loading, error } = useSelector((state) => state.assignment || {});

//   const [modalOpen, setModalOpen] = useState(false);
//   const [showMapModal, setShowMapModal] = useState(false);
//   const [showNeshanModal, setShowNeshanModal] = useState(false);
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [gettingLocation, setGettingLocation] = useState(false);

//   const [assignmentData, setAssignmentData] = useState(null);
//   const [coords, setCoords] = useState(null);
//   const [activeRequest, setActiveRequest] = useState(null);
//   const [mapPosition, setMapPosition] = useState([35.6892, 51.389]); // مرکز تهران

//   // ذخیره موقعیت کاربر برای استفاده در مسیریابی
//   const [userCurrentLocation, setUserCurrentLocation] = useState(null);

//   const getUserLocation = async () => {
//     try {
//       return await new Promise((resolve, reject) => {
//         if (!navigator.geolocation)
//           return reject(new Error("Geolocation not supported"));
//         navigator.geolocation.getCurrentPosition(
//           (pos) =>
//             resolve({
//               lat: pos.coords.latitude,
//               lng: pos.coords.longitude,
//               source: "browser",
//             }),
//           () => reject(new Error("Permission denied")),
//           { timeout: 5000 }
//         );
//       });
//     } catch {
//       try {
//         const res = await fetch("https://ipapi.co/json/");
//         const data = await res.json();
//         if (data.latitude && data.longitude) {
//           showToastOnce(
//             "موقعیت تقریبی با IP دریافت شد.",
//             "warning",
//             TOAST_IDS.SUCCESS
//           );
//           return { lat: data.latitude, lng: data.longitude, source: "ip" };
//         }
//         throw new Error("IP failed");
//       } catch {
//         throw new Error("موقعیت‌یابی ناموفق بود.");
//       }
//     }
//   };

//   const handleGetCurrentLocation = async () => {
//     setGettingLocation(true);
//     try {
//       const position = await getUserLocation();
//       setCoords(position);
//       setUserCurrentLocation(position); // ذخیره موقعیت کاربر
//       setMapPosition([position.lat, position.lng]);
//       showToastOnce("موقعیت شما دریافت شد!", "success", TOAST_IDS.SUCCESS);
//     } catch (error) {
//       console.error("خطا در دریافت موقعیت:", error);
//       showToastOnce(
//         "نتوانستیم موقعیت شما را دریافت کنیم. لطفاً دستی انتخاب کنید.",
//         "warning",
//         TOAST_IDS.Warning
//       );
//     } finally {
//       setGettingLocation(false);
//     }
//   };

//   const handleMapLocationSelect = (location) => {
//     const selectedLocation = {
//       lat: location.lat,
//       lng: location.lng,
//       source: "manual",
//     };
//     setCoords(selectedLocation);
//     setUserCurrentLocation(selectedLocation); // ذخیره موقعیت انتخاب شده
//     showToastOnce("موقعیت انتخاب شد!", "success", TOAST_IDS.SUCCESS);
//   };

//   const handleGetAssignment = async () => {
//     if (isProcessing) return;

//     if (!coords) {
//       showToastOnce(
//         "لطفاً ابتدا موقعیت خود را انتخاب کنید.",
//         "warning",
//         TOAST_IDS.Warning
//       );
//       return;
//     }

//     setIsProcessing(true);

//     try {
//       const result = await dispatch(
//         fetchPendingAssignments({
//           currentLat: coords.lat,
//           currentLng: coords.lng,
//         })
//       );

//       const payload = result.payload;
//       console.log("result pending", result.payload);

//       if (!fetchPendingAssignments.fulfilled.match(result)) {
//         showToastOnce(
//           payload?.Message || "❌ دریافت سفارش ناموفق بود.",
//           "error",
//           TOAST_IDS.ERROR
//         );
//         return;
//       }

//       if (payload?.Message) {
//         showToastOnce(payload.Message, "info", TOAST_IDS.INFO);
//       }

//       // حالت 1: سفارش فعال وجود دارد
//       if (payload.HasActiveRequest && payload.ActiveRequest) {
//         setActiveRequest(payload.ActiveRequest);
//         // ✅ اینجا assignmentData رو از activeRequest پر میکنیم
//         setAssignmentData(payload.ActiveRequest);
//         setModalOpen(true);
//         return;
//       }

//       // حالت 2: سفارش جدید وجود دارد
//       if (payload.Assignment && payload.Assignment.Request) {
//         const assignment = payload.Assignment;
//         const location = assignment.Request?.Location;

//         if (!location?.Latitude || !location?.Longitude) {
//           toast.error("📌 مختصات سفارش ناقص است.");
//           return;
//         }

//         const isOutOfTehran =
//           location.Latitude < 35.4 ||
//           location.Latitude > 35.9 ||
//           location.Longitude < 51.1 ||
//           location.Longitude > 51.6;

//         if (isOutOfTehran) {
//           showToastOnce(
//             "⚠️ سفارش خارج از محدوده تهران است. لطفاً فیلترشکن را خاموش کنید.",
//             "warning",
//             TOAST_IDS.Warning
//           );
//           return;
//         }

//         setAssignmentData(assignment);
//         setActiveRequest(null);
//         setModalOpen(true);
//         showToastOnce("✅ سفارش جدید دریافت شد!", "success", TOAST_IDS.SUCCESS);
//         return;
//       }

//       // هیچ سفارشی موجود نیست
//       showToastOnce("هیچ سفارشی برای شما یافت نشد.", "info", TOAST_IDS.INFO);
//     } catch (e) {
//       console.error("❌ خطا در ارتباط با سرور:", e);
//       toast.error("❌ خطا در ارتباط با سرور.");
//     } finally {
//       setIsProcessing(false);
//     }
//   };

//   const handleAcceptAndShowMap = async () => {
//     if (!assignmentData && !activeRequest) return;

//     try {
//       // ✅ فقط اگر سفارش جدید باشه و هنوز اکسپت نشده باشه
//       if (assignmentData && !assignmentData.IsAccepted && !activeRequest) {
//         const result = await dispatch(acceptAssignment(assignmentData.Id));

//         // بررسی موفقیت
//         if (acceptAssignment.fulfilled.match(result)) {
//           showToastOnce("✅ بریم برای نصب سفارش", "success", TOAST_IDS.SUCCESS);
//         } else {
//           // اگر ارور برگشت خورد، پیام خطا نشون بده
//           throw new Error(result.payload || "خطا در قبول سفارش");
//         }
//       } else if (activeRequest) {
//         // اگر سفارش فعال هست، فقط پیام مسیریابی نشون بده
//         showToastOnce("✅ بریم برای نصب سفارش", "success", TOAST_IDS.SUCCESS);
//       }

//       let currentUserLocation = userCurrentLocation;
//       if (!currentUserLocation) {
//         try {
//           currentUserLocation = await getUserLocation();
//           setUserCurrentLocation(currentUserLocation);
//         } catch (error) {
//           console.error("خطا در دریافت موقعیت:", error);
//           currentUserLocation = coords;
//         }
//       }

//       // ✅ اضافه کردن console.log برای دیباگ
//       console.log("🔍 Debug Info:");
//       console.log("assignmentData:", assignmentData);
//       console.log("activeRequest:", activeRequest);
//       console.log("currentUserLocation:", currentUserLocation);
//       console.log("coords:", coords);

//       setModalOpen(false);
//       setShowMapModal(true);
//     } catch (error) {
//       console.error("خطا در قبول سفارش:", error);
//       showToastOnce("❌ " + error.message, "error", TOAST_IDS.ERROR);
//     }
//   };

//   const navLinks = () => {
//     const loc = assignmentData?.Request?.Location;
//     const origin = userCurrentLocation; // استفاده از موقعیت ذخیره شده

//     return {
//       google: `https://www.google.com/maps/dir/${origin?.lat},${origin?.lng}/${loc?.Latitude},${loc?.Longitude}`,
//       neshan: `https://neshan.org/maps/route/from/${origin?.lat},${origin?.lng}/to/${loc?.Latitude},${loc?.Longitude}`,
//     };
//   };

//   // دریافت موقعیت فعلی در ابتدا
//   useEffect(() => {
//     handleGetCurrentLocation();
//   }, []);

//   return (
//     <div className="flex flex-col items-center mt-2 px-4 w-full mx-auto">
//       {/* نقشه */}
//       <div className="w-full mb-6">
//         <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200">
//           <div className="h-72 relative">
//             <MapContainer
//               center={mapPosition}
//               zoom={15}
//               style={{ height: "100%", width: "100%" }}
//               className="z-0"
//             >
//               <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
//               <LocationMarker
//                 position={coords ? [coords.lat, coords.lng] : mapPosition}
//                 onLocationSelect={handleMapLocationSelect}
//               />
//             </MapContainer>

//             {/* دکمه موقعیت فعلی روی نقشه */}
//             <button
//               onClick={handleGetCurrentLocation}
//               disabled={gettingLocation}
//               className={`absolute top-4 left-4 z-10 px-3 py-2 rounded-full text-white font-medium transition-all duration-200 flex items-center gap-2 shadow-lg ${
//                 gettingLocation
//                   ? "bg-gray-500 cursor-not-allowed"
//                   : "bg-blue-500 hover:bg-blue-600 hover:scale-105"
//               }`}
//             >
//               <FaLocationArrow
//                 className={gettingLocation ? "animate-spin" : ""}
//               />
//               {gettingLocation ? "..." : "GPS"}
//             </button>
//           </div>

//           <div className="p-4 bg-gradient-to-r from-gray-50 to-gray-100 border-t">
//             <div className="flex justify-between items-center">
//               <div className="flex-1">
//                 {coords ? (
//                   <div className="text-sm">
//                     <div className="flex items-center gap-2 mb-1">
//                       <div
//                         className={`w-3 h-3 rounded-full ${
//                           coords.source === "browser"
//                             ? "bg-green-500"
//                             : coords.source === "manual"
//                             ? "bg-blue-500"
//                             : "bg-yellow-500"
//                         }`}
//                       ></div>
//                       <p className="text-gray-700 font-semibold">
//                         موقعیت تأیید شده (
//                         {coords.source === "manual"
//                           ? "دستی"
//                           : coords.source === "browser"
//                           ? "GPS"
//                           : "IP"}
//                         )
//                       </p>
//                     </div>
//                     <p className="text-gray-600 font-mono text-xs">
//                       {coords.lat.toFixed(6)}, {coords.lng.toFixed(6)}
//                     </p>
//                   </div>
//                 ) : (
//                   <div className="text-sm text-gray-500 flex items-center gap-2">
//                     <div className="w-3 h-3 rounded-full bg-gray-400 animate-pulse"></div>
//                     در حال دریافت موقعیت...
//                   </div>
//                 )}
//               </div>

//               {coords && <div className="text-green-600 text-2xl">✓</div>}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* منطقه اصلی عمل */}
//       <div className="w-full max-w-7xl mx-auto">
//         {/* دکمه اصلی */}
//         <div className="relative mb-6">
//           <button
//             onClick={handleGetAssignment}
//             disabled={loading || isProcessing || !coords}
//             className={`relative w-full h-20 flex items-center justify-center rounded-2xl text-white font-bold transition-all duration-200 text-lg ${
//               loading || isProcessing || !coords
//                 ? "bg-gray-400 cursor-not-allowed"
//                 : "bg-gradient-to-r from-green-400 to-green-600 shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
//             }`}
//           >
//             {!(loading || isProcessing) && coords && (
//               <div className="absolute inset-0 rounded-2xl bg-white/10 backdrop-blur-sm"></div>
//             )}
//             <div className="relative z-10 flex items-center gap-3">
//               {loading || isProcessing ? (
//                 <>
//                   <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
//                   <span>در حال دریافت سفارش...</span>
//                 </>
//               ) : !coords ? (
//                 <>
//                   <FaMapMarkerAlt />
//                   <span>لطفاً موقعیت خود را انتخاب کنید</span>
//                 </>
//               ) : (
//                 <>
//                   <FaPlay />
//                   <span>دریافت سفارش</span>
//                 </>
//               )}
//             </div>
//           </button>
//         </div>

//         {/* راهنمای وضعیت */}
//         <div className="text-center">
//           {loading || isProcessing ? (
//             <div className="flex items-center justify-center gap-2 text-blue-600">
//               <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
//               <div
//                 className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"
//                 style={{ animationDelay: "0.1s" }}
//               ></div>
//               <div
//                 className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"
//                 style={{ animationDelay: "0.2s" }}
//               ></div>
//             </div>
//           ) : !coords ? (
//             <p className="text-gray-600 text-sm">
//               برای شروع، ابتدا موقعیت خود را روی نقشه مشخص کنید
//             </p>
//           ) : (
//             <p className="text-green-600 text-sm font-medium">
//               آماده دریافت سفارش هستید! 🚀
//             </p>
//           )}
//         </div>
//       </div>

//       {error && <p className="text-red-500 mt-4">{error}</p>}

//       <AssignmentModal
//         isOpen={modalOpen}
//         onClose={() => {
//           setModalOpen(false);
//           //setActiveRequest(null);
//           // setAssignmentData(null);
//         }}
//         activeRequest={activeRequest}
//         assignmentData={assignmentData}
//         coords={coords}
//         userCurrentLocation={userCurrentLocation}
//         onAccept={handleAcceptAndShowMap}
//         navLinks={navLinks}
//       />

//       {showMapModal && userCurrentLocation && assignmentData && (
//         <>
//           {/* ✅ تست رندر شدن */}
//           <div className="fixed top-4 left-4 bg-red-500 text-white p-2 rounded z-50">
//             MapSelectorModal should render here!
//           </div>
//           <MapSelectorModal
//             destination={{
//               lat: assignmentData?.Request?.Location?.Latitude,
//               lng: assignmentData?.Request?.Location?.Longitude,
//             }}
//             origin={userCurrentLocation}
//             onClose={() => setShowMapModal(false)}
//           />
//         </>
//       )}

//       {/* ✅ اضافه کردن دیباگ اینفو
//       {process.env.NODE_ENV === 'development' && (
//         <div className="fixed bottom-4 right-4 bg-black text-white p-2 rounded text-xs z-50">
//           <p>showMapModal: {showMapModal ? '✅' : '❌'}</p>
//           <p>userCurrentLocation: {userCurrentLocation ? '✅' : '❌'}</p>
//           <p>assignmentData: {assignmentData ? '✅' : '❌'}</p>
//           <p>coords: {coords ? '✅' : '❌'}</p>
//         </div>
//       )} */}

//       {/* {showNeshanModal && (
//         <NeshanRouteModal
//           destination={{
//             lat: assignmentData?.Request?.Location?.Latitude,
//             lng: assignmentData?.Request?.Location?.Longitude,
//           }}
//           origin={userCurrentLocation} // ارسال موقعیت کاربر
//           onClose={() => setShowNeshanModal(false)}
//         />
//       )} */}
//     </div>
//   );
// };

// export default AssignmentFetcher;

import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FaPlay, FaMapMarkerAlt, FaLocationArrow } from "react-icons/fa";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L from "leaflet";
import { toast } from "react-toastify";
import { showToastOnce, TOAST_IDS } from "../../services/toastService";

import {
  fetchPendingAssignments,
  acceptAssignment,
} from "../../redux/slices/assignmentSlice";

import AssignmentModal from "./AssignmentModal";
import MapSelectorModal from "../../components/navigation/MapSelectorModal";
import NeshanRouteModal from "../../components/navigation/NeshanRouteModal";

import "leaflet/dist/leaflet.css";
import { accessToken } from "@neshan-maps-platform/mapbox-gl";

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

// کامپوننت مارکر قابل جابجایی
const LocationMarker = ({ position, onLocationSelect }) => {
  const [markerPosition, setMarkerPosition] = useState(position);

  const map = useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng;
      setMarkerPosition([lat, lng]);
      onLocationSelect({ lat, lng });
    },
  });

  useEffect(() => {
    if (position) {
      setMarkerPosition(position);
      map.flyTo(position, 15);
    }
  }, [position, map]);

  return markerPosition ? <Marker position={markerPosition} /> : null;
};

// کامپوننت نمایش اطلاعات سفارش فعال
const ActiveOrderDisplay = ({ activeRequest, onShowNavigation }) => {
  const location = activeRequest?.Request?.Location;
  
  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl shadow-xl border border-blue-200 overflow-hidden">
        {/* هدر */}
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">سفارش فعال شما</h2>
              <p className="text-blue-100">در حال انجام...</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
              <div className="w-6 h-6 bg-white rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* محتوای اصلی */}
        <div className="p-6 space-y-6">
          {/* اطلاعات مشتری */}
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              اطلاعات مشتری
            </h3>
            <div className="space-y-2 text-sm">
              <p><span className="text-gray-600">نام:</span> <span className="font-medium">{activeRequest?.Request?.Customer?.Name || 'نامشخص'}</span></p>
              <p><span className="text-gray-600">تلفن:</span> <span className="font-medium">{activeRequest?.Request?.Customer?.Phone || 'نامشخص'}</span></p>
            </div>
          </div>

          {/* آدرس */}
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <FaMapMarkerAlt className="text-red-500" />
              آدرس مقصد
            </h3>
            <p className="text-gray-700 leading-relaxed">
              {activeRequest?.Request?.Location?.Address || 'آدرس مشخص نشده'}
            </p>
            {location?.Latitude && location?.Longitude && (
              <p className="text-xs text-gray-500 mt-2 font-mono">
                {location.Latitude.toFixed(6)}, {location.Longitude.toFixed(6)}
              </p>
            )}
          </div>

          {/* جیره اطلاعات سفارش */}
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-800 mb-3">جزئیات سفارش</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-600">کد سفارش:</span>
                <p className="font-medium">{activeRequest?.Id || 'نامشخص'}</p>
              </div>
              <div>
                <span className="text-gray-600">نوع سفارش:</span>
                <p className="font-medium">{activeRequest?.Request?.Type || 'عادی'}</p>
              </div>
            </div>
          </div>

          {/* دکمه مسیریابی */}
          <div className="pt-4">
            <button
              onClick={onShowNavigation}
              className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3"
            >
              <FaLocationArrow />
              مسیریابی و شروع حرکت
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const AssignmentFetcher = () => {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.assignment || {});

  const [modalOpen, setModalOpen] = useState(false);
  const [showMapModal, setShowMapModal] = useState(false);
  const [showNeshanModal, setShowNeshanModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [gettingLocation, setGettingLocation] = useState(false);

  const [assignmentData, setAssignmentData] = useState(null);
  const [coords, setCoords] = useState(null);
  const [activeRequest, setActiveRequest] = useState(null);
  const [mapPosition, setMapPosition] = useState([35.6892, 51.389]); // مرکز تهران

  // ذخیره موقعیت کاربر برای استفاده در مسیریابی
  const [userCurrentLocation, setUserCurrentLocation] = useState(null);

  const getUserLocation = async () => {
    try {
      return await new Promise((resolve, reject) => {
        if (!navigator.geolocation)
          return reject(new Error("Geolocation not supported"));
        navigator.geolocation.getCurrentPosition(
          (pos) =>
            resolve({
              lat: pos.coords.latitude,
              lng: pos.coords.longitude,
              source: "browser",
            }),
          () => reject(new Error("Permission denied")),
          { timeout: 5000 }
        );
      });
    } catch {
      try {
        const res = await fetch("https://ipapi.co/json/");
        const data = await res.json();
        if (data.latitude && data.longitude) {
          showToastOnce(
            "موقعیت تقریبی با IP دریافت شد.",
            "warning",
            TOAST_IDS.SUCCESS
          );
          return { lat: data.latitude, lng: data.longitude, source: "ip" };
        }
        throw new Error("IP failed");
      } catch {
        throw new Error("موقعیت‌یابی ناموفق بود.");
      }
    }
  };

  const handleGetCurrentLocation = async () => {
    setGettingLocation(true);
    try {
      const position = await getUserLocation();
      setCoords(position);
      setUserCurrentLocation(position); // ذخیره موقعیت کاربر
      setMapPosition([position.lat, position.lng]);
      showToastOnce("موقعیت شما دریافت شد!", "success", TOAST_IDS.SUCCESS);
    } catch (error) {
      console.error("خطا در دریافت موقعیت:", error);
      showToastOnce(
        "نتوانستیم موقعیت شما را دریافت کنیم. لطفاً دستی انتخاب کنید.",
        "warning",
        TOAST_IDS.Warning
      );
    } finally {
      setGettingLocation(false);
    }
  };

  const handleMapLocationSelect = (location) => {
    const selectedLocation = {
      lat: location.lat,
      lng: location.lng,
      source: "manual",
    };
    setCoords(selectedLocation);
    setUserCurrentLocation(selectedLocation); // ذخیره موقعیت انتخاب شده
    showToastOnce("موقعیت انتخاب شد!", "success", TOAST_IDS.SUCCESS);
  };

  const handleGetAssignment = async () => {
    if (isProcessing) return;

    if (!coords) {
      showToastOnce(
        "لطفاً ابتدا موقعیت خود را انتخاب کنید.",
        "warning",
        TOAST_IDS.Warning
      );
      return;
    }

    setIsProcessing(true);

    try {
      const result = await dispatch(
        fetchPendingAssignments({
          currentLat: coords.lat,
          currentLng: coords.lng,
        })
      );

      const payload = result.payload;
      console.log("result pending", result.payload);

      if (!fetchPendingAssignments.fulfilled.match(result)) {
        showToastOnce(
          payload?.Message || "❌ دریافت سفارش ناموفق بود.",
          "error",
          TOAST_IDS.ERROR
        );
        return;
      }

      if (payload?.Message) {
        showToastOnce(payload.Message, "info", TOAST_IDS.INFO);
      }

      // حالت 1: سفارش فعال وجود دارد
      if (payload.HasActiveRequest && payload.ActiveRequest) {
        setActiveRequest(payload.ActiveRequest);
        // ✅ اینجا assignmentData رو از activeRequest پر میکنیم
        setAssignmentData(payload.ActiveRequest);
        setModalOpen(true);
        return;
      }

      // حالت 2: سفارش جدید وجود دارد
      if (payload.Assignment && payload.Assignment.Request) {
        const assignment = payload.Assignment;
        const location = assignment.Request?.Location;

        if (!location?.Latitude || !location?.Longitude) {
          toast.error("📌 مختصات سفارش ناقص است.");
          return;
        }

        const isOutOfTehran =
          location.Latitude < 35.4 ||
          location.Latitude > 35.9 ||
          location.Longitude < 51.1 ||
          location.Longitude > 51.6;

        if (isOutOfTehran) {
          showToastOnce(
            "⚠️ سفارش خارج از محدوده تهران است. لطفاً فیلترشکن را خاموش کنید.",
            "warning",
            TOAST_IDS.Warning
          );
          return;
        }

        setAssignmentData(assignment);
        setActiveRequest(null);
        setModalOpen(true);
        showToastOnce("✅ سفارش جدید دریافت شد!", "success", TOAST_IDS.SUCCESS);
        return;
      }

      // هیچ سفارشی موجود نیست
      showToastOnce("هیچ سفارشی برای شما یافت نشد.", "info", TOAST_IDS.INFO);
    } catch (e) {
      console.error("❌ خطا در ارتباط با سرور:", e);
      toast.error("❌ خطا در ارتباط با سرور.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleAcceptAndShowMap = async () => {
    if (!assignmentData && !activeRequest) return;

    try {
      // ✅ فقط اگر سفارش جدید باشه و هنوز اکسپت نشده باشه
      if (assignmentData && !assignmentData.IsAccepted && !activeRequest) {
        const result = await dispatch(acceptAssignment(assignmentData.Id));

        // بررسی موفقیت
        if (acceptAssignment.fulfilled.match(result)) {
          showToastOnce("✅ بریم برای نصب سفارش", "success", TOAST_IDS.SUCCESS);
        } else {
          // اگر ارور برگشت خورد، پیام خطا نشون بده
          throw new Error(result.payload || "خطا در قبول سفارش");
        }
      } else if (activeRequest) {
        // اگر سفارش فعال هست، فقط پیام مسیریابی نشون بده
        showToastOnce("✅ بریم برای نصب سفارش", "success", TOAST_IDS.SUCCESS);
      }

      let currentUserLocation = userCurrentLocation;
      if (!currentUserLocation) {
        try {
          currentUserLocation = await getUserLocation();
          setUserCurrentLocation(currentUserLocation);
        } catch (error) {
          console.error("خطا در دریافت موقعیت:", error);
          currentUserLocation = coords;
        }
      }

      setModalOpen(false);
      setShowMapModal(true);
    } catch (error) {
      console.error("خطا در قبول سفارش:", error);
      showToastOnce("❌ " + error.message, "error", TOAST_IDS.ERROR);
    }
  };

  // تابع برای نمایش مسیریابی از صفحه سفارش فعال
  const handleShowNavigationFromActiveOrder = async () => {
    let currentUserLocation = userCurrentLocation;
    if (!currentUserLocation) {
      try {
        currentUserLocation = await getUserLocation();
        setUserCurrentLocation(currentUserLocation);
      } catch (error) {
        console.error("خطا در دریافت موقعیت:", error);
        // اگر موقعیت نداریم، سعی میکنیم دوباره بگیریم
        await handleGetCurrentLocation();
        currentUserLocation = coords;
      }
    }

    if (currentUserLocation) {
      setShowMapModal(true);
    } else {
      showToastOnce("ابتدا موقعیت شما باید تعیین شود", "warning", TOAST_IDS.Warning);
    }
  };

  const navLinks = () => {
    const loc = assignmentData?.Request?.Location;
    const origin = userCurrentLocation; // استفاده از موقعیت ذخیره شده

    return {
      google: `https://www.google.com/maps/dir/${origin?.lat},${origin?.lng}/${loc?.Latitude},${loc?.Longitude}`,
      neshan: `https://neshan.org/maps/route/from/${origin?.lat},${origin?.lng}/to/${loc?.Latitude},${loc?.Longitude}`,
    };
  };

  // دریافت موقعیت فعلی در ابتدا فقط اگر سفارش فعال نداریم
  useEffect(() => {
    if (!activeRequest) {
      handleGetCurrentLocation();
    }
  }, [activeRequest]);

  // بررسی سفارش فعال در ابتدا
  useEffect(() => {
    const checkActiveOrder = async () => {
      try {
        // فقط یک بار برای چک کردن سفارش فعال
        const result = await dispatch(
          fetchPendingAssignments({
            currentLat: 35.6892, // موقعیت پیش‌فرض تهران
            currentLng: 51.389,
          })
        );

        const payload = result.payload;
        if (payload.HasActiveRequest && payload.ActiveRequest) {
          setActiveRequest(payload.ActiveRequest);
          setAssignmentData(payload.ActiveRequest);
        }
      } catch (error) {
        console.error("خطا در بررسی سفارش فعال:", error);
      }
    };

    checkActiveOrder();
  }, [dispatch]);

  return (
    <div className="flex flex-col items-center mt-2 px-4 w-full mx-auto">
      {/* اگر سفارش فعال داریم، فقط اطلاعات سفارش نشون بده */}
      {activeRequest ? (
        <ActiveOrderDisplay 
          activeRequest={activeRequest} 
          onShowNavigation={handleShowNavigationFromActiveOrder}
        />
      ) : (
        <>
          {/* نقشه - فقط وقتی سفارش فعال نداریم */}
          <div className="w-full mb-6">
            <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200">
              <div className="h-72 relative">
                <MapContainer
                  center={mapPosition}
                  zoom={15}
                  style={{ height: "100%", width: "100%" }}
                  className="z-0"
                >
                  <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                  <LocationMarker
                    position={coords ? [coords.lat, coords.lng] : mapPosition}
                    onLocationSelect={handleMapLocationSelect}
                  />
                </MapContainer>

                {/* دکمه موقعیت فعلی روی نقشه */}
                <button
                  onClick={handleGetCurrentLocation}
                  disabled={gettingLocation}
                  className={`absolute top-4 left-4 z-10 px-3 py-2 rounded-full text-white font-medium transition-all duration-200 flex items-center gap-2 shadow-lg ${
                    gettingLocation
                      ? "bg-gray-500 cursor-not-allowed"
                      : "bg-blue-500 hover:bg-blue-600 hover:scale-105"
                  }`}
                >
                  <FaLocationArrow
                    className={gettingLocation ? "animate-spin" : ""}
                  />
                  {gettingLocation ? "..." : "GPS"}
                </button>
              </div>

              <div className="p-4 bg-gradient-to-r from-gray-50 to-gray-100 border-t">
                <div className="flex justify-between items-center">
                  <div className="flex-1">
                    {coords ? (
                      <div className="text-sm">
                        <div className="flex items-center gap-2 mb-1">
                          <div
                            className={`w-3 h-3 rounded-full ${
                              coords.source === "browser"
                                ? "bg-green-500"
                                : coords.source === "manual"
                                ? "bg-blue-500"
                                : "bg-yellow-500"
                            }`}
                          ></div>
                          <p className="text-gray-700 font-semibold">
                            موقعیت تأیید شده (
                            {coords.source === "manual"
                              ? "دستی"
                              : coords.source === "browser"
                              ? "GPS"
                              : "IP"}
                            )
                          </p>
                        </div>
                        <p className="text-gray-600 font-mono text-xs">
                          {coords.lat.toFixed(6)}, {coords.lng.toFixed(6)}
                        </p>
                      </div>
                    ) : (
                      <div className="text-sm text-gray-500 flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-gray-400 animate-pulse"></div>
                        در حال دریافت موقعیت...
                      </div>
                    )}
                  </div>

                  {coords && <div className="text-green-600 text-2xl">✓</div>}
                </div>
              </div>
            </div>
          </div>

          {/* منطقه اصلی عمل - فقط وقتی سفارش فعال نداریم */}
          <div className="w-full max-w-7xl mx-auto">
            {/* دکمه اصلی */}
            <div className="relative mb-6">
              <button
                onClick={handleGetAssignment}
                disabled={loading || isProcessing || !coords}
                className={`relative w-full h-20 flex items-center justify-center rounded-2xl text-white font-bold transition-all duration-200 text-lg ${
                  loading || isProcessing || !coords
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-green-400 to-green-600 shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
                }`}
              >
                {!(loading || isProcessing) && coords && (
                  <div className="absolute inset-0 rounded-2xl bg-white/10 backdrop-blur-sm"></div>
                )}
                <div className="relative z-10 flex items-center gap-3">
                  {loading || isProcessing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>در حال دریافت سفارش...</span>
                    </>
                  ) : !coords ? (
                    <>
                      <FaMapMarkerAlt />
                      <span>لطفاً موقعیت خود را انتخاب کنید</span>
                    </>
                  ) : (
                    <>
                      <FaPlay />
                      <span>دریافت سفارش</span>
                    </>
                  )}
                </div>
              </button>
            </div>

            {/* راهنمای وضعیت */}
            <div className="text-center">
              {loading || isProcessing ? (
                <div className="flex items-center justify-center gap-2 text-blue-600">
                  <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
                  <div
                    className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"
                    style={{ animationDelay: "0.1s" }}
                  ></div>
                  <div
                    className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  ></div>
                </div>
              ) : !coords ? (
                <p className="text-gray-600 text-sm">
                  برای شروع، ابتدا موقعیت خود را روی نقشه مشخص کنید
                </p>
              ) : (
                <p className="text-green-600 text-sm font-medium">
                  آماده دریافت سفارش هستید! 🚀
                </p>
              )}
            </div>
          </div>
        </>
      )}

      {error && <p className="text-red-500 mt-4">{error}</p>}

      <AssignmentModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
        }}
        activeRequest={activeRequest}
        assignmentData={assignmentData}
        coords={coords}
        userCurrentLocation={userCurrentLocation}
        onAccept={handleAcceptAndShowMap}
        navLinks={navLinks}
      />

      {showMapModal && userCurrentLocation && assignmentData && (
        <MapSelectorModal
          destination={{
            lat: assignmentData?.Request?.Location?.Latitude,
            lng: assignmentData?.Request?.Location?.Longitude,
          }}
          origin={userCurrentLocation}
          onClose={() => setShowMapModal(false)}
        />
      )}
    </div>
  );
};

export default AssignmentFetcher;