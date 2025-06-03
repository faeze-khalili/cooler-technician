import React, { useState, useEffect } from 'react';

const MapSelectorModal = ({ destination, onClose }) => {
  const [currentPos, setCurrentPos] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => setCurrentPos({
        lat: pos.coords.latitude,
        lng: pos.coords.longitude
      }),
      (err) => setError("مکان‌یابی انجام نشد! اجازه دسترسی را بررسی کنید.")
    );
  }, []);

  const openMap = (type) => {
    if (!currentPos) return;

    const { lat: destLat, lng: destLng } = destination;
    const { lat: currLat, lng: currLng } = currentPos;

    let url = '';
    if (type === 'google') {
      url = `https://www.google.com/maps/dir/?api=1&origin=${currLat},${currLng}&destination=${destLat},${destLng}`;
    } else if (type === 'neshan') {
      url = `https://neshan.org/route/${currLat},${currLng}/${destLat},${destLng}`;
    }

    window.open(url, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg w-80 shadow-xl text-center space-y-4">
        <h2 className="text-lg font-semibold text-gray-800">انتخاب نقشه برای مسیر‌یابی</h2>

        {error ? (
          <p className="text-red-500 text-sm">{error}</p>
        ) : !currentPos ? (
          <p className="text-gray-500 text-sm">در حال دریافت مکان فعلی...</p>
        ) : (
          <>
            <button
              onClick={() => openMap('google')}
              className="w-full py-2 bg-red-600 text-white rounded hover:bg-red-700"
            >
              Google Maps
            </button>
            <button
              onClick={() => openMap('neshan')}
              className="w-full py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600"
            >
              نقشه نشان
            </button>
          </>
        )}

        <button
          onClick={onClose}
          className="text-sm text-gray-500 mt-2 hover:underline"
        >
          بستن
        </button>
      </div>
    </div>
  );
};

export default MapSelectorModal;
