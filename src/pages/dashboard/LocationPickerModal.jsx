import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom marker component that handles map clicks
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

  return markerPosition ? (
    <Marker position={markerPosition} />
  ) : null;
};

const LocationPickerModal = ({ 
  isOpen, 
  onClose, 
  onLocationSelect,
  initialPosition = [35.6892, 51.3890] // Default to Tehran center
}) => {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const mapRef = useRef(null);

  // Get current location when modal opens
  useEffect(() => {
    if (isOpen && !selectedLocation) {
      getCurrentLocation();
    }
  }, [isOpen]);

  const getCurrentLocation = async () => {
    setIsLoading(true);
    try {
      const position = await new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
          reject(new Error('Geolocation not supported'));
          return;
        }
        
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            resolve({
              lat: pos.coords.latitude,
              lng: pos.coords.longitude
            });
          },
          () => {
            // If GPS fails, use default Tehran location
            resolve({
              lat: 35.6892,
              lng: 51.3890
            });
          },
          { timeout: 5000 }
        );
      });
      
      setSelectedLocation(position);
    } catch (error) {
      // Use default Tehran location if everything fails
      setSelectedLocation({
        lat: 35.6892,
        lng: 51.3890
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleLocationSelect = (location) => {
    setSelectedLocation(location);
  };

  const handleConfirmLocation = () => {
    if (selectedLocation) {
      onLocationSelect(selectedLocation);
      onClose();
    }
  };

  const handleUseCurrentLocation = () => {
    getCurrentLocation();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-800">
              انتخاب موقعیت مکانی
            </h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              ×
            </button>
          </div>
          <p className="text-sm text-gray-600 mt-1">
            روی نقشه کلیک کنید تا موقعیت خود را انتخاب کنید
          </p>
        </div>

        {/* Map Container */}
        <div className="relative">
          {isLoading && (
            <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center z-10">
              <div className="text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>
                <p className="mt-2 text-gray-600">در حال دریافت موقعیت...</p>
              </div>
            </div>
          )}
          
          <div className="h-96">
            <MapContainer
              center={selectedLocation ? [selectedLocation.lat, selectedLocation.lng] : initialPosition}
              zoom={15}
              style={{ height: '100%', width: '100%' }}
              ref={mapRef}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              />
              <LocationMarker 
                position={selectedLocation ? [selectedLocation.lat, selectedLocation.lng] : null}
                onLocationSelect={handleLocationSelect}
              />
            </MapContainer>
          </div>
        </div>

        {/* Selected Location Info */}
        {selectedLocation && (
          <div className="p-4 bg-gray-50 border-t">
            <div className="text-sm text-gray-600">
              <p>موقعیت انتخاب شده:</p>
              <p className="font-mono text-xs mt-1">
                عرض جغرافیایی: {selectedLocation.lat.toFixed(6)}
              </p>
              <p className="font-mono text-xs">
                طول جغرافیایی: {selectedLocation.lng.toFixed(6)}
              </p>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="p-4 border-t border-gray-200 flex justify-between items-center">
          <button
            onClick={handleUseCurrentLocation}
            disabled={isLoading}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
          >
            {isLoading ? 'در حال دریافت...' : 'موقعیت فعلی من'}
          </button>
          
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
            >
              انصراف
            </button>
            <button
              onClick={handleConfirmLocation}
              disabled={!selectedLocation}
              className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              تأیید موقعیت
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationPickerModal;