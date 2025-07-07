import React, { useState, useEffect } from "react";
import { FiX, FiMap, FiAlertCircle, FiSmartphone } from "react-icons/fi";
import { FaMapMarkerAlt, FaRoute, FaGooglePlay, FaApple } from "react-icons/fa";

const MapSelectorModal = ({ destination, onClose }) => {
  // تشخیص پلتفرم دقیق‌تر
  const userAgent = navigator.userAgent;
  const isAndroid = /Android/i.test(userAgent);
  const isIOS = /iPhone|iPad|iPod/i.test(userAgent);
  const isMobile = isAndroid || isIOS;
  const isDesktop = !isMobile;

  const [currentPos, setCurrentPos] = useState(null);
  const [error, setError] = useState(null);
  const [debugInfo, setDebugInfo] = useState("");
  const [manualLocationMode, setManualLocationMode] = useState(false);
  const [gpsAttempted, setGpsAttempted] = useState(false);
  const [isGpsLoading, setIsGpsLoading] = useState(false);

  // تابع برای تلاش GPS
  const attemptGPS = () => {
    setIsGpsLoading(true);
    setError(null);
    setDebugInfo("در حال دریافت موقعیت GPS...");
    
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCurrentPos({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
        setError(null);
        setManualLocationMode(false); // اینجا مهمه - manual mode رو خاموش کن
        setDebugInfo("موقعیت GPS با موفقیت دریافت شد ✅");
        setIsGpsLoading(false);
      },
      (err) => {
        setError("⛔ دسترسی به مکان فعلی ممکن نیست.");
        setDebugInfo("GPS کار نکرد - می‌تونید موقعیت دستی انتخاب کنید");
        setIsGpsLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 60000
      }
    );
  };

  // اولین تلاش GPS
  useEffect(() => {
    if (!gpsAttempted && !manualLocationMode) {
      setGpsAttempted(true);
      attemptGPS();
    }
  }, [gpsAttempted, manualLocationMode]);

  // تابع برای فعال کردن حالت انتخاب دستی
  const enableManualLocation = () => {
    setManualLocationMode(true);
    setError(null);
    setCurrentPos(null); // موقعیت قبلی رو پاک کن
    setDebugInfo("روی نقشه کلیک کنید تا موقعیت انتخاب شود");
  };

  // تابع برای تلاش مجدد GPS
  const retryGPS = () => {
    setManualLocationMode(false);
    setCurrentPos(null);
    setGpsAttempted(false); // این خط مهمه
    setError(null);
    setDebugInfo("");
  };

  // تابع برای انتخاب موقعیت دستی
  const handleManualLocationSelect = (lat, lng) => {
    if (manualLocationMode) {
      setCurrentPos({ lat, lng });
      setError(null);
      setDebugInfo("موقعیت دستی انتخاب شد ✅");
    }
  };

  // Helper function برای تست اینکه آیا اپ نصب هست یا نه
  const tryOpenApp = (url, fallbackUrl, appName) => {
    return new Promise((resolve) => {
      const startTime = Date.now();
      const iframe = document.createElement('iframe');
      iframe.style.display = 'none';
      iframe.src = url;
      document.body.appendChild(iframe);

      setTimeout(() => {
        document.body.removeChild(iframe);
        const endTime = Date.now();
        
        if (endTime - startTime < 2000) {
          setDebugInfo(`${appName} باز نشد، در حال باز کردن ${fallbackUrl ? 'نسخه وب' : 'استور'}`);
          if (fallbackUrl) {
            window.open(fallbackUrl, '_blank');
          }
          resolve(false);
        } else {
          setDebugInfo(`${appName} با موفقیت باز شد`);
          resolve(true);
        }
      }, 2500);
    });
  };

  // گوگل مپ
  const handleGoogleMapsClick = () => {
    if (!currentPos) return;
    
    const { lat, lng } = currentPos;
    const dLat = destination.lat;
    const dLng = destination.lng;

    if (isAndroid) {
      const intentUrl = `intent://maps.google.com/maps?daddr=${dLat},${dLng}&saddr=${lat},${lng}#Intent;scheme=https;package=com.google.android.apps.maps;end;`;
      const fallbackUrl = `https://www.google.com/maps/dir/${lat},${lng}/${dLat},${dLng}`;
      
      tryOpenApp(intentUrl, fallbackUrl, "گوگل مپ");
    } else if (isIOS) {
      const appUrl = `comgooglemaps://?daddr=${dLat},${dLng}&saddr=${lat},${lng}&directionsmode=driving`;
      const fallbackUrl = `https://www.google.com/maps/dir/${lat},${lng}/${dLat},${dLng}`;
      
      tryOpenApp(appUrl, fallbackUrl, "گوگل مپ");
    } else {
      const webUrl = `https://www.google.com/maps/dir/${lat},${lng}/${dLat},${dLng}`;
      window.open(webUrl, '_blank');
      setDebugInfo("گوگل مپ وب باز شد");
    }
  };

  // نشان
  const handleNeshanClick = () => {
    if (!currentPos) return;
    
    const { lat, lng } = currentPos;
    const dLat = destination.lat;
    const dLng = destination.lng;

    if (isAndroid) {
      const neshanUrls = [
        `neshan://route?origin=${lat},${lng}&destination=${dLat},${dLng}`,
        `neshan://routing?slat=${lat}&slng=${lng}&dlat=${dLat}&dlng=${dLng}`,
        `intent://route?origin=${lat},${lng}&destination=${dLat},${dLng}#Intent;scheme=neshan;package=org.rajman.neshan;end;`
      ];
      
      const fallbackUrl = `https://web.neshan.org/maps/@${dLat},${dLng},15z`;
      
      tryOpenApp(neshanUrls[0], fallbackUrl, "نشان");
    } else if (isIOS) {
      const appUrl = `neshan://route?origin=${lat},${lng}&destination=${dLat},${dLng}`;
      const fallbackUrl = `https://web.neshan.org/maps/@${dLat},${dLng},15z`;
      
      tryOpenApp(appUrl, fallbackUrl, "نشان");
    } else {
      const webUrl = `https://web.neshan.org/maps/@${dLat},${dLng},15z`;
      window.open(webUrl, '_blank');
      setDebugInfo("نشان وب باز شد");
    }
  };

  // بلد
  const handleBaladClick = () => {
    if (!currentPos) return;
    
    const { lat, lng } = currentPos;
    const dLat = destination.lat;
    const dLng = destination.lng;

    if (isAndroid) {
      const intentUrl = `intent://route?origin=${lat},${lng}&destination=${dLat},${dLng}#Intent;scheme=balad;package=ir.map.balad;end;`;
      const playStoreUrl = `https://play.google.com/store/apps/details?id=ir.map.balad`;
      
      tryOpenApp(intentUrl, playStoreUrl, "بلد");
    } else if (isIOS) {
      const appUrl = `balad://route?origin=${lat},${lng}&destination=${dLat},${dLng}`;
      const appStoreUrl = `https://apps.apple.com/ir/app/balad/id1039484597`;
      
      tryOpenApp(appUrl, appStoreUrl, "بلد");
    } else {
      setDebugInfo("بلد فقط برای موبایل در دسترس است");
      alert("بلد فقط برای موبایل در دسترس است");
    }
  };

  // ویز
  const handleWazeClick = () => {
    if (!currentPos) return;
    
    const { lat, lng } = currentPos;
    const dLat = destination.lat;
    const dLng = destination.lng;

    if (isAndroid) {
      const intentUrl = `intent://maps.google.com/maps?daddr=${dLat},${dLng}&saddr=${lat},${lng}#Intent;scheme=https;package=com.waze;end;`;
      const fallbackUrl = `https://www.waze.com/ul?ll=${dLat}%2C${dLng}&navigate=yes`;
      
      tryOpenApp(intentUrl, fallbackUrl, "ویز");
    } else if (isIOS) {
      const appUrl = `waze://?ll=${dLat},${dLng}&navigate=yes`;
      const fallbackUrl = `https://www.waze.com/ul?ll=${dLat}%2C${dLng}&navigate=yes`;
      
      tryOpenApp(appUrl, fallbackUrl, "ویز");
    } else {
      const webUrl = `https://www.waze.com/ul?ll=${dLat}%2C${dLng}&navigate=yes`;
      window.open(webUrl, '_blank');
      setDebugInfo("ویز وب باز شد");
    }
  };

  // تست کامپوننت - مقصد فرضی
  const testDestination = destination || { lat: 35.6892, lng: 51.3890 }; // تهران

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="relative bg-white p-6 rounded-2xl w-full max-w-md shadow-xl space-y-5 max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-red-500 transition"
        >
          <FiX size={22} />
        </button>

        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold flex items-center gap-2 text-gray-800">
            <FaMapMarkerAlt className="text-green-600" /> مسیریابی
          </h2>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <FiSmartphone />
            {isAndroid && "Android"}
            {isIOS && "iOS"}
            {isDesktop && "Desktop"}
          </div>
        </div>

        {/* نمایش وضعیت */}
        {isGpsLoading && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="text-sm text-blue-800 flex items-center gap-2">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
              در حال دریافت موقعیت GPS...
            </p>
          </div>
        )}

        {error ? (
          <div className="space-y-3">
            <div className="text-red-600 text-sm flex items-center gap-2 bg-red-50 border border-red-200 p-3 rounded-md">
              <FiAlertCircle /> {error}
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={enableManualLocation}
                className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-all duration-200"
              >
                <FiMap size={16} />
                انتخاب دستی موقعیت
              </button>
              <button
                onClick={retryGPS}
                className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-green-600 hover:bg-green-700 text-white text-sm font-medium transition-all duration-200"
              >
                <FiAlertCircle size={16} />
                تلاش مجدد GPS
              </button>
            </div>
          </div>
        ) : currentPos ? (
          <div className="space-y-3">
            {manualLocationMode && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-sm text-blue-800 flex items-center gap-2">
                  <FiMap size={16} />
                  <strong>حالت انتخاب دستی:</strong> روی نقشه کلیک کنید
                </p>
              </div>
            )}
            
            {/* نقشه ساده برای نمایش */}
            <div className="h-64 w-full rounded-xl overflow-hidden border shadow bg-gray-100 flex flex-col items-center justify-center">
              <div className="text-center space-y-2">
                <FaMapMarkerAlt size={32} className="text-green-600 mx-auto" />
                <p className="text-sm text-gray-600">
                  📍 موقعیت شما: {currentPos.lat.toFixed(4)}, {currentPos.lng.toFixed(4)}
                </p>
                <p className="text-sm text-gray-600">
                  🏁 مقصد: {testDestination.lat.toFixed(4)}, {testDestination.lng.toFixed(4)}
                </p>
                {manualLocationMode && (
                  <div className="mt-4 space-y-2">
                    <p className="text-xs text-blue-600">برای تست انتخاب دستی:</p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleManualLocationSelect(35.7219, 51.3347)}
                        className="text-xs bg-blue-500 text-white px-2 py-1 rounded"
                      >
                        میدان آزادی
                      </button>
                      <button
                        onClick={() => handleManualLocationSelect(35.6892, 51.3890)}
                        className="text-xs bg-blue-500 text-white px-2 py-1 rounded"
                      >
                        میدان انقلاب
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* دکمه تغییر به GPS اگر در حالت دستی هستیم */}
            {manualLocationMode && (
              <button
                onClick={retryGPS}
                className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-green-600 hover:bg-green-700 text-white text-sm font-medium transition-all duration-200"
              >
                <FiAlertCircle size={16} />
                بازگشت به GPS
              </button>
            )}
          </div>
        ) : !isGpsLoading && (
          <div className="space-y-3">
            <p className="text-center text-gray-500">
              برای شروع، موقعیت خود را انتخاب کنید
            </p>
            
            <div className="flex gap-2">
              <button
                onClick={retryGPS}
                className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-green-600 hover:bg-green-700 text-white text-sm font-medium transition-all duration-200"
              >
                <FiAlertCircle size={16} />
                GPS
              </button>
              <button
                onClick={enableManualLocation}
                className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-all duration-200"
              >
                <FiMap size={16} />
                انتخاب دستی
              </button>
            </div>
          </div>
        )}

        <div className="flex flex-col gap-3 mt-4">
          {/* گوگل مپ */}
          <button
            onClick={handleGoogleMapsClick}
            disabled={!currentPos}
            className={`flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-semibold shadow transition-all duration-200 ${
              currentPos 
                ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer' 
                : 'bg-gray-400 text-gray-200 cursor-not-allowed'
            }`}
          >
            <FiMap size={18} />
            گوگل مپ
            {isAndroid && <FaGooglePlay size={14} className="text-green-400" />}
            {isIOS && <FaApple size={14} className="text-gray-300" />}
          </button>

          {/* نشان */}
          <button
            onClick={handleNeshanClick}
            disabled={!currentPos}
            className={`flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-semibold shadow transition-all duration-200 ${
              currentPos 
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer' 
                : 'bg-gray-400 text-gray-200 cursor-not-allowed'
            }`}
          >
            <FiMap size={18} />
            نشان
            {isMobile && <FiSmartphone size={14} className="text-green-400" />}
          </button>

          {/* بلد */}
          <button
            onClick={handleBaladClick}
            disabled={!currentPos}
            className={`flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-semibold shadow transition-all duration-200 ${
              currentPos 
                ? 'bg-purple-600 hover:bg-purple-700 text-white cursor-pointer' 
                : 'bg-gray-400 text-gray-200 cursor-not-allowed'
            }`}
          >
            <FaRoute size={18} />
            بلد
            {isMobile && <FiSmartphone size={14} className="text-green-400" />}
          </button>

          {/* ویز */}
          <button
            onClick={handleWazeClick}
            disabled={!currentPos}
            className={`flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-semibold shadow transition-all duration-200 ${
              currentPos 
                ? 'bg-orange-600 hover:bg-orange-700 text-white cursor-pointer' 
                : 'bg-gray-400 text-gray-200 cursor-not-allowed'
            }`}
          >
            <FaRoute size={18} />
            ویز
            {isAndroid && <FaGooglePlay size={14} className="text-green-400" />}
            {isIOS && <FaApple size={14} className="text-gray-300" />}
          </button>
        </div>

        {/* نمایش اطلاعات debug */}
        {debugInfo && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mt-4">
            <p className="text-sm text-blue-800">
              <strong>وضعیت:</strong> {debugInfo}
            </p>
          </div>
        )}

        <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 mt-4">
          <p className="text-xs text-gray-600">
            <strong>راهنما:</strong><br />
            • GPS: موقعیت دقیق خودکار<br />
            • انتخاب دستی: کلیک روی نقشه یا دکمه‌های تست<br />
            • اگر اپ نصب نباشد، به نسخه وب هدایت می‌شوید<br />
            • اطلاعات مکانی ذخیره نمی‌شود
          </p>
        </div>
      </div>
    </div>
  );
};


export default MapSelectorModal;