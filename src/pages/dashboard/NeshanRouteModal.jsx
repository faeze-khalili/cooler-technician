import React, { useEffect, useState } from "react";
import { FiX } from "react-icons/fi";
import nmp_mapboxgl from "@neshan-maps-platform/mapbox-gl";
import { MapComponent, MapTypes } from "@neshan-maps-platform/mapbox-gl-react";

// جایگزین با کلید واقعی شما
const NESHAN_API_KEY = "YOUR_NESHAN_MAP_KEY";

const NeshanRouteModal = ({ destination, onClose }) => {
  const [currentPos, setCurrentPos] = useState(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      pos => setCurrentPos([pos.coords.lng, pos.coords.latitude]),
      () => /* اگر عدم دسترسی */ null
    );
  }, []);

  const renderRoute = (map) => {
    if (!currentPos) return;

    // درخواست مسیر با API نشان
    fetch(`https://api.neshan.org/v2/direction?origin=${currentPos[1]},${currentPos[0]}&destination=${destination.lat},${destination.lng}`, {
      headers: { ApiKey: NESHAN_API_KEY }
    })
    .then(res => res.json())
    .then(data => {
      const coords = data.route.features[0].geometry.coordinates;
      map.addLayer({
        id: "neshan-route",
        type: "line",
        source: {
          type: "geojson",
          data: {
            type: "Feature",
            geometry: { type: "LineString", coordinates: coords }
          }
        },
        layout: { "line-cap": "round", "line-join": "round" },
        paint: { "line-color": "#1E90FF", "line-width": 5 }
      });
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="relative bg-white rounded-xl w-[90%] max-w-md shadow-lg p-4">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-600 hover:text-red-500"
        >
          <FiX size={24}/>
        </button>

        <h2 className="text-lg font-bold mb-3">نمایش مسیر نشان</h2>

        {currentPos ? (
          <MapComponent
            options={{
              mapKey: NESHAN_API_KEY,
              mapType: MapTypes.neshanVector,
              poi: true,
              traffic: false,
              center: [currentPos[0], currentPos[1]],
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
