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
      className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center p-0"
      style={{
        paddingBottom: `calc(var(--bottom-nav-height))`,
      }}
    >
      <div
        className="bg-white w-full max-w-2xl rounded-t-2xl shadow-xl max-h-[85vh] flex flex-col animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-t-2xl p-3 relative overflow-hidden">
          <div className="flex items-center justify-between relative">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                <svg
                  className="w-4 h-4 text-white"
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
              <h2 className="text-white font-bold text-base">مسیریابی</h2>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all duration-200"
            >
              <svg
                className="w-4 h-4"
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

        {/* Content */}
        <div className="p-4 space-y-3 max-h-[calc(85vh-56px)] overflow-y-auto">
          {/* Map */}
          <div className="relative rounded-2xl overflow-hidden shadow-lg border-2 border-slate-100">
            <div className="absolute top-2 left-2 z-10 bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1.5 shadow-md">
              <div className="space-y-1">
                {origin && origin.lat && origin.lng && (
                  <div className="flex items-center gap-2 text-xs">
                    <div className="w-2.5 h-2.5 bg-gradient-to-br from-emerald-500 to-green-600 rounded-full animate-pulse" />
                    <span className="text-slate-700 font-medium">مبدا</span>
                  </div>
                )}
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-2.5 h-2.5 bg-gradient-to-br from-red-500 to-pink-600 rounded-full" />
                  <span className="text-slate-700 font-medium">مقصد</span>
                </div>
              </div>
            </div>

            <MapContainer
              center={mapCenter}
              zoom={origin && origin.lat && origin.lng ? 13 : 15}
              style={{ height: "220px" }}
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
                    weight: 4,
                    opacity: 0.7,
                    dashArray: "10, 5",
                    lineCap: "round",
                  }}
                />
              )}
            </MapContainer>
          </div>

          {/* Navigation Apps */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-md">
                <svg
                  className="w-3.5 h-3.5 text-white"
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
              <h3 className="text-base font-bold text-slate-800">
                انتخاب اپلیکیشن
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {/* Google Maps */}
              <button
                onClick={openGoogleMaps}
                disabled={isLoading}
                className="group relative overflow-hidden p-3 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-200 hover:from-blue-100 hover:to-indigo-100 transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="flex flex-col items-center gap-2 relative">
                  <div className="w-11 h-11 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-md">
                    <svg
                      className="w-5 h-5 text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                  </div>
                  <div className="text-center">
                    <p className="font-bold text-blue-800 text-sm">گوگل مپ</p>
                    <p className="text-xs text-blue-600 opacity-70">Google Maps</p>
                  </div>
                </div>
              </button>

              {/* Neshan */}
              <button
                onClick={openNeshan}
                disabled={isLoading}
                className="group relative overflow-hidden p-3 bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl border border-purple-200 hover:from-purple-100 hover:to-violet-100 transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="flex flex-col items-center gap-2 relative">
                  <div className="w-11 h-11 bg-gradient-to-br from-purple-500 to-violet-600 rounded-xl flex items-center justify-center shadow-md">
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
                        d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                      ></path>
                    </svg>
                  </div>
                  <div className="text-center">
                    <p className="font-bold text-purple-800 text-sm">نشان</p>
                    <p className="text-xs text-purple-600 opacity-70">Neshan</p>
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Status Message */}
          {statusMessage && (
            <div className="relative overflow-hidden p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200 shadow-sm">
              <div className="flex items-center gap-3 relative">
                <div className="w-7 h-7 bg-blue-500 rounded-full flex items-center justify-center shadow-md flex-shrink-0">
                  <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                </div>
                <div>
                  <p className="text-blue-800 font-semibold text-sm">
                    {statusMessage}
                  </p>
                </div>
              </div>
            </div>
          )}      
        </div>
      </div>

      {/* Loading Overlay */}
      {isLoading && (
        <div className="absolute inset-0 bg-black/20 backdrop-blur-sm rounded-2xl flex items-center justify-center z-10">
          <div className="bg-white rounded-xl p-4 shadow-xl">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 border-3 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-slate-700 font-medium text-sm">
                در حال باز کردن...
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MapSelectorModal;