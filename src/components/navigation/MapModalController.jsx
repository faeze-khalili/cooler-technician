// import React, { useState } from "react";
// import MapSelectorModal from "./MapSelectorModal";
// import NeshanRouteModal from "./NeshanRouteModal";

// const MapModalController = ({ destination, onClose }) => {
//   const [showNeshan, setShowNeshan] = useState(false);

//   const handleNeshanClick = () => setShowNeshan(true);

//   const handleCloseAll = () => {
//     setShowNeshan(false);
//     onClose();
//   };

//   return (
//     <>
//       {!showNeshan ? (
//         <MapSelectorModal
//           destination={destination}
//           onClose={handleCloseAll}
//           onNeshanClick={handleNeshanClick}
//         />
//       ) : (
//         <NeshanRouteModal destination={destination} onClose={handleCloseAll} />
//       )}
//     </>
//   );
// };


// export default MapModalController;
import React from "react";
import MapSelectorModal from "./MapSelectorModal";

const MapModalController = ({ destination, onClose }) => {
  const neshanApiKey = "service.b46bbadd69da484cbf8f8754cd4ea870";

  const handleCloseAll = () => {
    onClose();
  };

  return (
    <>
      <MapSelectorModal
        destination={destination}
        onClose={handleCloseAll}
        neshanApiKey={neshanApiKey}
      />
    </>
  );
};

export default MapModalController;
