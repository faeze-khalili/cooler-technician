// RateModal.jsx
import React, { useEffect } from "react";
import TechnicianRating from "./TechnicianRating";

const RateModal = ({ isOpen, onClose, requestId }) => {
  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm transition-opacity"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      ></div>

      {/* Modal Content */}
      <div className="relative z-10 w-full max-w-lg mx-auto transform transition-all animate-modalSlide">
        <TechnicianRating requestId={requestId} onClose={onClose} />
      </div>

      <style>{`
        @keyframes modalSlide {
          from { opacity: 0; transform: scale(0.9) translateY(-20px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .animate-modalSlide { animation: modalSlide 0.3s ease-out; }
      `}</style>
    </div>
  );
};

export default RateModal;
