import React, { useState } from "react";
import MapSelectorModal from "./MapSelectorModal";
import NeshanRouteModal from "./NeshanRouteModal";

const MapModalController = ({ destination, onClose }) => {
  const [showNeshan, setShowNeshan] = useState(false);

  const handleNeshanClick = () => setShowNeshan(true);

  const handleCloseAll = () => {
    setShowNeshan(false);
    onClose();
  };

  return (
    <>
      {!showNeshan ? (
        <MapSelectorModal
          destination={destination}
          onClose={handleCloseAll}
          onNeshanClick={handleNeshanClick}
        />
      ) : (
        <NeshanRouteModal destination={destination} onClose={handleCloseAll} />
      )}
    </>
  );
};

export default MapModalController;
