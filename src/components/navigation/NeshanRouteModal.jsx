import React, { useEffect, useState } from "react";
import { MapComponent, MapTypes } from "@neshan-maps-platform/mapbox-gl-react";
import { FiX } from "react-icons/fi";

const NESHAN_API_KEY = "service.b46bbadd69da484cbf8f8754cd4ea870";

const NeshanRouteModal = ({ destination, onClose }) => {
  const [currentPos, setCurrentPos] = useState(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      pos => setCurrentPos([pos.coords.lng, pos.coords.latitude]),
      () => null
    );
  }, []);

  const renderRoute = (map) => {
    if (!currentPos) return;

    fetch(`https://api.neshan.org/v2/direction?origin=${currentPos[1]},${currentPos[0]}&destination=${destination.lat},${destination.lng}`, {
      headers: { ApiKey: NESHAN_API_KEY }
    })
      .then(res => res.json())
      .then(data => {
        const route = data.route?.features?.[0];
        if (!route) return;
        const coords = route.geometry.coordinates;

        map.addLayer({
          id: "route-line",
          type: "line",
          source: {
            type: "geojson",
            data: {
              type: "Feature",
              geometry: { type: "LineString", coordinates: coords }
            }
          },
          layout: { "line-cap": "round", "line-join": "round" },
          paint: { "line-color": "#2196F3", "line-width": 5 }
        });
      });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center">
      <div className="relative bg-white p-4 rounded-lg w-[90%] max-w-md">
        <button onClick={onClose} className="absolute top-2 right-2 text-gray-600 hover:text-red-500">
          <FiX size={24} />
        </button>
        <h2 className="text-lg font-bold mb-3">نمایش مسیر در نشان</h2>
        {currentPos ? (
          <MapComponent
            options={{
              mapKey: NESHAN_API_KEY,
              mapType: MapTypes.neshanVector,
              center: currentPos,
              zoom: 14
            }}
            mapSetter={(map) => {
              if (!mapLoaded) {
                setMapLoaded(true);
                map.on("load", () => renderRoute(map));
              }
            }}
            style={{ width: "100%", height: "300px", borderRadius: "8px" }}
          />
        ) : (
          <p className="text-center text-gray-500">در حال دریافت موقعیت شما...</p>
        )}
      </div>
    </div>
  );
};

export default NeshanRouteModal;
