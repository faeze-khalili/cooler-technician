
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
} from "react-leaflet";
import L from "leaflet";
import { FaPlay } from "react-icons/fa";
import { FiX, FiMapPin, FiPhone } from "react-icons/fi";
import { toast } from "react-toastify";
import { showToastOnce, TOAST_IDS } from "../../services/toastService";
import {
  fetchPendingAssignments,
  acceptAssignment,
} from "../../redux/slices/assignmentSlice";
import AssignmentModal from "./AssignmentModal";
import "leaflet/dist/leaflet.css";

const customMarker = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const ModalWrapper = ({ isOpen, onClose, children }) => {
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
        {children}
      </div>
    </div>
  );
};

const InfoRow = ({ icon: Icon, label, value }) => (
  <div className="flex items-start gap-2 text-gray-800 mb-2">
    <Icon className="mt-1 text-gray-600" />
    <div>
      <div className="text-sm font-bold">{label}</div>
      <div className="text-sm">{value}</div>
    </div>
  </div>
);

const AssignmentFetcher = () => {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.assignment || {});
  const [modalOpen, setModalOpen] = useState(false);
  const [assignmentData, setAssignmentData] = useState(null);
  const [coords, setCoords] = useState(null);
  const [activeRequest, setActiveRequest] = useState(null);

  const getLocation = async () => {
    try {
      return await new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
          return reject(new Error("Geolocation not supported"));
        }
        navigator.geolocation.getCurrentPosition(
          (pos) =>
            resolve({
              lat: pos.coords.latitude,
              lng: pos.coords.longitude,
              source: "browser",
            }),
          () => reject(new Error("Permission denied")),
          { timeout: 5000 }
        );
      });
    } catch {
      try {
        const res = await fetch("https://ipapi.co/json/");
        const data = await res.json();
        if (data.latitude && data.longitude) {
          showToastOnce(
            "موقعیت تقریبی با IP دریافت شد.",
            "warning",
            TOAST_IDS.SUCCESS
          );
          return { lat: data.latitude, lng: data.longitude, source: "ip" };
        }
        throw new Error("IP failed");
      } catch {
        throw new Error("دریافت موقعیت ناموفق بود.");
      }
    }
  };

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

      const { payload } = result;

      if (fetchPendingAssignments.fulfilled.match(result)) {
        if (payload?.Message) toast.info(payload.Message);

        const assign = payload.Assignment || [];

        // if (payload.HasActiveRequest && payload.ActiveRequest && assignments.length === 0) {
        //   setActiveRequest(payload.ActiveRequest);
        //   setModalOpen(true);
        //   return;
        // }

        if (assign.length === 0) {
          toast.info("سفارشی برای شما وجود ندارد.");
          return;
        }

        const req = assign.Request;
        const loc = {
          lat: req.Location?.Latitude,
          lng: req.Location?.Longitude,
        };

        if (!loc.lat || !loc.lng) {
          toast.error("مختصات سفارش ناقص است.");
          return;
        }

        if (
          loc.lat < 35.4 ||
          loc.lat > 35.9 ||
          loc.lng < 51.1 ||
          loc.lng > 51.6
        ) {
          showToastOnce(
            "سفارش خارج از محدوده تهران است. لطفاً فیلترشکن را خاموش کنید ❗",
            "warning",
            TOAST_IDS.SUCCESS
          );
          return;
        }

        setAssignmentData(assign);
        setModalOpen(true);
        showToastOnce("✅ سفارش جدید دریافت شد!", "success", TOAST_IDS.SUCCESS);
      } else {
        toast.error(payload?.Message || "خطا در دریافت سفارش.");
      }
    } catch (e) {
      toast.error("خطا در دریافت موقعیت یا ارتباط با سرور.");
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
      <button
        onClick={handleGetAssignment}
        disabled={loading}
        className={`relative w-28 h-28 flex items-center justify-center rounded-full text-white text-4xl font-bold transition-transform duration-150 ${
          loading
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-gradient-to-br from-green-400 to-secondary shadow-lg hover:scale-105 active:scale-95"
        }`}
      >
        {!loading && (
          <span className="absolute top-1 left-1 w-24 h-24 rounded-full bg-white/10 pointer-events-none blur-sm"></span>
        )}
        {loading ? (
          <span className="text-sm">در حال شروع</span>
        ) : (
          <FaPlay className="ml-1" />
        )}
      </button>
      <p className="text-lg mt-4 text-center">
        {loading ? "در حال شروع فرآیند نصب..." : "برای شروع فرآیند نصب، دکمه را فشار دهید."}
      </p>
      {error && <p className="text-red-500 mt-4">{error}</p>}

     <AssignmentModal
  isOpen={modalOpen}
  onClose={() => {
    setModalOpen(false);
    setActiveRequest(null);
    setAssignmentData(null);
  }}
  activeRequest={activeRequest}
  assignmentData={assignmentData}
  coords={coords}
  onAccept={handleAccept}
  navLinks={navLinks}
/>

    </div>
  );
};

export default AssignmentFetcher;
