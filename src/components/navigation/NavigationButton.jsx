import React, { useState } from "react";
import MapModalController from "./MapModalController";

const NavigationButton = ({
  destination,
  className = "",
  icon = null,
  children = null,
  title = "مسیریابی",
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        title={title}
        onClick={() => setIsOpen(true)}
        className={`focus:outline-none focus:ring-2 focus:ring-blue-300 ${className}`}
      >
        <div className="flex items-center gap-1">
          {icon}
          {children || <span className="text-sm text-blue-700">مسیریابی</span>}
        </div>
      </button>

      {isOpen && (
        <MapModalController
          destination={destination}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default NavigationButton;
