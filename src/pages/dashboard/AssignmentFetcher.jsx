import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FaPlay } from "react-icons/fa";
import { toast } from "react-toastify";
import { showToastOnce, TOAST_IDS } from "../../services/toastService";

import {
  fetchPendingAssignments,
  acceptAssignment,
} from "../../redux/slices/assignmentSlice";

import AssignmentModal from "./AssignmentModal";
import MapSelectorModal from "../../components/navigation/MapSelectorModal";
import NeshanRouteModal from "../../components/navigation/NeshanRouteModal";

import "leaflet/dist/leaflet.css";

const AssignmentFetcher = () => {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.assignment || {});

  const [modalOpen, setModalOpen] = useState(false);
  const [showMapModal, setShowMapModal] = useState(false);
  const [showNeshanModal, setShowNeshanModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const [assignmentData, setAssignmentData] = useState(null);
  const [coords, setCoords] = useState(null);
  const [activeRequest, setActiveRequest] = useState(null);

  const getUserLocation = async () => {
    try {
      return await new Promise((resolve, reject) => {
        if (!navigator.geolocation)
          return reject(new Error("Geolocation not supported"));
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
        throw new Error("موقعیت‌یابی ناموفق بود.");
      }
    }
  };

  const handleGetAssignment = async () => {
    if (isProcessing) return;

    setIsProcessing(true);

    try {
      const position = await getUserLocation();
      setCoords(position);

      const result = await dispatch(
        fetchPendingAssignments({
          currentLat: position.lat,
          currentLng: position.lng,
        })
      );

const payload = result.payload;

      console.log("result pending", result.payload
);

      if (!fetchPendingAssignments.fulfilled.match(result)) {
        showToastOnce(
          payload?.Message || "❌ دریافت سفارش ناموفق بود.",
          "error",
          TOAST_IDS.ERROR
        );
        return;
      }

      if (payload?.Message) {
        showToastOnce(payload.Message, "info", TOAST_IDS.INFO);
      }

      // حالت 1: سفارش فعال وجود دارد
      if (payload.HasActiveRequest && payload.ActiveRequest) {
        setActiveRequest(payload.ActiveRequest);
        setAssignmentData(null);
        setModalOpen(true);
        return;
      }

      // حالت 2: سفارش جدید وجود دارد
      if (payload.Assignment && payload.Assignment.Request) {
        const assignment = payload.Assignment;
        const location = assignment.Request?.Location;

        if (!location?.Latitude || !location?.Longitude) {
          toast.error("📌 مختصات سفارش ناقص است.");
          return;
        }

        const isOutOfTehran =
          location.Latitude < 35.4 ||
          location.Latitude > 35.9 ||
          location.Longitude < 51.1 ||
          location.Longitude > 51.6;

        if (isOutOfTehran) {
          showToastOnce(
            "⚠️ سفارش خارج از محدوده تهران است. لطفاً فیلترشکن را خاموش کنید.",
            "warning",
            TOAST_IDS.Warning
          );
          return;
        }

        setAssignmentData(assignment);
        setActiveRequest(null);
        setModalOpen(true);
        showToastOnce("✅ سفارش جدید دریافت شد!", "success", TOAST_IDS.SUCCESS);
        return;
      }

      // هیچ سفارشی موجود نیست
      showToastOnce("هیچ سفارشی برای شما یافت نشد.", "info", TOAST_IDS.INFO);
    } catch (e) {
      console.error("❌ خطا در دریافت موقعیت یا ارتباط با سرور:", e);
      toast.error("❌ خطا در دریافت موقعیت یا ارتباط با سرور.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleAcceptAndShowMap = async () => {
    if (!assignmentData) return;

    try {
      await dispatch(acceptAssignment(assignmentData.Id));
      showToastOnce("✅ بریم برای نصب سفارش", "success", TOAST_IDS.SUCCESS);

      setModalOpen(false);
      setTimeout(() => {
        setShowMapModal(true);
      }, 300);
    } catch (error) {
      console.error("خطا در قبول سفارش:", error);
      showToastOnce("❌ خطا در قبول سفارش", "error", TOAST_IDS.ERROR);
    }
  };

  const navLinks = () => {
    const loc = assignmentData?.Request?.Location;
    return {
      google: `https://www.google.com/maps/dir/?api=1&destination=${loc?.Latitude},${loc?.Longitude}`,
      neshan: `https://neshan.org/maps/route/to/${loc?.Latitude},${loc?.Longitude}`,
    };
  };

  return (
    <div className="flex flex-col items-center mt-2 px-4">
      <button
        onClick={handleGetAssignment}
        disabled={loading || isProcessing}
        className={`relative w-28 h-28 flex items-center justify-center rounded-full text-white text-4xl font-bold transition-transform duration-150 ${
          loading || isProcessing
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-gradient-to-br from-green-400 to-secondary shadow-lg hover:scale-105 active:scale-95"
        }`}
      >
        {!(loading || isProcessing) && (
          <span className="absolute top-1 left-1 w-24 h-24 rounded-full bg-white/10 pointer-events-none blur-sm"></span>
        )}
        {loading || isProcessing ? (
          <span className="text-sm">در حال شروع...</span>
        ) : (
          <FaPlay className="ml-1" />
        )}
      </button>

      <p className="text-lg mt-4 text-center">
        {loading || isProcessing
          ? "در حال دریافت سفارش..."
          : "برای شروع فرآیند نصب، دکمه را فشار دهید."}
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
        onAccept={handleAcceptAndShowMap}
        navLinks={navLinks}
      />

      {showMapModal && (
        <MapSelectorModal
          destination={{
            lat: assignmentData?.Request?.Location?.Latitude,
            lng: assignmentData?.Request?.Location?.Longitude,
          }}
          onClose={() => setShowMapModal(false)}
          onNeshanClick={() => {
            setShowMapModal(false);
            setShowNeshanModal(true);
          }}
        />
      )}

      {showNeshanModal && (
        <NeshanRouteModal
          destination={{
            lat: assignmentData?.Request?.Location?.Latitude,
            lng: assignmentData?.Request?.Location?.Longitude,
          }}
          onClose={() => setShowNeshanModal(false)}
        />
      )}
    </div>
  );
};

export default AssignmentFetcher;
