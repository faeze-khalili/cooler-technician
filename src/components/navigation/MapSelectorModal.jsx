import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Polyline } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Capacitor } from "@capacitor/core";
import { Device } from "@capacitor/device";
import { App } from "@capacitor/app";

// تنظیم آیکن‌های Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

// آیکون مقصد با گرادیانت قرمز
const destinationIcon = new L.Icon({
  iconUrl:
    "data:image/svg+xml;base64," +
    btoa(`
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">
      <defs>
        <linearGradient id="redGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#ef4444;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#dc2626;stop-opacity:1" />
        </linearGradient>
        <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#000000" flood-opacity="0.3"/>
        </filter>
      </defs>
      <circle cx="20" cy="20" r="16" fill="url(#redGradient)" stroke="#fff" stroke-width="3" filter="url(#shadow)"/>
      <polygon points="20,8 14,24 20,22 26,24" fill="#fff"/>
    </svg>
  `),
  iconSize: [40, 40],
  iconAnchor: [20, 20],
});

// آیکون مبدا با گرادیانت سبز
const originIcon = new L.Icon({
  iconUrl:
    "data:image/svg+xml;base64," +
    btoa(`
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">
      <defs>
        <linearGradient id="greenGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#10b981;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#059669;stop-opacity:1" />
        </linearGradient>
        <filter id="shadowGreen" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#000000" flood-opacity="0.3"/>
        </filter>
      </defs>
      <circle cx="20" cy="20" r="16" fill="url(#greenGradient)" stroke="#fff" stroke-width="3" filter="url(#shadowGreen)"/>
      <circle cx="20" cy="20" r="10" fill="#fff"/>
      <circle cx="20" cy="20" r="5" fill="url(#greenGradient)"/>
    </svg>
  `),
  iconSize: [40, 40],
  iconAnchor: [20, 20],
});

