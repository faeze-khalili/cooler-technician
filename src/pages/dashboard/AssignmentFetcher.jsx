import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Modal from "react-modal";
import { ToastContainer, toast } from "react-toastify";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
} from "react-leaflet";
import L from "leaflet";

import {
  fetchPendingAssignments,
  acceptAssignment,
} from "../../redux/slices/assignmentSlice";

import "react-toastify/dist/ReactToastify.css";
import "leaflet/dist/leaflet.css";

Modal.setAppElement("#root");

const customMarker = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const AssignmentFetcher = () => {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.assignment || {});
  const [modalOpen, setModalOpen] = useState(false);
  const [assignmentData, setAssignmentData] = useState(null);
  const [coords, setCoords] = useState(null);

  const getLocation = () =>
    new Promise((res, rej) => {
      if (!navigator.geolocation) rej(new Error("Geolocation not supported."));
      navigator.geolocation.getCurrentPosition(
        (pos) => res({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => rej(new Error("Permission denied or error"))
      );
    });

  const handleGetAssignment = async () => {
    try {
      const position = await getLocation();
      setCoords(position);
      const result = await dispatch(
        fetchPendingAssignments({
          currentLat: position.lat,
          currentLng: position.lng,
        })
      );

      if (fetchPendingAssignments.fulfilled.match(result) && result.payload?.Assignment) {
        const assign = result.payload.Assignment;
        const req = assign.Request;
        const loc = {
          lat: req.Location?.Latitude,
          lng: req.Location?.Longitude,
        };

        if (!loc.lat || !loc.lng) {
          toast.error("مختصات سفارش ناقص است.");
          return;
        }

        if (loc.lat < 35.4 || loc.lat > 35.9 || loc.lng < 51.1 || loc.lng > 51.6) {
          toast.warning(
            "سفارش خارج از محدوده تهران است. لطفاً فیلترشکن را خاموش کنید ❗"
          );
          return;
        }

        setAssignmentData(assign);
        setModalOpen(true);
        toast.success("سفارش جدید دریافت شد! 📦");
      } else {
        toast.info("سفارشی یافت نشد.");
      }
    } catch {
      toast.error("خطا در دریافت موقعیت یا سفارش.");
    }
  };

  const handleAccept = async () => {
    if (!assignmentData) return;
    await dispatch(acceptAssignment(assignmentData.Id));
    toast.success("سفارش با موفقیت قبول شد!");
    setModalOpen(false);
  };

  const navLinks = () => {
    const loc = assignmentData.Request.Location;
    return {
      google: `https://www.google.com/maps/dir/?api=1&destination=${loc.Latitude},${loc.Longitude}`,
      neshan: `https://neshan.org/maps/route/to/${loc.Latitude},${loc.Longitude}`,
    };
  };

  return (
    <div className="flex flex-col items-center mt-20 px-4">
      <ToastContainer />
      <button
        onClick={handleGetAssignment}
        className={`mb-6 px-8 py-4 text-xl font-medium text-white rounded-lg transition ${
          loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
        }`}
        disabled={loading}
      >
        {loading ? "در حال دریافت سفارش..." : "گرفتن سفارش"}
      </button>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      <Modal
        isOpen={modalOpen}
        onRequestClose={() => setModalOpen(false)}
        className="bg-white rounded-lg max-w-2xl mx-auto mt-10 p-6 outline-none"
        overlayClassName="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-start z-50"
      >
        <h2 className="text-2xl font-semibold mb-4 text-center">سفارش جدید 🚀</h2>
        {assignmentData && (
          <>
            <p className="text-lg mb-2">
              <span className="font-bold">آدرس:</span>{" "}
              {assignmentData.Request.Address}
            </p>

            <div className="h-64 mb-4">
              <MapContainer
                center={[
                  assignmentData.Request.Location.Latitude,
                  assignmentData.Request.Location.Longitude,
                ]}
                zoom={13}
                scrollWheelZoom={true}
                className="h-full rounded-md"
              >
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution="© OpenStreetMap contributors"
                />

                {/* سفارش */}
                <Marker
                  position={[
                    assignmentData.Request.Location.Latitude,
                    assignmentData.Request.Location.Longitude,
                  ]}
                  icon={customMarker}
                >
                  <Popup>موقعیت سفارش</Popup>
                </Marker>

                {/* کاربر */}
                {coords && (
                  <Marker position={[coords.lat, coords.lng]} icon={customMarker}>
                    <Popup>موقعیت شما</Popup>
                  </Marker>
                )}

                {/* مسیر بین کاربر و سفارش */}
                {coords && (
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
                )}
              </MapContainer>
            </div>

            <button
              onClick={handleAccept}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-medium transition mb-4"
            >
              بزن بریم!
            </button>

            {/* لینک‌های مسیر */}
            <div className="flex justify-center gap-4 mt-4">
              <a
                href={navLinks().google}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-white border border-blue-500 text-blue-600 rounded-lg shadow hover:bg-blue-50 transition"
              >
                <img
                  src="https://www.google.com/images/icons/product/maps-64.png"
                  alt="Google Maps"
                  className="w-5 h-5"
                />
                Google Maps
              </a>
              <a
                href={navLinks().neshan}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-white border border-green-500 text-green-600 rounded-lg shadow hover:bg-green-50 transition"
              >
                <img
                  src="https://neshan.org/favicon.ico"
                  alt="Neshan"
                  className="w-5 h-5"
                />
                نشان
              </a>
            </div>
          </>
        )}
      </Modal>
    </div>
  );
};

export default AssignmentFetcher;
