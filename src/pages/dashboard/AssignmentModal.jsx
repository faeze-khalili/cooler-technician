// components/AssignmentModal.js
import React from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
} from "react-leaflet";
import { FiX, FiMapPin, FiPhone } from "react-icons/fi";
import L from "leaflet";

const customMarker = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const InfoRow = ({ icon: Icon, label, value }) => (
  <div className="flex items-start gap-2 text-gray-800 mb-2">
    <Icon className="mt-1 text-gray-600" />
    <div>
      <div className="text-sm font-bold">{label}</div>
      <div className="text-sm">{value}</div>
    </div>
  </div>
);

const AssignmentModal = ({
  isOpen,
  onClose,
  activeRequest,
  assignmentData,
  coords,
  onAccept,
  navLinks,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 px-4 py-8"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-xl w-full max-w-3xl relative p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
          aria-label="بستن"
        >
          <FiX size={24} />
        </button>

        <h2 className="text-2xl font-semibold mb-6 text-center">
          {activeRequest ? "سفارش فعال شما 💼" : "سفارش جدید 🚀"}
        </h2>

        {activeRequest && (
          <div className="space-y-3">
            <InfoRow icon={FiMapPin} label="آدرس" value={activeRequest.Address} />
            <InfoRow icon={FiPhone} label="مشتری" value={activeRequest.CustomerName} />
            <InfoRow icon={FiPhone} label="شماره تماس" value={activeRequest.CustomerPhone} />
            <InfoRow icon={FiMapPin} label="بازه زمانی" value={activeRequest.TimeSlot} />
            <InfoRow
              icon={FiMapPin}
              label="تاریخ پیشنهادی"
              value={new Date(activeRequest.ProposedDate).toLocaleDateString("fa-IR")}
            />
          </div>
        )}

        {assignmentData && (
          <>
            <p className="text-sm mb-3">
              <span className="font-bold">آدرس:</span> {assignmentData.Request.Address}
            </p>

            <div className="h-64 rounded-lg overflow-hidden mb-3">
              <MapContainer
                center={[
                  assignmentData.Request.Location.Latitude,
                  assignmentData.Request.Location.Longitude,
                ]}
                zoom={13}
                scrollWheelZoom={true}
                className="h-full w-full"
              >
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                <Marker
                  position={[
                    assignmentData.Request.Location.Latitude,
                    assignmentData.Request.Location.Longitude,
                  ]}
                  icon={customMarker}
                >
                  <Popup>موقعیت سفارش</Popup>
                </Marker>
                {coords && (
                  <>
                    <Marker position={[coords.lat, coords.lng]} icon={customMarker}>
                      <Popup>موقعیت شما</Popup>
                    </Marker>
                    <Polyline
                      positions={[
                        [coords.lat, coords.lng],
                        [
                          assignmentData.Request.Location.Latitude,
                          assignmentData.Request.Location.Longitude,
                        ],
                      ]}
                      color="blue"
                    />
                  </>
                )}
              </MapContainer>
            </div>

            <button
              onClick={onAccept}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition mb-4"
            >
              بزن بریم!
            </button>

            <div className="flex justify-center gap-4">
              <a
                href={navLinks().google}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-white border border-blue-500 text-blue-600 rounded-lg shadow hover:bg-blue-50 transition"
              >
                <FiMapPin />
                Google Maps
              </a>
              <a
                href={navLinks().neshan}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-white border border-green-500 text-green-600 rounded-lg shadow hover:bg-green-50 transition"
              >
                <FiMapPin />
                نشان
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AssignmentModal;