const MapSelectorModal = ({ destination, origin, onClose, onNeshanClick }) => {
  const [statusMessage, setStatusMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [deviceInfo, setDeviceInfo] = useState({});
  const [isNativeApp, setIsNativeApp] = useState(false);

  useEffect(() => {
    const initDeviceInfo = async () => {
      const isNative = Capacitor.isNativePlatform();
      setIsNativeApp(isNative);

      if (isNative) {
        try {
          const info = await Device.getInfo();
          setDeviceInfo(info);
        } catch (error) {
          console.error("Error getting device info:", error);
        }
      } else {
        // برای وب، اطلاعات از user agent
        setDeviceInfo({
          platform: /Android/i.test(navigator.userAgent)
            ? "android"
            : /iPhone|iPad|iPod/i.test(navigator.userAgent)
            ? "ios"
            : "web",
          operatingSystem: navigator.platform,
        });
      }
    };

    initDeviceInfo();
  }, []);

  // چک کردن اینکه destination معتبر باشه
  if (!destination || !destination.lat || !destination.lng) {
    return null;
  }

  const isAndroid = deviceInfo.platform === "android";
  const isIOS = deviceInfo.platform === "ios";
  const isMobile = isAndroid || isIOS;

  // محاسبه مرکز نقشه
  const mapCenter =
    origin && origin.lat && origin.lng
      ? [(origin.lat + destination.lat) / 2, (origin.lng + destination.lng) / 2]
      : [destination.lat, destination.lng];

  // تابع باز کردن اپ در Native App
  const openNativeApp = async (appId, fallbackUrl) => {
    setIsLoading(true);

    try {
      if (isNativeApp) {
        // سعی در باز کردن اپ با App plugin
        await App.openUrl({ url: fallbackUrl });
      } else {
        // در مرورگر از Browser plugin استفاده کن
        await Browser.open({ url: fallbackUrl });
      }
    } catch (error) {
      console.error("Error opening app:", error);
      // Fallback به روش سنتی
      if (isNativeApp) {
        window.open(fallbackUrl, "_system");
      } else {
        window.open(fallbackUrl, "_blank");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const openGoogleMaps = async () => {
    const { lat, lng } = destination;
    let url;

    if (origin && origin.lat && origin.lng) {
      if (isAndroid) {
        url = `https://maps.google.com/maps?saddr=${origin.lat},${origin.lng}&daddr=${lat},${lng}&directionsmode=driving`;
      } else if (isIOS) {
        url = `comgooglemaps://?saddr=${origin.lat},${origin.lng}&daddr=${lat},${lng}&directionsmode=driving`;
      } else {
        url = `https://www.google.com/maps/dir/${origin.lat},${origin.lng}/${lat},${lng}`;
      }
    } else {
      if (isAndroid) {
        url = `https://maps.google.com/maps?daddr=${lat},${lng}&directionsmode=driving`;
      } else if (isIOS) {
        url = `comgooglemaps://?daddr=${lat},${lng}&directionsmode=driving`;
      } else {
        url = `https://www.google.com/maps/dir//${lat},${lng}`;
      }
    }

    setStatusMessage("در حال باز کردن گوگل مپ...");
    await openNativeApp("com.google.android.apps.maps", url);
  };

  const openNeshan = async () => {
    const { lat, lng } = destination;
    let url;

    if (origin && origin.lat && origin.lng) {
      url = `https://nshn.ir?origin=${origin.lat},${origin.lng}&destination=${lat},${lng}&vehicle=d`;
    } else {
      url = `https://nshn.ir/?lat=${lat}&lng=${lng}`;
    }

    setStatusMessage("در حال باز کردن نشان...");

    if (onNeshanClick && !isNativeApp) {
      onNeshanClick();
    } else {
      await openNativeApp("org.rajman.neshan", url);
    }
  };

  const openAppleMaps = async () => {
    if (isIOS) {
      const { lat, lng } = destination;
      let url;

      if (origin && origin.lat && origin.lng) {
        url = `maps://?saddr=${origin.lat},${origin.lng}&daddr=${lat},${lng}`;
      } else {
        url = `maps://?daddr=${lat},${lng}`;
      }

      setStatusMessage("در حال باز کردن اپل مپ...");
      await openNativeApp("com.apple.Maps", url);
    } else {
      setStatusMessage("اپل مپ فقط برای iOS در دسترس است");
    }
  };

  // بازت پیام وضعیت بعد از 3 ثانیه
  useEffect(() => {
    if (statusMessage) {
      const timer = setTimeout(() => {
        setStatusMessage("");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [statusMessage]);

  return (
    <div
        className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-0 "
      style={{
        paddingBottom: `calc(var(--bottom-nav-height, 64px) + env(safe-area-inset-bottom))`,
      }}
    >
      <div
          className="bg-white w-full max-w-2xl rounded-t-3xl shadow-2xl max-h-[90vh] flex flex-col animate-slide-up"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxHeight: `calc(100vh - (var(--bottom-nav-height, 64px) + env(safe-area-inset-bottom)))`,
        }}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-t-2xl p-2 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20"></div>
          <div className="flex items-center justify-between relative">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-1.447-.894L15 4m0 13V4m-6 3l6-3"
                  ></path>
                </svg>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={onClose}
                className="w-10 h-10 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all duration-200 hover:scale-110"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  ></path>
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[calc(95vh-120px)] overflow-y-auto">
          {/* Map */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-200">
            <div className="absolute top-4 left-4 z-10 bg-white/95 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-xl border border-slate-200">
              <div className="space-y-2">
                {origin && origin.lat && origin.lng && (
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-4 h-4 bg-gradient-to-br from-emerald-500 to-green-600 rounded-full shadow-sm animate-pulse" />
                    <span className="text-slate-700 font-semibold">مبدا</span>
                  </div>
                )}
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-4 h-4 bg-gradient-to-br from-red-500 to-pink-600 rounded-full shadow-sm" />
                  <span className="text-slate-700 font-semibold">مقصد</span>
                </div>
              </div>
            </div>

            <MapContainer
              center={mapCenter}
              zoom={origin && origin.lat && origin.lng ? 13 : 15}
              style={{ height: "400px" }}
              className="z-0"
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution="&copy; OpenStreetMap"
              />

              {origin && origin.lat && origin.lng && (
                <Marker position={[origin.lat, origin.lng]} icon={originIcon} />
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
                    weight: 6,
                    opacity: 0.8,
                    dashArray: "15, 10",
                    lineCap: "round",
                  }}
                />
              )}
            </MapContainer>
          </div>

          {/* Navigation Apps */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-1.447-.894L15 4m0 13V4m-6 3l6-3"
                  ></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-800">
                اپلیکیشن‌های مسیریابی
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Google Maps */}
              <button
                onClick={openGoogleMaps}
                disabled={isLoading}
                className="group relative overflow-hidden p-6 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-3xl border-2 border-blue-200 hover:from-blue-100 hover:to-indigo-200 transition-all duration-300 hover:shadow-xl hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/10 rounded-full -mr-10 -mt-10 group-hover:bg-blue-500/20 transition-colors duration-300" />
                <div className="flex items-center gap-4 relative">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-xl group-hover:shadow-2xl transition-all duration-300 group-hover:scale-110">
                    <svg
                      className="w-7 h-7 text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                  </div>
                  <div className="text-right flex-1">
                    <p className="font-bold text-blue-800 text-lg">گوگل مپ</p>
                    <p className="text-sm text-blue-600 opacity-80">
                      Google Maps
                    </p>
                    <p className="text-xs text-blue-500 mt-1">محبوب‌ترین</p>
                  </div>
                </div>
                <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <svg
                    className="w-5 h-5 text-blue-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    ></path>
                  </svg>
                </div>
              </button>

              {/* Neshan */}
              <button
                onClick={openNeshan}
                disabled={isLoading}
                className="group relative overflow-hidden p-6 bg-gradient-to-br from-purple-50 to-violet-100 rounded-3xl border-2 border-purple-200 hover:from-purple-100 hover:to-violet-200 transition-all duration-300 hover:shadow-xl hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="absolute top-0 right-0 w-20 h-20 bg-purple-500/10 rounded-full -mr-10 -mt-10 group-hover:bg-purple-500/20 transition-colors duration-300" />
                <div className="flex items-center gap-4 relative">
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-violet-600 rounded-2xl flex items-center justify-center shadow-xl group-hover:shadow-2xl transition-all duration-300 group-hover:scale-110">
                    <svg
                      className="w-7 h-7 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                      ></path>
                    </svg>
                  </div>
                  <div className="text-right flex-1">
                    <p className="font-bold text-purple-800 text-lg">نشان</p>
                    <p className="text-sm text-purple-600 opacity-80">Neshan</p>
                    <p className="text-xs text-purple-500 mt-1">ایرانی</p>
                  </div>
                </div>
                <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <svg
                    className="w-5 h-5 text-purple-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    ></path>
                  </svg>
                </div>
              </button>
            </div>
          </div>

          {/* Status Message */}
          {statusMessage && (
            <div className="relative overflow-hidden p-5 bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 rounded-3xl border-2 border-blue-200/50 shadow-lg">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-indigo-500/5 to-purple-500/5" />
              <div className="flex items-center gap-4 relative">
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                </div>
                <div>
                  <p className="text-blue-800 font-semibold text-lg">
                    {statusMessage}
                  </p>
                  <p className="text-blue-600 text-sm">لطفاً صبر کنید...</p>
                </div>
              </div>
            </div>
          )}

          {/* Tips & Info */}
          <div className="relative overflow-hidden p-6 bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 rounded-3xl border-2 border-emerald-200/50 shadow-lg">
            <div className="absolute top-0 left-0 w-32 h-32 bg-emerald-500/10 rounded-full -ml-16 -mt-16" />
            <div className="relative">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    ></path>
                  </svg>
                </div>
                <h4 className="text-lg font-bold text-emerald-800">نکات مهم</h4>
              </div>
              <div className="space-y-3 text-sm text-emerald-700">
                <div className="flex items-start gap-3">
                  <svg
                    className="w-4 h-4 text-emerald-600 mt-1 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    ></path>
                  </svg>
                  <p>
                    {origin && origin.lat && origin.lng
                      ? "مسیر از موقعیت مبدا به مقصد محاسبه می‌شود"
                      : "موقعیت فعلی شما توسط اپلیکیشن مسیریابی تشخیص داده می‌شود"}
                  </p>
                </div>
                {isNativeApp && (
                  <div className="flex items-start gap-3">
                    <svg
                      className="w-4 h-4 text-emerald-600 mt-1 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                      ></path>
                    </svg>
                    <p>
                      در اپلیکیشن native، اپ‌های مسیریابی مستقیماً باز می‌شوند
                    </p>
                  </div>
                )}
                <div className="flex items-start gap-3">
                  <svg
                    className="w-4 h-4 text-emerald-600 mt-1 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    ></path>
                  </svg>
                  <p>اگر اپ نصب نباشد، به نسخه وب هدایت می‌شوید</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Loading Overlay */}
      {isLoading && (
        <div className="absolute inset-0 bg-black/20 backdrop-blur-sm rounded-3xl flex items-center justify-center z-10">
          <div className="bg-white rounded-2xl p-6 shadow-2xl">
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-slate-700 font-medium">
                در حال باز کردن اپلیکیشن...
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Animation Styles */}
      <style jsx>{`
        @keyframes modal-in {
          from {
            opacity: 0;
            transform: scale(0.95) translateY(-10px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .animate-modal-in {
          animation: modal-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default MapSelectorModal;
