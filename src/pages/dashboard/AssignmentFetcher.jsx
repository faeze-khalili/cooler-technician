// src/pages/dashboard/AssignmentFetcher.jsx
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Modal from "react-modal";
import { ToastContainer, toast } from "react-toastify";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

import {
  fetchPendingAssignments,
  acceptAssignment,
} from "../../redux/slices/assignmentSlice";

Modal.setAppElement("#root");

const AssignmentFetcher = () => {
  const dispatch = useDispatch();
  const [modalOpen, setModalOpen] = useState(false);
  const [assignment, setAssignment] = useState(null);
  const [coords, setCoords] = useState(null);

  const { loading = false, error = null } = useSelector(
    (state) => state.assignment || {}
  );

  const getLocation = () =>
    new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error("Geolocation not supported"));
      }
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          resolve({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          });
        },
        () => reject(new Error("Permission denied or error"))
      );
    });

  const handleGetAssignment = async () => {
    try {
      const position = await getLocation();
      setCoords(position);

      const resultAction = await dispatch(
        fetchPendingAssignments({
          currentLat: position.lat,
          currentLng: position.lng,
        })
      );

      if (
        fetchPendingAssignments.fulfilled.match(resultAction) &&
        resultAction.payload.length > 0
      ) {
        const firstAssignment = resultAction.payload[0];

        // چک کامل موقعیت
        const loc = firstAssignment?.location;
        if (!loc?.lat || !loc?.lng) {
          toast.error("مختصات سفارش ناقص است.");
          return;
        }

        // خارج از تهران بودن
        const isOutsideTehran =
          loc.lat < 35.4 || loc.lat > 35.9 || loc.lng < 51.1 || loc.lng > 51.6;

        if (isOutsideTehran) {
          toast.warning(
            "سفارش خارج از محدوده تهران است. لطفاً فیلترشکن را خاموش کنید ❗"
          );
          return;
        }

        setAssignment(firstAssignment);
        setModalOpen(true);
        toast.success("سفارش جدید دریافت شد! 📦");
      } else {
        toast.info("سفارشی یافت نشد.");
      }
    } catch (err) {
      toast.error("خطا در دریافت موقعیت یا سفارش.");
    }
  };

  const handleAccept = async () => {
    if (!assignment) return;
    await dispatch(acceptAssignment(assignment.id));
    toast.success("سفارش با موفقیت قبول شد!");
    setModalOpen(false);
  };

  const generateNavigationLinks = () => {
    const { lat, lng } = assignment?.location || {};
    return {
      google: `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`,
      neshan: `https://neshan.org/maps/route/to/${lat},${lng}`,
    };
  };

  const customMarker = new L.Icon({
    iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
  });

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <ToastContainer />

      <button
        onClick={handleGetAssignment}
        style={{
          padding: "20px 40px",
          fontSize: "1.5rem",
          backgroundColor: "#007BFF",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        {loading ? "در حال دریافت سفارش..." : "گرفتن سفارش"}
      </button>

      <Modal
        isOpen={modalOpen}
        onRequestClose={() => setModalOpen(false)}
        contentLabel="سفارش جدید"
        style={{
          content: {
            top: "50%",
            left: "50%",
            right: "auto",
            bottom: "auto",
            transform: "translate(-50%, -50%)",
            textAlign: "center",
            width: "90%",
            maxWidth: "600px",
          },
        }}
      >
        <h2>سفارش جدید 🚀</h2>
        {assignment && (
          <>
            <p>
              <strong>آدرس:</strong> {assignment.location?.address || "---"}
            </p>

            {assignment?.location?.lat && assignment?.location?.lng && (
              <div style={{ height: "250px", margin: "15px 0" }}>
                <MapContainer
                  center={[assignment.location.lat, assignment.location.lng]}
                  zoom={15}
                  scrollWheelZoom={false}
                  style={{ height: "100%", width: "100%" }}
                >
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution="© OpenStreetMap contributors"
                  />
                  <Marker
                    position={[
                      assignment.location.lat,
                      assignment.location.lng,
                    ]}
                    icon={customMarker}
                  >
                    <Popup>موقعیت سفارش</Popup>
                  </Marker>
                </MapContainer>
              </div>
            )}

            <button
              onClick={handleAccept}
              style={{
                padding: "10px 25px",
                backgroundColor: "#28a745",
                color: "white",
                border: "none",
                fontSize: "1rem",
                borderRadius: "6px",
                marginBottom: "20px",
                cursor: "pointer",
              }}
            >
              بزن بریم!
            </button>
            <div style={{ marginTop: "10px" }}>
              <a
                href={generateNavigationLinks().google}
                target="_blank"
                rel="noopener noreferrer"
                style={{ margin: "0 10px" }}
              >
                🗺 Google Maps
              </a>
              <a
                href={generateNavigationLinks().neshan}
                target="_blank"
                rel="noopener noreferrer"
              >
                🧭 نشان
              </a>
            </div>
          </>
        )}
      </Modal>

      {error && <p style={{ color: "red" }}>خطا: {error}</p>}
    </div>
  );
};

export default AssignmentFetcher;
